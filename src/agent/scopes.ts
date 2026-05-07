import { HTTPClient }
  from "../client/http"
import {
  DIDSchema,
  ScopeArraySchema
} from "../validation/schemas"

import {
  assertValid
} from "../validation/assert"
export interface UpdateScopesInput {

  operatorId: string

  did: string

  allowedScopes: string[]
}

export interface UpdateScopesResponse {

  updated: boolean

  did: string

  allowed_scopes: string[]
}

export async function updateAgentScopes(
  client: HTTPClient,
  input: UpdateScopesInput
): Promise<UpdateScopesResponse> {
  assertValid(
    DIDSchema,
    input.did
  )

  assertValid(
    ScopeArraySchema,
    input.allowedScopes
  )
  return client.patch(
    `/v1/operators/${input.operatorId}/agents/scopes`,
    {
      did:
        input.did,

      allowed_scopes:
        input.allowedScopes
    }
  )
}