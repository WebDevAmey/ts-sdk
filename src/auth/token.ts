import { HTTPClient }
from "../client/http"

export interface TokenResponse {
  token: string
  token_type: string
  expires_at: string
}

export interface ExchangeTokenInput {
  did: string

  challenge: string
  nonce: string

  signature: string

  scope: string
  audience: string

  ttl?: string
}

export async function exchangeToken(
  client: HTTPClient,
  input: ExchangeTokenInput
): Promise<TokenResponse> {

  return client.post(
    "/v1/token",
    {
      did: input.did,

      challenge:
        input.challenge,

      nonce:
        input.nonce,

      signature:
        input.signature,

      scope:
        input.scope,

      audience:
        input.audience,

      ttl:
        input.ttl ??
        "1h"
    }
  )
}