import type { KeyLike } from "jose"

export interface DIDIdentity {
  did: string

  publicKey: KeyLike
  privateKey: KeyLike

  didDocument: Record<
    string,
    unknown
  >
}