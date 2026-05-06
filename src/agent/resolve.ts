import { HTTPClient }
from "../client/http"

export async function resolveAgent(
  client: HTTPClient,
  did: string
) {

  return client.get(
    `/v1/agent/${encodeURIComponent(did)}`
  )
}