import {
  decodeProtectedHeader,
  jwtVerify
} from "jose"

import { HTTPClient }
from "../client/http"

import {
  fetchJWKS
} from "../jwks/fetch"

import {
  resolveJWK
} from "../jwks/resolve"

export async function verifyJWT(
  client: HTTPClient,
  token: string
) {

  const header =
    decodeProtectedHeader(
      token
    )

  if (!header.kid) {
    throw new Error(
      "missing kid"
    )
  }

  const jwks =
    await fetchJWKS(client)

  const publicKey =
    await resolveJWK(
      jwks,
      header.kid
    )

  return jwtVerify(
    token,
    publicKey,
    {
      algorithms: ["EdDSA"]
    }
  )
}