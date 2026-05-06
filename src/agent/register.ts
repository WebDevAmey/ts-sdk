import type {
  DIDIdentity
} from "../types/did"

import {
  exportRawPublicKey
} from "../crypto/ed25519"

import { HTTPClient }
from "../client/http"

export interface RegisterAgentInput {
  operatorId: string
  identity: DIDIdentity
}

export async function registerAgent(
  client: HTTPClient,
  input: RegisterAgentInput
) {

  const rawKey =
    await exportRawPublicKey(
      input.identity.publicKey as CryptoKey
    )

  return client.post(
    `/v1/operators/${input.operatorId}/agents`,
    {
      did:
        input.identity.did,

      did_document:
        input.identity.didDocument,

      agent_public_key:
        rawKey
    }
  )
}