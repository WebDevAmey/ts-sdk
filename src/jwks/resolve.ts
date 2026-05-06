import {
  importJWK
} from "jose"

import type {
  JWKS
} from "../types/jwk"

export async function resolveJWK(
  jwks: JWKS,
  kid: string
) {

  const jwk = jwks.keys.find(
    k => k.kid === kid
  )

  if (!jwk) {
    throw new Error(
      "matching jwk not found"
    )
  }

  return importJWK(
    jwk,
    "EdDSA"
  )
}