#!/usr/bin/env node
// fix-cookies.js  —  normalize a Cookie-Editor-style JSON export
// Usage: node fix-cookies.js input.json output.json

const fs = require("fs");

const [, , inPath, outPath] = process.argv;
if (!inPath || !outPath) {
  console.error("Usage: node fix-cookies.js input.json output.json");
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(inPath, "utf8"));
if (!Array.isArray(raw)) throw new Error("Input must be a JSON array");

// Try to extract `exp` (epoch seconds) from a JWT value
function jwtExp(value) {
  try {
    const v = decodeURIComponent(value);
    const parts = v.split(".");
    if (parts.length !== 3) return null;
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    return typeof payload.exp === "number" ? payload.exp : null;
  } catch {
    return null;
  }
}

const seen = new Map();

for (const c of raw) {
  if (!c || typeof c.name !== "string") continue;

  // --- 1. sameSite ---
  let sameSite = c.sameSite;
  if (!["strict", "lax", "none"].includes(sameSite)) sameSite = "lax";

  // --- 2. domain / hostOnly consistency ---
  let domain = c.domain ?? "";
  let hostOnly = c.hostOnly;
  if (hostOnly === false && !domain.startsWith(".")) {
    // Can't safely guess the parent domain; keep it host-only instead.
    hostOnly = true;
  }
  if (hostOnly === true && domain.startsWith(".")) {
    domain = domain.slice(1);
  }

  // --- 3. session vs expirationDate ---
  let session = c.session;
  let expirationDate = c.expirationDate;
  if (session === false && (expirationDate == null || typeof expirationDate !== "number")) {
    const exp = jwtExp(c.value);
    if (exp) {
      expirationDate = exp;
    } else {
      session = true;          // unknown expiry -> session cookie
      expirationDate = null;
    }
  }
  if (session === true) expirationDate = null;
  if (session == null) {
    session = expirationDate == null;
  }

  // --- 4. secure required when sameSite=none ---
  let secure = !!c.secure;
  if (sameSite === "none") secure = true;

  const fixed = {
    name: c.name,
    value: c.value ?? "",
    domain,
    path: c.path || "/",
    secure,
    httpOnly: !!c.httpOnly,
    sameSite,
    expirationDate,
    hostOnly,
    session,
  };

  // --- 5. dedup on (name, domain, path); last write wins ---
  seen.set(`${fixed.name}|${fixed.domain}|${fixed.path}`, fixed);
}

const out = [...seen.values()];
fs.writeFileSync(outPath, JSON.stringify(out, null, 2));
console.log(`Wrote ${out.length} cookies to ${outPath} (input had ${raw.length}).`);