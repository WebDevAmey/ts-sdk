export interface JWK {
  kty: string
  crv: string
  alg: string
  use: string
  kid: string
  x: string
}

export interface JWKS {
  keys: JWK[]
}