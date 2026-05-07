import * as ed
from "@noble/ed25519"
import { sha512 } from "@noble/hashes/sha2.js"

// import { sha512 }
// from "@noble/hashes/sha512"

ed.hashes.sha512 = sha512

export interface GeneratedKeypair {

  seed: Uint8Array

  publicKey: Uint8Array
}

export async function generateEd25519Keypair():
Promise<GeneratedKeypair> {

  const seed =
    ed.utils.randomSecretKey()

  const publicKey =
    await ed.getPublicKey(
      seed
    )

  return {
    seed,
    publicKey
  }
}

export async function signBytes(
  message: Uint8Array,
  seed: Uint8Array
): Promise<Uint8Array> {

  return ed.sign(
    message,
    seed
  )
}

export async function verifyBytes(
  signature: Uint8Array,
  message: Uint8Array,
  publicKey: Uint8Array
): Promise<boolean> {

  return ed.verify(
    signature,
    message,
    publicKey
  )
}