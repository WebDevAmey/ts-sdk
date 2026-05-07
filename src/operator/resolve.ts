import { HTTPClient }
from "../client/http"

export interface ResolveOperatorResponse {

  id: string

  domain: string

  status: string

  domain_verified_at:
    string | null

  created_at: string

  updated_at: string
}

export async function resolveOperator(
  client: HTTPClient,
  operatorId: string
): Promise<ResolveOperatorResponse> {

  return client.get(
    `/v1/operators/${operatorId}`
  )
}