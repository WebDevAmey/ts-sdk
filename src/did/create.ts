import { randomUUID }
from "crypto"

import {
  generateEd25519Keypair
} from "../crypto/ed25519"

import type {
  DIDDocument,
  DIDIdentity
} from "../types/did"

function toBase64(
  input: Uint8Array
): string {

  return Buffer
    .from(input)
    .toString("base64")
}

export async function createIdentity(
  domain: string
): Promise<DIDIdentity> {

  const {
    seed,
    publicKey
  } =
    await generateEd25519Keypair()

  const id =
    randomUUID()

  const did =
    `did:agent:${domain}:${id}`

  const didDocument:
    DIDDocument = {

    id: did,

    verificationMethod: [
      {
        id:
          `${did}#key-1`,

        type:
          "Ed25519VerificationKey2020",

        controller:
          did,

        publicKeyBase64:
          toBase64(publicKey)
      }
    ]
  }

  return {

    did,

    seed,

    publicKey,

    didDocument
  }
}