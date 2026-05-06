# `@auth4agents/sdk`

The SDK should NOT become:

```text id="j8m2vx"
CLI rewritten in TypeScript
```

That is a common mistake.

The SDK should expose:

```text id="u4x7pn"
protocol primitives
```

so developers can embed Auth4Agent directly into:

* AI agents
* Node.js services
* MCP servers
* edge runtimes
* autonomous systems
* workflows
* orchestration layers

The SDK should feel like:

* Stripe SDK
* Clerk SDK
* Lucia
* jose
* Supabase client

NOT:

```text id="q3v9mk"
shell command wrappers
```

---

# Recommended SDK Scope — Phase 1

---

# Core Areas

```text id="n6p1tx"
1. identity
2. authentication
3. authorization
4. verification
5. discovery
6. cryptography
```

---

# Proposed Package Structure

```text id="h2x8vq"
src/
├── client/
├── crypto/
├── did/
├── jwt/
├── jwks/
├── auth/
├── operator/
├── agent/
├── types/
├── errors/
├── utils/
└── index.ts
```

---

# PUBLIC API DESIGN

The public API matters enormously.

Bad SDKs expose:

```text id="w5m3pk"
transport internals
```

Good SDKs expose:

```text id="v1q7tx"
high-level trust operations
```

---

# Recommended Main API

```ts id="z8m4vn"
import { Auth4Agent } from "@auth4agents/sdk"
```

---

# Top-Level Client

```ts id="k2x9pr"
const auth = new Auth4Agent({
  server: "https://auth.example.com"
})
```

---

# Phase 1 SDK Modules

---

# 1. Identity Module

Purpose:

* DID generation
* key generation
* DID document generation

---

## Example

```ts id="p6m1tx"
const identity = await auth.identity.create({
  domain: "example.com"
})
```

Returns:

```ts id="t9v4qp"
{
  did,
  publicKey,
  privateKey,
  didDocument
}
```

---

# Files

```text id="y7q2mx"
src/did/create.ts
src/did/document.ts
src/did/resolve.ts
```

---

# 2. Authentication Module

Purpose:

* challenge flow
* proof signing
* token issuance

This is the core SDK feature.

---

## Example

```ts id="d3x8pn"
const token = await auth.authenticate({
  did,
  privateKey,
  scope: "read:payments",
  audience: "api.example.com"
})
```

Internally:
1.
fetch challenge

2.

sign challenge

3.

exchange proof

4.

return JWT

---

# Files

```text id="m5v1tk"
src/auth/challenge.ts
src/auth/sign.ts
src/auth/token.ts
src/auth/authenticate.ts
```

---

# 3. Verification Module

Critical.

Purpose:

* offline verification
* JWKS verification
* issuer validation

---

## Example

```ts id="r8p4vx"
const result = await auth.verify(token)
```

Must perform:

* signature verification
* kid lookup
* JWKS fetch
* expiration validation
* issuer validation

---

# Files

```text id="u2m7qn"
src/jwt/verify.ts
src/jwks/fetch.ts
src/jwks/cache.ts
src/jwks/resolve.ts
```

---

# 4. Operator Module

Purpose:

* operator registration
* domain verification
* scope management

---

## Example

```ts id="h9x1pk"
await auth.operator.register({
  domain,
  rootPublicKey
})
```

---

## Scope Management

```ts id="w4m8tv"
await auth.operator.setScopes({
  did,
  scopes: [
    "read:payments"
  ]
})
```

---

# Files

```text id="n1q5vr"
src/operator/register.ts
src/operator/verify.ts
src/operator/scopes.ts
```

---

# 5. Agent Module

Purpose:

* register agent
* manage DID
* resolve metadata

---

## Example

```ts id="q7v2mx"
await auth.agent.register({
  did,
  didDocument,
  operatorId
})
```

---

# Files

```text id="p3m8tk"
src/agent/register.ts
src/agent/resolve.ts
```

---

# 6. Crypto Module

Critical.

DO NOT scatter crypto everywhere.

Centralize:

* Ed25519
* base64url
* challenge signing
* nonce generation

---

# Files

```text id="v6x1pn"
src/crypto/ed25519.ts
src/crypto/base64url.ts
src/crypto/random.ts
```

---

# 7. HTTP Client Layer

You NEED:

* retries
* timeouts
* typed responses
* consistent errors

---

# Files

```text id="c8m4vq"
src/client/http.ts
src/client/errors.ts
src/client/types.ts
```

---

# 8. Type Definitions

Very important.

---

# Files

```text id="k5x9tr"
src/types/jwt.ts
src/types/jwk.ts
src/types/did.ts
src/types/operator.ts
src/types/agent.ts
```

---

# CRITICAL SDK DESIGN DECISIONS

---

# 1. Never Store Private Keys Automatically

The SDK should NOT:

```text id="u9m2pk"
write files automatically
```

That is CLI behavior.

SDK users control storage.

The SDK should only:

```text id="j4v8qn"
return key material
```

---

# 2. Browser Support

Decide EARLY.

If browser support matters:

* use WebCrypto
* avoid Node-only APIs
* avoid fs
* avoid Buffer assumptions

Recommendation:

```text id="h7p1tx"
support browser + node from day 1
```

Huge long-term advantage.

---

# 3. Use `jose`

Do NOT manually implement JWT verification.

Use:

```text id="r2m6vk"
jose
```

for:

* JWT verification
* JWKS parsing
* EdDSA verification

This is extremely important.

Never roll your own JWT stack.

---

# 4. SDK Should Be Stateless

No:

* hidden caches
* implicit local files
* singleton auth state

Everything explicit.

---

# 5. Errors Must Be Typed

Bad:

```ts id="w1q4pn"
throw new Error("failed")
```

Good:

```ts id="n8x2tv"
throw new ScopeNotAllowedError()
```

---

# Phase 1 Public API Recommendation

This is the most important part.

---

# Minimal API Surface

```ts id="p5m7vq"
auth.identity.create()

auth.operator.register()

auth.operator.verify()

auth.agent.register()

auth.operator.setScopes()

auth.authenticate()

auth.verify()

auth.resolve()
```

Small.
Focused.
Protocol-oriented.

---

# Package Dependencies

Recommended:

```json id="t4x1pk"
{
  "jose": "^5",
  "zod": "^3"
}
```

Optional:

```json id="m7v9qn"
"cross-fetch"
```

Avoid:

* axios
* heavyweight crypto libs
* node-only deps

---

# Future Phase 2 Modules

NOT now.

Later:

* federation
* attestations
* delegated capabilities
* distributed trust
* streaming auth
* capability tokens
* trust graph APIs

---

# Most Important SDK Principle

The SDK should expose:

```text id="f8q3vx"
cryptographic trust primitives
```

NOT:

```text id="d2m7pk"
REST endpoint wrappers
```

That distinction determines whether this becomes:

```text id="v5x1tn"
real infrastructure
```

or:

```text id="j9m4qr"
yet another API client
```
