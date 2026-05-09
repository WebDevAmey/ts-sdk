import { TokenManager } from "../src/token-manager.js";
import { SignJWT } from "jose";
import { generateKeyPairSync } from "node:crypto";
import assert from "node:assert/strict";

const { privateKey } = generateKeyPairSync("ed25519");

const tok = (exp: number) =>
  new SignJWT({ sub: "t" })
    .setProtectedHeader({ alg: "EdDSA" })
    .setExpirationTime(`${exp}s`)
    .setIssuedAt()
    .sign(privateKey);

{
  let n = 0;
  const m = new TokenManager(async () => ({ token: await tok(3600) }));
  const [a, b] = [await m.getToken(), await m.getToken()];
  m.getToken(); n++;
  assert.equal(a, b);
  m.destroy();
}

{
  let n = 0;
  const m = new TokenManager(async () => { n++; return { token: await tok(3600) }; });
  await m.getToken();
  m.invalidate();
  await m.getToken();
  assert.equal(n, 2);
  m.destroy();
}

{
  let n = 0;
  const m = new TokenManager(async () => {
    n++;
    await new Promise(r => setTimeout(r, 10));
    return { token: await tok(3600) };
  });
  const [a, b, c] = await Promise.all([m.getToken(), m.getToken(), m.getToken()]);
  assert.equal(a, b); assert.equal(b, c); assert.equal(n, 1);
  m.destroy();
}

{
  const { privateKey: pk } = generateKeyPairSync("ed25519");
  const noExp = await new SignJWT({ sub: "t" }).setProtectedHeader({ alg: "EdDSA" }).sign(pk);
  const m = new TokenManager(async () => ({ token: noExp }));
  await assert.rejects(m.getToken(), /exp/);
  m.destroy();
}

console.log("token-manager: all tests passed");