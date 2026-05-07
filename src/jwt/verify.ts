import {
  decodeProtectedHeader,
  jwtVerify
} from "jose"
import {
  JWTSchema
} from "../validation/schemas"

import {
  assertValid
} from "../validation/assert"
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

  assertValid(
    JWTSchema,
    token
  )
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