export interface Auth4AgentJWT {
  iss: string
  sub: string
  aud: string[]
  exp: number
  iat: number
  jti: string

  scope: string
  operator_id: string
}