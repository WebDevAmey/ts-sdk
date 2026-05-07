import * as jose from 'jose';

interface HTTPClientOptions {
    baseURL: string;
}
declare class HTTPClient {
    private options;
    constructor(options: HTTPClientOptions);
    get<T>(path: string): Promise<T>;
    post<T>(path: string, body: unknown): Promise<T>;
    patch<T>(path: string, body: unknown): Promise<T>;
}

interface AuthenticateInput {
    did: string;
    seed: Uint8Array;
    scope: string;
    audience: string;
    ttl?: string;
}
interface AuthenticateResponse {
    token: string;
    token_type: string;
    expires_at: string;
}
declare function authenticate(client: HTTPClient, input: AuthenticateInput): Promise<AuthenticateResponse>;

interface DIDDocument {
    id: string;
    verificationMethod: {
        id: string;
        type: string;
        controller: string;
        publicKeyBase64: string;
    }[];
}
interface DIDIdentity {
    did: string;
    seed: Uint8Array;
    publicKey: Uint8Array;
    didDocument: DIDDocument;
}

declare function createIdentity(domain: string): Promise<DIDIdentity>;

interface RegisterOperatorInput {
    domain: string;
    identity: DIDIdentity;
}
interface RegisterOperatorResponse {
    id: string;
    domain: string;
    status: string;
}
declare function registerOperator(client: HTTPClient, input: RegisterOperatorInput): Promise<RegisterOperatorResponse>;

interface RegisterAgentInput {
    operatorId: string;
    identity: DIDIdentity;
}
interface RegisterAgentResponse {
    id: string;
    operator_id: string;
    did: string;
    agent_public_key: string;
    status: string;
    created_at: string;
    updated_at: string;
    allowed_scopes: string[];
}
declare function registerAgent(client: HTTPClient, input: RegisterAgentInput): Promise<RegisterAgentResponse>;

interface UpdateScopesInput {
    operatorId: string;
    did: string;
    allowedScopes: string[];
}
interface UpdateScopesResponse {
    updated: boolean;
    did: string;
    allowed_scopes: string[];
}
declare function updateAgentScopes(client: HTTPClient, input: UpdateScopesInput): Promise<UpdateScopesResponse>;

interface Auth4AgentOptions {
    server: string;
}
declare class Auth4Agent {
    private client;
    constructor(options: Auth4AgentOptions);
    identity: {
        create: typeof createIdentity;
    };
    authenticate: (input: Parameters<typeof authenticate>[1]) => Promise<AuthenticateResponse>;
    verify: (token: string) => Promise<jose.JWTVerifyResult<jose.JWTPayload>>;
    operator: {
        register: (input: Parameters<typeof registerOperator>[1]) => Promise<RegisterOperatorResponse>;
        resolve: (operatorId: string) => Promise<ResolveOperatorResponse>;
        verification: {
            instructions: (operatorId: string) => Promise<unknown>;
            confirm: (operatorId: string) => Promise<unknown>;
        };
    };
    agent: {
        register: (input: Parameters<typeof registerAgent>[1]) => Promise<RegisterAgentResponse>;
        resolve: (did: string) => Promise<unknown>;
        updateScopes: (input: Parameters<typeof updateAgentScopes>[1]) => Promise<UpdateScopesResponse>;
    };
}

interface JWK {
    kty: string;
    crv: string;
    alg: string;
    use: string;
    kid: string;
    x: string;
}

interface JWTClaims {
    iss: string;
    sub: string;
    aud: string[];
    exp: number;
    iat: number;
    jti: string;
    scope: string;
    operator_id: string;
}

interface ResolveOperatorResponse {
    id: string;
    domain: string;
    status: string;
    domain_verified_at: string | null;
    created_at: string;
    updated_at: string;
}

declare class Auth4AgentError extends Error {
    code: string;
    status?: number;
    constructor(message: string, code?: string, status?: number);
}

declare class ProtocolError extends Auth4AgentError {
    constructor(message: string);
}

declare class VerificationError extends Auth4AgentError {
    constructor(message: string);
}

declare class AuthorizationError extends Auth4AgentError {
    constructor(message: string);
}

declare class TransportError extends Auth4AgentError {
    constructor(message: string, status?: number);
}

export { Auth4Agent, Auth4AgentError, type Auth4AgentOptions, type AuthenticateInput, type AuthenticateResponse, AuthorizationError, type DIDIdentity, type JWK, type JWTClaims, ProtocolError, type RegisterAgentInput, type RegisterAgentResponse, type RegisterOperatorInput, type RegisterOperatorResponse, type ResolveOperatorResponse, TransportError, type UpdateScopesInput, type UpdateScopesResponse, VerificationError };
