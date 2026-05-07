import type {
  DIDIdentity
} from "../types/did"

import { HTTPClient }
from "../client/http"

export interface RegisterAgentInput {

  operatorId: string

  identity: DIDIdentity
}
export interface RegisterAgentResponse {

  id: string

  operator_id: string

  did: string

  agent_public_key: string

  status: string

  created_at: string

  updated_at: string

  allowed_scopes: string[]
}
function toBase64(
  input: Uint8Array
): string {

  return Buffer
    .from(input)
    .toString("base64")
}

export async function registerAgent(
  client: HTTPClient,
  input: RegisterAgentInput
): Promise<RegisterAgentResponse> {

  return client.post(
    `/v1/operators/${input.operatorId}/agents`,
    {
      did:
        input.identity.did,

      did_document:
        input.identity.didDocument,

      agent_public_key:
        toBase64(
          input.identity
            .publicKey
        )
    }
  )
}