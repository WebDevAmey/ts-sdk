import {
  DIDSchema,
  AudienceSchema,
  ScopeSchema
} from "../validation/schemas"

import {
  assertValid
} from "../validation/assert"
import {
  getChallenge
} from "./challenge"

import {
  signChallenge
} from "./sign"

import {
  exchangeToken
} from "./token"

import { HTTPClient }
  from "../client/http"

export interface AuthenticateInput {
  did: string

  seed: Uint8Array
  scope: string
  audience: string

  ttl?: string
}
export interface AuthenticateResponse {

  token: string

  token_type: string

  expires_at: string
}
export async function authenticate(
  client: HTTPClient,
  input: AuthenticateInput
): Promise<AuthenticateResponse> {
  assertValid(
    DIDSchema,
    input.did
  )

  assertValid(
    ScopeSchema,
    input.scope
  )

  assertValid(
    AudienceSchema,
    input.audience
  )
  const challenge =
    await getChallenge(
      client,
      input.did
    )

  const signature =
    await signChallenge(
      challenge.challenge,
      challenge.nonce,
      input.seed
    )

  return exchangeToken(
    client,
    {
      did: input.did,

      challenge:
        challenge.challenge,

      nonce:
        challenge.nonce,

      signature,

      scope:
        input.scope,

      audience:
        input.audience,

      ttl:
        input.ttl
    }
  )
}