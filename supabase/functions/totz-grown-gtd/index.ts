import { verifyMessage } from "npm:ethers@6.15.0";
import { applicationMessage } from "./message.js";

const origins = new Set(["https://www.wearetotz.xyz", "https://wearetotz.xyz"]);

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("origin") ?? "";
  const headers = {
    "Access-Control-Allow-Origin": origins.has(origin) ? origin : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store",
    "Vary": "Origin",
  };
  const json = (data: unknown, status: number) => Response.json(data, { status, headers });
  if (!origins.has(origin)) return json({ error: "Origin not permitted" }, 403);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "POST") return json({ error: "Use POST" }, 405);
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return json({ error: "JSON required" }, 415);
  }

  let input;
  try {
    const reader = request.body?.getReader();
    if (!reader) return json({ error: "Application required" }, 400);
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 1024) {
        await reader.cancel();
        return json({ error: "Application is too large" }, 413);
      }
      chunks.push(value);
    }
    input = JSON.parse(await new Blob(chunks).text());
  } catch {
    return json({ error: "Invalid application" }, 400);
  }

  const { wallet, handle, expiresAt, signature } = input ?? {};
  const now = Math.floor(Date.now() / 1000);
  if (typeof wallet !== "string" || !/^0x[0-9a-f]{40}$/.test(wallet) || /^0x0{40}$/.test(wallet) ||
      typeof handle !== "string" || !/^[a-z0-9_]{1,15}$/.test(handle) ||
      !Number.isInteger(expiresAt) || expiresAt < now || expiresAt > now + 360 ||
      typeof signature !== "string" || !/^0x(?:[a-fA-F0-9]{128}|[a-fA-F0-9]{130})$/.test(signature)) {
    return json({ error: "Invalid application" }, 400);
  }

  try {
    const recovered = verifyMessage(applicationMessage({ wallet, handle, expiresAt }), signature);
    if (recovered.toLowerCase() !== wallet) return json({ error: "Invalid wallet signature" }, 400);
  } catch {
    return json({ error: "Invalid wallet signature" }, 400);
  }

  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return json({ error: "Applications temporarily unavailable" }, 503);
  try {
    const saved = await fetch(`${url}/rest/v1/totz_grown_gtd_applications?on_conflict=wallet`, {
      method: "POST",
      headers: {
        "apikey": key, "Authorization": `Bearer ${key}`, "Content-Type": "application/json",
        "Prefer": "resolution=ignore-duplicates,return=minimal",
      },
      body: JSON.stringify({ wallet, x_handle: handle }),
      signal: AbortSignal.timeout(7000),
    });
    if (!saved.ok) return json({ error: "Applications temporarily unavailable" }, 503);
    return json({ received: true }, 200);
  } catch {
    return json({ error: "Applications temporarily unavailable" }, 503);
  }
});
