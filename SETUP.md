# Auth4Agents TypeScript SDK Setup

## Requirements

- Node.js 20+
- pnpm recommended
- Running Auth4Agents server

---

# Clone Repository

```bash
git clone https://github.com/atharvaarbat/ts-sdk.git
cd ts-sdk
```

---

# Install Dependencies

```bash
pnpm install
```

---

# Build SDK

```bash
pnpm build
```

---

# Local Development

The SDK expects an Auth4Agents server running locally.

Default:

```text
http://localhost:8080
```

---

# Running Tests

## 1. Bootstrap Operator

```bash
pnpm tsx tests/test-bootstrap.ts
```

Creates:

- operator identity
- operator registration
- fixtures/operator.json

---

# 2. Verify Domain

Follow verification instructions returned by the server.

Example methods:

- DNS TXT record
- HTTP verification file

Verification is intentionally asynchronous.

---

# 3. Confirm Verification

```bash
pnpm tsx tests/test-verify.ts
```

Expected:

```text
operator verified
```

---

# 4. Run Authentication Flow

```bash
pnpm tsx tests/test-authenticate.ts
```

This tests:

- agent registration
- authorization scopes
- challenge generation
- detached proof signing
- JWT issuance
- JWT verification

---

# Build Output

Compiled SDK:

```text
dist/
```

---

# Publishing

Before publishing:

```bash
pnpm build
npm publish
```

Ensure:

- tests excluded
- fixtures excluded
- secrets removed
- debug logs removed

---

# Security Reminder

This SDK handles raw Ed25519 seed material.

The SDK does not currently implement:

- secure hardware storage
- encrypted key vaults
- HSM support
- TPM integration
- secure enclave support

Production deployments must implement secure secret management externally.