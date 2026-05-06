import {
  exportJWK,
  generateKeyPair
} from "jose"

export async function generateEd25519Keypair() {

  const {
    publicKey,
    privateKey
  } = await generateKeyPair(
    "EdDSA"
  )

  return {
    publicKey,
    privateKey
  }
}

function base64urlToBase64(
  input: string
): string {

  let output =
    input
      .replace(/-/g, "+")
      .replace(/_/g, "/")

  while (output.length % 4) {
    output += "="
  }

  return output
}

export async function exportRawPublicKey(
  key: CryptoKey
): Promise<string> {

  const jwk =
    await exportJWK(key)

  if (!jwk.x) {
    throw new Error(
      "missing jwk x"
    )
  }

  return base64urlToBase64(
    jwk.x
  )
}