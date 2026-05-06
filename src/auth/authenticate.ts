import type {
  KeyLike
} from "jose"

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

  privateKey: KeyLike

  scope: string
  audience: string

  ttl?: string
}

export async function authenticate(
  client: HTTPClient,
  input: AuthenticateInput
) {

  const challenge =
    await getChallenge(
      client,
      input.did
    )

  const signature =
    await signChallenge(
      challenge.challenge,
      input.privateKey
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