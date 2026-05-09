import { createCipheriv, createDecipheriv, pbkdf2Sync, randomBytes } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ALG  = "aes-256-gcm";
const ITER = 200_000;
const KL   = 32;
const IVL  = 12;
const SL   = 16;
const VER  = 1;

type SF = { v: number; s: string; i: string; t: string; c: string };

const isSF = (x: unknown): x is SF =>
  !!x &&
  typeof x === "object" &&
  ["v","s","i","t","c"].every(k => k in (x as object)) &&
  typeof (x as SF).v === "number";

const dk = (p: string, s: Buffer): Buffer =>
  pbkdf2Sync(p, s, ITER, KL, "sha256");

export function saveSeed(seed: Uint8Array, path: string, passphrase: string): void {
  if (!seed.length || !passphrase) throw new TypeError("SeedStore: invalid input");
  const s = randomBytes(SL);
  const i = randomBytes(IVL);
  const cipher = createCipheriv(ALG, dk(passphrase, s), i);
  const c = Buffer.concat([cipher.update(Buffer.from(seed)), cipher.final()]);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(
    path,
    JSON.stringify({ v: VER, s: s.toString("hex"), i: i.toString("hex"), t: cipher.getAuthTag().toString("hex"), c: c.toString("hex") }),
    { mode: 0o600 }
  );
}

export function loadSeed(path: string, passphrase: string): Uint8Array {
  let f: unknown;
  try { f = JSON.parse(readFileSync(path, "utf-8")); }
  catch { throw new Error(`SeedStore: cannot read ${path}`); }
  if (!isSF(f)) throw new Error("SeedStore: invalid file");
  if (f.v !== VER) throw new Error(`SeedStore: unsupported version ${f.v}`);
  const d = createDecipheriv(ALG, dk(passphrase, Buffer.from(f.s, "hex")), Buffer.from(f.i, "hex"));
  d.setAuthTag(Buffer.from(f.t, "hex"));
  try {
    return new Uint8Array(Buffer.concat([d.update(Buffer.from(f.c, "hex")), d.final()]));
  } catch {
    throw new Error("SeedStore: decryption failed");
  }
}