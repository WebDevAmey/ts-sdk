import {
  signBytes
} from "../crypto/ed25519"

export async function signChallenge(
  challenge: string,
  nonce: string,
  seed: Uint8Array
): Promise<string> {

  const message =
    `auth4agents-challenge:${challenge}:${nonce}`

  const signature =
    await signBytes(
      new TextEncoder()
        .encode(message),

      seed
    )


  return Buffer
    .from(signature)
    .toString("base64")
}