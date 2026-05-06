import type { JWKS } from "../types/jwk"

import { HTTPClient } from "../client/http"

export async function fetchJWKS(
  client: HTTPClient
): Promise<JWKS> {

  return client.get<JWKS>(
    "/.well-known/jwks.json"
  )
}