import type {
  DIDIdentity
} from "../types/did"

import { HTTPClient }
  from "../client/http"

export interface RegisterOperatorInput {

  domain: string

  identity: DIDIdentity
}

export interface RegisterOperatorResponse {

  id: string

  domain: string

  status: string
}

function toBase64(
  input: Uint8Array
): string {

  return Buffer
    .from(input)
    .toString("base64")
}

export async function registerOperator(
  client: HTTPClient,
  input: RegisterOperatorInput
): Promise<RegisterOperatorResponse> {
  if (
    input.domain.trim() === ""
  ) {

    throw new Error(
      "domain required"
    )
  }
  return client.post(
    "/v1/operators",
    {
      domain:
        input.domain,

      root_public_key:
        toBase64(
          input.identity
            .publicKey
        )
    }
  )
}