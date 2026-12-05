import { getAddress, verifyMessage } from "npm:ethers@6.15.0";

const GENESIS = "0x107c4e7cf931b18e022d40184d03d00b4ec99d5a";
const RPC = "https://rpc.mainnet.chain.robinhood.com";
const ORIGINS = new Set(["https://www.wearetotz.xyz", "https://wearetotz.xyz"]);
const PREVIEW = /^https:\/\/totz-[a-z0-9-]+-sekros-projects-9e7a974f\.vercel\.app$/;
const WINDOW_SECONDS = 300;
const encoder = new TextEncoder();

type Proof = { action: "claim" | "restore"; wallet: string; tokenId: number | null; nonce: string; issued: number };

class RequestError extends Error {
  constructor(message: string, readonly status = 400) { super(message); }
}

function hex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function checkedIntent(input: Record<string, unknown>) {
  if (input.action !== "claim" && input.action !== "restore") throw new RequestError("Invalid quest action.");
  if (typeof input.wallet !== "string" || !/^0x[0-9a-fA-F]{40}$/.test(input.wallet) || /^0x0{40}$/.test(input.wallet)) {
    throw new RequestError("Connect a valid wallet.");
  }
  const tokenId = input.action === "claim" ? input.tokenId : null;
  if (input.action === "claim" && (typeof tokenId !== "number" || !Number.isInteger(tokenId) || tokenId < 1 || tokenId > 4000)) {
    throw new RequestError("Enter a TOTZ Genesis number from 1 to 4000.");
  }
  return { action: input.action, wallet: input.wallet.toLowerCase(), tokenId } as Pick<Proof, "action" | "wallet" | "tokenId">;
}

function signingMessage(origin: string, proof: Proof) {
  const issued = new Date(proof.issued * 1000).toISOString();
  const expires = new Date((proof.issued + WINDOW_SECONDS) * 1000).toISOString();
  const action = proof.action === "claim" ? `Claim a Ghost Quest badge for TOTZ Genesis #${proof.tokenId}.` : "Find your saved Ghost Quest badge.";
  return `${new URL(origin).host} wants you to sign in with your Ethereum account:\n${getAddress(proof.wallet)}\n\n${action}\n\nURI: ${origin}/forge/ghost\nVersion: 1\nChain ID: 4663\nNonce: ${proof.nonce}\nIssued At: ${issued}\nExpiration Time: ${expires}`;
}

async function readInput(request: Request): Promise<Record<string, unknown>> {
  const reader = request.body?.getReader();
  if (!reader) throw new RequestError("Quest request required.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 4096) {
      await reader.cancel();
      throw new RequestError("Quest request is too large.", 413);
    }
    chunks.push(value);
  }
  try {
    const input = JSON.parse(await new Blob(chunks).text());
    if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error();
    return input;
  } catch {
    throw new RequestError("Invalid quest request.");
  }
}

