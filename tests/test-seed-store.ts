import { saveSeed, loadSeed } from "../src/seed-store.js";
import { randomBytes } from "node:crypto";
import { readFileSync, rmSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const PATH = "./tests/fixtures/test.key";
const PASS = "test-passphrase";

if (existsSync(PATH)) rmSync(PATH);

const seed = new Uint8Array(randomBytes(32));

saveSeed(seed, PATH, PASS);
assert.deepEqual(loadSeed(PATH, PASS), seed);

assert.throws(() => loadSeed(PATH, "wrong"), /decryption failed/);

const a = readFileSync(PATH, "utf-8");
saveSeed(seed, PATH, PASS);
assert.notEqual(readFileSync(PATH, "utf-8"), a);

assert.throws(() => saveSeed(new Uint8Array(0), PATH, PASS), /invalid input/);
assert.throws(() => saveSeed(seed, PATH, ""), /invalid input/);

rmSync(PATH, { force: true });
console.log("seed-store: all tests passed");