const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MAX_BODY_BYTES = 160 * 1024;
const MAX_MESSAGES = 30;
const MAX_MESSAGE_CHARS = 12_000;
const DAILY_REQUEST_LIMIT = 50;
const MAX_COMPLETION_TOKENS = 1024;

function jsonResponse(data, status, origin) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Vary": "Origin",
  });
  if (origin) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Content-Type");
    headers.set("Access-Control-Max-Age", "86400");
  }
  return new Response(JSON.stringify(data), { status, headers });
}

function isValidMessages(messages) {
  return Array.isArray(messages)
    && messages.length > 0
    && messages.length <= MAX_MESSAGES
    && messages.every((message) =>
      message
      && (message.role === "user" || message.role === "assistant")
      && typeof message.content === "string"
      && message.content.length > 0
      && message.content.length <= MAX_MESSAGE_CHARS)
    && messages[messages.length - 1].role === "user";
}

async function hashIp(ip) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export class DailyRateLimiter {
  constructor(ctx) {
    this.ctx = ctx;
  }

  async fetch() {
    const day = new Date().toISOString().slice(0, 10);
    const allowed = await this.ctx.storage.transaction(async (transaction) => {
      const current = await transaction.get("usage");
      const usage = current?.day === day ? current : { day, count: 0 };
      if (usage.count >= DAILY_REQUEST_LIMIT) return false;
      await transaction.put("usage", { day, count: usage.count + 1 });
      return true;
    });
    const nextDay = Date.parse(`${day}T00:00:00Z`) + 24 * 60 * 60 * 1000 + 1_000;
    await this.ctx.storage.setAlarm(nextDay);
    return new Response(allowed ? "allowed" : "limit", { status: allowed ? 200 : 429 });
  }

  async alarm() {
    await this.ctx.storage.delete("usage");
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    const allowedOrigins = (env.ALLOWED_ORIGINS || "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);

    if (!origin || !allowedOrigins.includes(origin)) {
      return jsonResponse({ error: { message: "Origin is not allowed." } }, 403);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
          "Vary": "Origin",
        },
      });
    }

    const url = new URL(request.url);
    if (url.pathname !== "/v1/chat/completions") {
      return jsonResponse({ error: { message: "Not found." } }, 404, origin);
    }
    if (request.method !== "POST") {
      return jsonResponse({ error: { message: "Method not allowed." } }, 405, origin);
    }
    if (!request.headers.get("Content-Type")?.toLowerCase().includes("application/json")) {
      return jsonResponse({ error: { message: "Expected application/json." } }, 415, origin);
    }

    const declaredLength = Number(request.headers.get("Content-Length") || 0);
    if (declaredLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: { message: "Request is too large." } }, 413, origin);
    }

    let body;
    try {
      const rawBody = await request.text();
      if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
        return jsonResponse({ error: { message: "Request is too large." } }, 413, origin);
      }
      body = JSON.parse(rawBody);
    } catch {
      return jsonResponse({ error: { message: "Invalid JSON request." } }, 400, origin);
    }

    if (!isValidMessages(body?.messages)) {
      return jsonResponse({ error: { message: "Invalid messages. Send up to 30 user/assistant messages." } }, 400, origin);
    }
    if (!env.GROQ_API_KEY || !env.GROQ_MODEL || env.GROQ_MODEL === "REPLACE_WITH_GROQ_MODEL_ID") {
      return jsonResponse({ error: { message: "The Groq Worker is not configured yet." } }, 503, origin);
    }

    const clientIp = request.headers.get("CF-Connecting-IP")
      || (origin === "http://localhost:8000" || origin === "http://127.0.0.1:8000" ? "127.0.0.1" : null);
    if (!clientIp) {
      return jsonResponse({ error: { message: "Could not determine request limit." } }, 400, origin);
    }

    try {
      const hashedIp = await hashIp(clientIp);
      const limiterId = env.RATE_LIMITER.idFromName(hashedIp);
      const limiter = env.RATE_LIMITER.get(limiterId);
      const limitResponse = await limiter.fetch("https://rate-limit.internal/check", { method: "POST" });
      if (limitResponse.status === 429) {
        return jsonResponse({ error: { message: "Daily request limit reached for this network." } }, 429, origin);
      }
      if (!limitResponse.ok) throw new Error("Rate limiter unavailable");
    } catch {
      return jsonResponse({ error: { message: "Request protection is temporarily unavailable." } }, 503, origin);
    }

    let upstream;
    try {
      upstream = await fetch(GROQ_URL, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: env.GROQ_MODEL,
          messages: body.messages,
          stream: false,
          max_tokens: MAX_COMPLETION_TOKENS,
        }),
        signal: AbortSignal.timeout(45_000),
      });
    } catch {
      return jsonResponse({ error: { message: "Could not reach the Groq service." } }, 502, origin);
    }

    if (!upstream.ok) {
      const status = upstream.status === 429 ? 429 : 502;
      const message = upstream.status === 429
        ? "Groq rate limit reached. Try again later."
        : "Groq could not complete the request.";
      return jsonResponse({ error: { message } }, status, origin);
    }

    const responseBody = await upstream.json().catch(() => null);
    if (typeof responseBody?.choices?.[0]?.message?.content !== "string") {
      return jsonResponse({ error: { message: "Groq returned an invalid response." } }, 502, origin);
    }
    return jsonResponse(responseBody, 200, origin);
  },
};
