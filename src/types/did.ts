export interface DIDDocument {

  id: string

  verificationMethod: {
    id: string

    type: string

    controller: string

    publicKeyBase64: string

  }[]
}

export interface DIDIdentity {

  did: string

  seed: Uint8Array

  publicKey: Uint8Array

  didDocument: DIDDocument
}