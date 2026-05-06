// src/client/http.ts
var HTTPClient = class {
  constructor(options) {
    this.options = options;
  }
  options;
  async get(path) {
    const res = await fetch(
      this.options.baseURL + path
    );
    if (!res.ok) {
      throw new Error(
        `GET ${path} failed`
      );
    }
    return res.json();
  }
  async post(path, body) {
    const res = await fetch(
      this.options.baseURL + path,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      }
    );
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text);
    }
    return res.json();
  }
  async patch(path, body) {
    const res = await fetch(
      this.options.baseURL + path,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      }
    );
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text);
    }
    return res.json();
  }
};

// src/auth/challenge.ts
async function getChallenge(client, did) {
  return client.post(
    "/v1/challenge",
    {
      did
    }
  );
}

// src/auth/sign.ts
import {
  CompactSign
} from "jose";
async function signChallenge(challenge, privateKey) {
  const payload = new TextEncoder().encode(challenge);
  return new CompactSign(payload).setProtectedHeader({
    alg: "EdDSA"
  }).sign(privateKey);
}

// src/auth/token.ts
async function exchangeToken(client, input) {
  return client.post(
    "/v1/token",
    {
      did: input.did,
      challenge: input.challenge,
      nonce: input.nonce,
      signature: input.signature,
      scope: input.scope,
      audience: input.audience,
      ttl: input.ttl ?? "1h"
    }
  );
}

// src/auth/authenticate.ts
async function authenticate(client, input) {
  const challenge = await getChallenge(
    client,
    input.did
  );
  const signature = await signChallenge(
    challenge.challenge,
    input.privateKey
  );
  return exchangeToken(
    client,
    {
      did: input.did,
      challenge: challenge.challenge,
      nonce: challenge.nonce,
      signature,
      scope: input.scope,
      audience: input.audience,
      ttl: input.ttl
    }
  );
}

// src/jwt/verify.ts
import {
  decodeProtectedHeader,
  jwtVerify
} from "jose";

// src/jwks/fetch.ts
async function fetchJWKS(client) {
  return client.get(
    "/.well-known/jwks.json"
  );
}

// src/jwks/resolve.ts
import {
  importJWK
} from "jose";
async function resolveJWK(jwks, kid) {
  const jwk = jwks.keys.find(
    (k) => k.kid === kid
  );
  if (!jwk) {
    throw new Error(
      "matching jwk not found"
    );
  }
  return importJWK(
    jwk,
    "EdDSA"
  );
}

// src/jwt/verify.ts
async function verifyJWT(client, token) {
  const header = decodeProtectedHeader(
    token
  );
  if (!header.kid) {
    throw new Error(
      "missing kid"
    );
  }
  const jwks = await fetchJWKS(client);
  const publicKey = await resolveJWK(
    jwks,
    header.kid
  );
  return jwtVerify(
    token,
    publicKey,
    {
      algorithms: ["EdDSA"]
    }
  );
}

// src/did/create.ts
import { randomUUID } from "crypto";

// src/crypto/ed25519.ts
import {
  exportJWK,
  generateKeyPair
} from "jose";
async function generateEd25519Keypair() {
  const {
    publicKey,
    privateKey
  } = await generateKeyPair(
    "EdDSA"
  );
  return {
    publicKey,
    privateKey
  };
}
function base64urlToBase64(input) {
  let output = input.replace(/-/g, "+").replace(/_/g, "/");
  while (output.length % 4) {
    output += "=";
  }
  return output;
}
async function exportRawPublicKey(key) {
  const jwk = await exportJWK(key);
  if (!jwk.x) {
    throw new Error(
      "missing jwk x"
    );
  }
  return base64urlToBase64(
    jwk.x
  );
}

// src/did/create.ts
async function createIdentity(domain) {
  const {
    publicKey,
    privateKey
  } = await generateEd25519Keypair();
  const did = `did:agent:${domain}:${randomUUID()}`;
  return {
    did,
    publicKey,
    privateKey,
    didDocument: {
      id: did,
      verificationMethod: [
        {
          id: `${did}#key-1`,
          type: "Ed25519VerificationKey2020",
          controller: did
        }
      ]
    }
  };
}

// src/operator/register.ts
async function registerOperator(client, input) {
  const rawKey = await exportRawPublicKey(
    input.publicKey
  );
  return client.post(
    "/v1/operators",
    {
      domain: input.domain,
      root_public_key: rawKey
    }
  );
}

// src/operator/verify.ts
async function getVerificationInstructions(client, operatorId) {
  return client.get(
    `/v1/operators/${operatorId}/verify`
  );
}
async function confirmOperatorVerification(client, operatorId) {
  return client.post(
    `/v1/operators/${operatorId}/verify`,
    {}
  );
}

// src/agent/register.ts
async function registerAgent(client, input) {
  const rawKey = await exportRawPublicKey(
    input.identity.publicKey
  );
  return client.post(
    `/v1/operators/${input.operatorId}/agents`,
    {
      did: input.identity.did,
      did_document: input.identity.didDocument,
      agent_public_key: rawKey
    }
  );
}

// src/agent/resolve.ts
async function resolveAgent(client, did) {
  return client.get(
    `/v1/agent/${encodeURIComponent(did)}`
  );
}

// src/index.ts
var Auth4Agent = class {
  client;
  constructor(options) {
    this.client = new HTTPClient({
      baseURL: options.server
    });
  }
  identity = {
    create: createIdentity
  };
  authenticate = (input) => authenticate(
    this.client,
    input
  );
  verify = (token) => verifyJWT(
    this.client,
    token
  );
  operator = {
    register: (input) => registerOperator(
      this.client,
      input
    ),
    verification: {
      instructions: (operatorId) => getVerificationInstructions(
        this.client,
        operatorId
      ),
      confirm: (operatorId) => confirmOperatorVerification(
        this.client,
        operatorId
      )
    }
  };
  agent = {
    register: (input) => registerAgent(
      this.client,
      input
    ),
    resolve: (did) => resolveAgent(
      this.client,
      did
    )
  };
};
export {
  Auth4Agent
};
