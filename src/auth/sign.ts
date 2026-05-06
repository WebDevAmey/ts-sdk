import {
  CompactSign
} from "jose"

import type {
  KeyLike
} from "jose"

export async function signChallenge(
  challenge: string,
  privateKey: KeyLike
): Promise<string> {

  const payload =
    new TextEncoder()
      .encode(challenge)

  return new CompactSign(payload)
    .setProtectedHeader({
      alg: "EdDSA"
    })
    .sign(privateKey)
}