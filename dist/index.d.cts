import * as jose from 'jose';
import { KeyLike } from 'jose';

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

interface RegisterOperatorInput {
    domain: string;
    publicKey: KeyLike;
}
interface RegisterOperatorResponse {
    id: string;
    domain: string;
    status: string;
}
declare function registerOperator(client: HTTPClient, input: RegisterOperatorInput): Promise<RegisterOperatorResponse>;

interface TokenResponse {
    token: string;
    token_type: string;
    expires_at: string;
}

interface AuthenticateInput {
    did: string;
    privateKey: KeyLike;
    scope: string;
    audience: string;
    ttl?: string;
}
declare function authenticate(client: HTTPClient, input: AuthenticateInput): Promise<TokenResponse>;

interface DIDIdentity {
    did: string;
    publicKey: KeyLike;
    privateKey: KeyLike;
    didDocument: Record<string, unknown>;
}

declare function createIdentity(domain: string): Promise<DIDIdentity>;

interface RegisterAgentInput {
    operatorId: string;
    identity: DIDIdentity;
}
declare function registerAgent(client: HTTPClient, input: RegisterAgentInput): Promise<unknown>;

interface JWK {
    kty: string;
    crv: string;
    alg: string;
    use: string;
    kid: string;
    x: string;
}
interface JWKS {
    keys: JWK[];
}

interface Auth4AgentJWT {
    iss: string;
    sub: string;
    aud: string[];
    exp: number;
    iat: number;
    jti: string;
    scope: string;
    operator_id: string;
}

interface Auth4AgentOptions {
    server: string;
}
declare class Auth4Agent {
    client: HTTPClient;
    constructor(options: Auth4AgentOptions);
    identity: {
        create: typeof createIdentity;
    };
    authenticate: (input: Parameters<typeof authenticate>[1]) => Promise<TokenResponse>;
    verify: (token: string) => Promise<jose.JWTVerifyResult<jose.JWTPayload>>;
    operator: {
        register: (input: Parameters<typeof registerOperator>[1]) => Promise<RegisterOperatorResponse>;
        verification: {
            instructions: (operatorId: string) => Promise<unknown>;
            confirm: (operatorId: string) => Promise<unknown>;
        };
    };
    agent: {
        register: (input: Parameters<typeof registerAgent>[1]) => Promise<unknown>;
        resolve: (did: string) => Promise<unknown>;
    };
}

export { Auth4Agent, type Auth4AgentJWT, type Auth4AgentOptions, type DIDIdentity, type JWK, type JWKS };
