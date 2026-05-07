"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Auth4Agent: () => Auth4Agent,
  Auth4AgentError: () => Auth4AgentError,
  AuthorizationError: () => AuthorizationError,
  ProtocolError: () => ProtocolError,
  TransportError: () => TransportError,
  VerificationError: () => VerificationError
});
module.exports = __toCommonJS(index_exports);

// src/errors/base.ts
var Auth4AgentError = class extends Error {
  code;
  status;
  constructor(message, code = "AUTH4AGENT_ERROR", status) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.status = status;
  }
};

// src/errors/transport.ts
var TransportError = class extends Auth4AgentError {
  constructor(message, status) {
    super(
      message,
      "TRANSPORT_ERROR",
      status
    );
  }
};

// src/errors/authorization.ts
var AuthorizationError = class extends Auth4AgentError {
  constructor(message) {
    super(
      message,
      "AUTHORIZATION_ERROR",
      403
    );
  }
};

// src/errors/verification.ts
var VerificationError = class extends Auth4AgentError {
  constructor(message) {
    super(
      message,
      "VERIFICATION_ERROR",
      401
    );
  }
};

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
      const text = await res.text();
      if (res.status === 401) {
        throw new VerificationError(
          text
        );
      }
      if (res.status === 403) {
        throw new AuthorizationError(
          text
        );
      }
      throw new TransportError(
        text,
        res.status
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
      if (res.status === 401) {
        throw new VerificationError(
          text
        );
      }
      if (res.status === 403) {
        throw new AuthorizationError(
          text
        );
      }
      throw new TransportError(
        text,
        res.status
      );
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
      if (res.status === 401) {
        throw new VerificationError(
          text
        );
      }
      if (res.status === 403) {
        throw new AuthorizationError(
          text
        );
      }
      throw new TransportError(
        text,
        res.status
      );
    }
    return res.json();
  }
};

// src/validation/schemas.ts
var import_zod = require("zod");

// src/constants.ts
var DID_REGEX = /^did:agent:[a-zA-Z0-9.-]+:[a-f0-9-]+$/;
var SCOPE_REGEX = /^[a-zA-Z0-9:_-]+$/;

// src/validation/schemas.ts
var DIDSchema = import_zod.z.string().regex(
  DID_REGEX,
  "invalid DID format"
);
var ScopeSchema = import_zod.z.string().regex(
  SCOPE_REGEX,
  "invalid scope format"
);
var ScopeArraySchema = import_zod.z.array(
  ScopeSchema
).min(
  1,
  "at least one scope required"
);
var AudienceSchema = import_zod.z.string().min(
  1,
  "audience required"
);
var URLSchema = import_zod.z.string().url(
  "invalid server url"
);
var JWTSchema = import_zod.z.string().regex(
  /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/,
  "invalid jwt"
);
var TTLSchema = import_zod.z.string().regex(
  /^[0-9]+(s|m|h)$/,
  "invalid ttl"
);

// src/validation/assert.ts
var import_zod2 = require("zod");

// src/errors/protocol.ts
var ProtocolError = class extends Auth4AgentError {
  constructor(message) {
    super(
      message,
      "PROTOCOL_ERROR"
    );
  }
};

// src/validation/assert.ts
function assertValid(schema, input) {
  try {
    return schema.parse(
      input
    );
  } catch (err) {
    if (err instanceof import_zod2.ZodError) {
      throw new ProtocolError(
        err.issues.map(
          (i) => i.message
        ).join(", ")
      );
    }
    throw err;
  }
}

// src/auth/challenge.ts
async function getChallenge(client, did) {
  return client.post(
    "/v1/challenge",
    {
      did
    }
  );
}

// src/crypto/ed25519.ts
var ed = __toESM(require("@noble/ed25519"), 1);
var import_sha2 = require("@noble/hashes/sha2.js");
ed.hashes.sha512 = import_sha2.sha512;
async function generateEd25519Keypair() {
  const seed = ed.utils.randomSecretKey();
  const publicKey = await ed.getPublicKey(
    seed
  );
  return {
    seed,
    publicKey
  };
}
async function signBytes(message, seed) {
  return ed.sign(
    message,
    seed
  );
}

