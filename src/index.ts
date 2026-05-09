export {
  Auth4Agent
} from "./sdk"

export type {
  Auth4AgentOptions
} from "./sdk"

export type {
  DIDIdentity
} from "./types/did"

export type {
  JWK
} from "./types/jwk"

export type {
  JWTClaims
} from "./types/jwt"

export type {
  RegisterOperatorInput,
  RegisterOperatorResponse
} from "./operator/register"

export type {
  ResolveOperatorResponse
} from "./operator/resolve"

export type {
  RegisterAgentInput,
  RegisterAgentResponse
} from "./agent/register"

export type {
  UpdateScopesInput,
  UpdateScopesResponse
} from "./agent/scopes"

export type {
  AuthenticateInput,
  AuthenticateResponse
} from "./auth/authenticate"

export * from "./errors/base"
export * from "./errors/protocol"
export * from "./errors/verification"
export * from "./errors/authorization"
export * from "./errors/transport"

export { saveSeed, loadSeed } from "./seed-store.js";
export { TokenManager } from "./token-manager.js";
export type { TokenManagerOptions, AuthFn } from "./token-manager.js";
export { isValidScope, parseScope, scopeCovers, isScopeSatisfied, validateScopes, ScopeError } from "./scope.js";
export type { ParsedScope } from "./scope.js";