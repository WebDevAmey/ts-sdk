import { isValidScope, parseScope, scopeCovers, isScopeSatisfied, validateScopes, ScopeError } from "../src/scope.js";
import assert from "node:assert/strict";

assert.equal(isValidScope("read:payments"), true);
assert.equal(isValidScope("payments:*"), true);
assert.equal(isValidScope("*:read"), true);
assert.equal(isValidScope("*:*"), true);
assert.equal(isValidScope("READ:payments"), false);
assert.equal(isValidScope("no-colon"), false);
assert.equal(isValidScope(":action"), false);
assert.equal(isValidScope("ns:"), false);
assert.equal(isValidScope(""), false);

const p = parseScope("read:payments");
assert.equal(p.namespace, "read"); assert.equal(p.action, "payments");
assert.throws(() => parseScope("BAD"), ScopeError);

assert.equal(scopeCovers("read:payments", "read:payments"), true);
assert.equal(scopeCovers("read:payments", "write:payments"), false);
assert.equal(scopeCovers("payments:*", "payments:read"), true);
assert.equal(scopeCovers("payments:*", "invoices:read"), false);
assert.equal(scopeCovers("*:read", "payments:read"), true);
assert.equal(scopeCovers("*:read", "payments:write"), false);
assert.equal(scopeCovers("*:*", "admin:delete"), true);

assert.equal(isScopeSatisfied("read:payments", ["read:payments", "write:invoices"]), true);
assert.equal(isScopeSatisfied("admin:root", ["read:payments"]), false);
assert.throws(() => isScopeSatisfied("BAD", []), ScopeError);

const { valid, invalid } = validateScopes(["read:payments", "BAD", "write:invoices", ""]);
assert.deepEqual(valid, ["read:payments", "write:invoices"]);
assert.deepEqual(invalid, ["BAD", ""]);

console.log("scope: all tests passed");