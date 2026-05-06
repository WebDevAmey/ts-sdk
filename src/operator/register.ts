import type {
  KeyLike
} from "jose"

import {
  exportRawPublicKey
} from "../crypto/ed25519"

import { HTTPClient }
from "../client/http"

export interface RegisterOperatorInput {
  domain: string
  publicKey: KeyLike
}

export interface RegisterOperatorResponse {
  id: string
  domain: string
  status: string
}

export async function registerOperator(
  client: HTTPClient,
  input: RegisterOperatorInput
): Promise<RegisterOperatorResponse> {

  const rawKey =
    await exportRawPublicKey(
      input.publicKey as CryptoKey
    )

  return client.post(
    "/v1/operators",
    {
      domain:
        input.domain,

      root_public_key:
        rawKey
    }
  )
}