async function ownsGenesis(proof: Proof) {
  const response = await fetch(RPC, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_call", params: [{
      to: GENESIS, data: "0x6352211e" + proof.tokenId!.toString(16).padStart(64, "0"),
    }, "latest"] }),
    signal: AbortSignal.timeout(6500),
  });
  if (!response.ok) throw new RequestError("Robinhood Chain is temporarily unavailable. Try again shortly.", 503);
  const { result, error } = await response.json();
  if (error?.code === 3) return false;
  if (typeof result !== "string" || !/^0x0{24}[0-9a-fA-F]{40}$/.test(result)) {
    throw new RequestError("Robinhood Chain is temporarily unavailable. Try again shortly.", 503);
  }
  return "0x" + result.slice(-40).toLowerCase() === proof.wallet;
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("origin") ?? "";
  const permitted = ORIGINS.has(origin) || PREVIEW.test(origin);
  const headers = {
    "Access-Control-Allow-Origin": permitted ? origin : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store",
    "Vary": "Origin",
  };
  const json = (data: unknown, status = 200) => Response.json(data, { status, headers });
  if (!permitted) return json({ error: "Origin not permitted." }, 403);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "POST") return json({ error: "Use POST." }, 405);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return json({ error: "JSON required." }, 415);

  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return json({ error: "Ghost Quest is temporarily unavailable." }, 503);

  try {
    const input = await readInput(request);
    if (input.step !== "challenge" && input.step !== "complete") throw new RequestError("Invalid quest step.");
    const intent = checkedIntent(input);
    if (intent.action === "claim" && input.answer !== "moon") throw new RequestError("Find what lights Ghost’s path first.");
    const now = Math.floor(Date.now() / 1000);
    const hmac = await crypto.subtle.importKey("raw", encoder.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
    const authenticatedPayload = (proof: Proof) => encoder.encode(JSON.stringify(["TOTZ ghost quest v1", origin, proof.action, proof.wallet, proof.tokenId, proof.nonce, proof.issued]));

    if (input.step === "challenge") {
      const proof = { ...intent, nonce: hex(crypto.getRandomValues(new Uint8Array(16))), issued: now };
      const mac = await crypto.subtle.sign("HMAC", hmac, authenticatedPayload(proof));
      return json({ nonce: proof.nonce, issued: proof.issued, ticket: hex(new Uint8Array(mac)), message: signingMessage(origin, proof) });
    }

    if (typeof input.nonce !== "string" || !/^[0-9a-f]{32}$/.test(input.nonce) ||
        typeof input.ticket !== "string" || !/^[0-9a-f]{64}$/.test(input.ticket) ||
        typeof input.issued !== "number" || !Number.isInteger(input.issued) || input.issued > now || now - input.issued > WINDOW_SECONDS) {
      throw new RequestError("Your wallet request expired. Connect again to continue.", 401);
    }
    const proof = { ...intent, nonce: input.nonce, issued: input.issued };
    const mac = Uint8Array.from(input.ticket.match(/../g)!, (pair) => parseInt(pair, 16));
    if (!await crypto.subtle.verify("HMAC", hmac, mac, authenticatedPayload(proof))) throw new RequestError("Invalid wallet request. Start again.", 401);
    let signer: string | undefined;
    if (typeof input.signature === "string" && /^0x(?:[a-fA-F0-9]{128}|[a-fA-F0-9]{130})$/.test(input.signature)) {
      try { signer = verifyMessage(signingMessage(origin, proof), input.signature).toLowerCase(); } catch { /* invalid signature */ }
    }
    if (signer !== proof.wallet) throw new RequestError("Could not verify that wallet signature.", 401);

    const table = `${url}/rest/v1/totz_ghost_badges`;
    const dbHeaders = { apikey: key, Authorization: `Bearer ${key}` };
    async function findBadge() {
      const response = await fetch(`${table}?wallet=eq.${proof.wallet}&select=token_id,earned_at`, { headers: dbHeaders, signal: AbortSignal.timeout(6500) });
      if (!response.ok) throw new Error("Badge lookup failed");
      return (await response.json())[0];
    }
    const existing = await findBadge();
    if (existing) return json({ badge: existing });
    if (proof.action === "restore") throw new RequestError("This wallet has not earned a Ghost Quest badge yet.", 404);
    if (!await ownsGenesis(proof)) throw new RequestError(`This wallet does not hold TOTZ Genesis #${proof.tokenId}.`, 403);

    const saved = await fetch(`${table}?on_conflict=wallet`, {
      method: "POST",
      headers: { ...dbHeaders, "Content-Type": "application/json", Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify({ wallet: proof.wallet, token_id: proof.tokenId }),
      signal: AbortSignal.timeout(6500),
    });
    if (!saved.ok) throw new Error("Badge save failed");
    const badge = await findBadge();
    if (!badge) throw new Error("Badge save was not confirmed");
    return json({ badge });
  } catch (error) {
    if (error instanceof RequestError) return json({ error: error.message }, error.status);
    return json({ error: "Ghost Quest is temporarily unavailable. Try again shortly." }, 503);
  }
});