// src/auth/sign.ts
async function signChallenge(challenge, nonce, seed) {
  const message = `auth4agents-challenge:${challenge}:${nonce}`;
  const signature = await signBytes(
    new TextEncoder().encode(message),
    seed
  );
  return Buffer.from(signature).toString("base64");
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
  assertValid(
    DIDSchema,
    input.did
  );
  assertValid(
    ScopeSchema,
    input.scope
  );
  assertValid(
    AudienceSchema,
    input.audience
  );
  const challenge = await getChallenge(
    client,
    input.did
  );
  const signature = await signChallenge(
    challenge.challenge,
    challenge.nonce,
    input.seed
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
var import_jose2 = require("jose");

// src/jwks/fetch.ts
async function fetchJWKS(client) {
  return client.get(
    "/.well-known/jwks.json"
  );
}

// src/jwks/resolve.ts
var import_jose = require("jose");
async function resolveJWK(jwks, kid) {
  const jwk = jwks.keys.find(
    (k) => k.kid === kid
  );
  if (!jwk) {
    throw new Error(
      "matching jwk not found"
    );
  }
  return (0, import_jose.importJWK)(
    jwk,
    "EdDSA"
  );
}

// src/jwt/verify.ts
async function verifyJWT(client, token) {
  assertValid(
    JWTSchema,
    token
  );
  const header = (0, import_jose2.decodeProtectedHeader)(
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
  return (0, import_jose2.jwtVerify)(
    token,
    publicKey,
    {
      algorithms: ["EdDSA"]
    }
  );
}

// src/did/create.ts
var import_crypto = require("crypto");
function toBase64(input) {
  return Buffer.from(input).toString("base64");
}
async function createIdentity(domain) {
  const {
    seed,
    publicKey
  } = await generateEd25519Keypair();
  const id = (0, import_crypto.randomUUID)();
  const did = `did:agent:${domain}:${id}`;
  const didDocument = {
    id: did,
    verificationMethod: [
      {
        id: `${did}#key-1`,
        type: "Ed25519VerificationKey2020",
        controller: did,
        publicKeyBase64: toBase64(publicKey)
      }
    ]
  };
  return {
    did,
    seed,
    publicKey,
    didDocument
  };
}

// src/operator/register.ts
function toBase642(input) {
  return Buffer.from(input).toString("base64");
}
async function registerOperator(client, input) {
  if (input.domain.trim() === "") {
    throw new Error(
      "domain required"
    );
  }
  return client.post(
    "/v1/operators",
    {
      domain: input.domain,
      root_public_key: toBase642(
        input.identity.publicKey
      )
    }
  );
}

// src/operator/verify.ts
async function getVerificationInstructions(client, operatorId) {
  return client.get(
    `/v1/operators/verify/${operatorId}`
  );
}
async function confirmOperatorVerification(client, operatorId) {
  return client.post(
    `/v1/operators/verify/${operatorId}`,
    {}
  );
}

// src/operator/resolve.ts
async function resolveOperator(client, operatorId) {
  return client.get(
    `/v1/operators/${operatorId}`
  );
}

// src/agent/register.ts
function toBase643(input) {
  return Buffer.from(input).toString("base64");
}
async function registerAgent(client, input) {
  return client.post(
    `/v1/operators/${input.operatorId}/agents`,
    {
      did: input.identity.did,
      did_document: input.identity.didDocument,
      agent_public_key: toBase643(
        input.identity.publicKey
      )
    }
  );
}

// src/agent/resolve.ts
async function resolveAgent(client, did) {
  return client.get(
    `/v1/agent/${encodeURIComponent(did)}`
  );
}

// src/agent/scopes.ts
async function updateAgentScopes(client, input) {
  assertValid(
    DIDSchema,
    input.did
  );
  assertValid(
    ScopeArraySchema,
    input.allowedScopes
  );
  return client.patch(
    `/v1/operators/${input.operatorId}/agents/scopes`,
    {
      did: input.did,
      allowed_scopes: input.allowedScopes
    }
  );
}

// src/sdk.ts
var Auth4Agent = class {
  client;
  constructor(options) {
    assertValid(
      URLSchema,
      options.server
    );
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
    resolve: (operatorId) => resolveOperator(
      this.client,
      operatorId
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
    ),
    updateScopes: (input) => updateAgentScopes(
      this.client,
      input
    )
  };
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Auth4Agent,
  Auth4AgentError,
  AuthorizationError,
  ProtocolError,
  TransportError,
  VerificationError
});
