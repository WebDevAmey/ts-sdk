"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Auth4Agent: () => Auth4Agent
});
module.exports = __toCommonJS(index_exports);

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
var import_jose = require("jose");
async function signChallenge(challenge, privateKey) {
  const payload = new TextEncoder().encode(challenge);
  return new import_jose.CompactSign(payload).setProtectedHeader({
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
var import_jose3 = require("jose");

// src/jwks/fetch.ts
async function fetchJWKS(client) {
  return client.get(
    "/.well-known/jwks.json"
  );
}

// src/jwks/resolve.ts
var import_jose2 = require("jose");
async function resolveJWK(jwks, kid) {
  const jwk = jwks.keys.find(
    (k) => k.kid === kid
  );
  if (!jwk) {
    throw new Error(
      "matching jwk not found"
    );
  }
  return (0, import_jose2.importJWK)(
    jwk,
    "EdDSA"
  );
}

// src/jwt/verify.ts
async function verifyJWT(client, token) {
  const header = (0, import_jose3.decodeProtectedHeader)(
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
  return (0, import_jose3.jwtVerify)(
    token,
    publicKey,
    {
      algorithms: ["EdDSA"]
    }
  );
}

// src/did/create.ts
var import_crypto = require("crypto");

// src/crypto/ed25519.ts
var import_jose4 = require("jose");
async function generateEd25519Keypair() {
  const {
    publicKey,
    privateKey
  } = await (0, import_jose4.generateKeyPair)(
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
  const jwk = await (0, import_jose4.exportJWK)(key);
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
  const did = `did:agent:${domain}:${(0, import_crypto.randomUUID)()}`;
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Auth4Agent
});
