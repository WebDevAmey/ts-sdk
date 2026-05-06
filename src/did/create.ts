import { randomUUID } from "crypto"

import {
  generateEd25519Keypair
} from "../crypto/ed25519"

import type {
  DIDIdentity
} from "../types/did"

export async function createIdentity(
  domain: string
): Promise<DIDIdentity> {

  const {
    publicKey,
    privateKey
  } = await generateEd25519Keypair()

  const did =
    `did:agent:${domain}:${randomUUID()}`

  return {
    did,

    publicKey,
    privateKey,

    didDocument: {
      id: did,

      verificationMethod: [
        {
          id: `${did}#key-1`,
          type: "Ed25519VerificationKey2020",
          controller: did
        }
      ]
    }
  }
}