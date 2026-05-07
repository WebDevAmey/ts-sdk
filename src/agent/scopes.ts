import { HTTPClient }
from "../client/http"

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