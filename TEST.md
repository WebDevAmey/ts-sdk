# Auth4Agents SDK Testing

## Requirements

- Auth4Agents server running on:
  http://localhost:8080

- PostgreSQL configured

- Domain ownership available for verification

---

# Install Dependencies

```bash
pnpm install
```

---

# Test Flow

The protocol contains a real-world trust establishment step.

Operator domains must be verified before agents can authenticate.

Testing is therefore split into stages.

---

# 1. Bootstrap Operator

Creates:
- operator identity
- operator registration
- fixture file

```bash
pnpm tsx tests/test-bootstrap.ts
```

This creates:

```text
fixtures/operator.json
```

---

# 2. Verify Domain

Follow the verification instructions returned by the server.

Example:

- add DNS TXT record
- upload verification file
- wait for propagation

Then verify operator status.

---

# 3. Verify Operator Status

```bash
pnpm tsx tests/test-verify.ts
```

Expected:

```text
operator verified
```

---

# 4. Run Full Authentication Test

```bash
pnpm tsx tests/test-authenticate.ts
```

This tests:

- agent registration
- scope updates
- challenge generation
- detached Ed25519 signatures
- token issuance
- JWT verification

Expected result:

```text
token verified
```

---

# Notes

The protocol uses:

- raw Ed25519 identities
- detached proof signatures
- JWT access tokens
- operator-controlled authorization

Domain verification is intentionally asynchronous and cannot be skipped.