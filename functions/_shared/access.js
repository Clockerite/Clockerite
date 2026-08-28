import { error } from "./http.js";

let cachedKeys;
let keysExpireAt = 0;

function decodePart(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  return Uint8Array.from(atob(normalized), (character) => character.charCodeAt(0));
}

function readCookie(request, name) {
  const cookies = request.headers.get("Cookie") ?? "";
  return cookies.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${name}=`))?.slice(name.length + 1);
}

async function getKeys(teamDomain) {
  if (cachedKeys && Date.now() < keysExpireAt) return cachedKeys;
  const response = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`);
  if (!response.ok) throw new Error("Access certificate lookup failed");
  cachedKeys = (await response.json()).keys;
  keysExpireAt = Date.now() + 60 * 60 * 1000;
  return cachedKeys;
}

export async function verifyAccess(request, env) {
  if (!env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD || !env.ADMIN_EMAILS) return null;
  const token = request.headers.get("Cf-Access-Jwt-Assertion") ?? readCookie(request, "CF_Authorization");
  if (!token) return null;

  const parts = token.split(".");
  if (parts.length !== 3) return null;

  try {
    const header = JSON.parse(new TextDecoder().decode(decodePart(parts[0])));
    const payload = JSON.parse(new TextDecoder().decode(decodePart(parts[1])));
    if (header.alg !== "RS256" || !header.kid) return null;

    const jwk = (await getKeys(env.ACCESS_TEAM_DOMAIN)).find((key) => key.kid === header.kid);
    if (!jwk) return null;
    const publicKey = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const valid = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", publicKey, decodePart(parts[2]), new TextEncoder().encode(`${parts[0]}.${parts[1]}`));
    const now = Math.floor(Date.now() / 1000);
    const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    const allowedEmails = env.ADMIN_EMAILS.split(",").map((email) => email.trim().toLowerCase());
    const issuer = `https://${env.ACCESS_TEAM_DOMAIN}`.replace(/\/$/, "");

    if (!valid || payload.exp <= now || (payload.nbf && payload.nbf > now) || !audiences.includes(env.ACCESS_AUD) || payload.iss?.replace(/\/$/, "") !== issuer || !allowedEmails.includes(payload.email?.toLowerCase())) return null;
    return { email: payload.email, subject: payload.sub };
  } catch {
    return null;
  }
}

export async function requireAccess(context) {
  const requestId = crypto.randomUUID();
  const identity = await verifyAccess(context.request, context.env);
  if (!identity) return { response: error("UNAUTHORIZED", "Authentication is required.", 401, requestId) };
  return { identity };
}
