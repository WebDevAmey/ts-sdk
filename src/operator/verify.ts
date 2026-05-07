import { HTTPClient }
from "../client/http"

export async function getVerificationInstructions(
  client: HTTPClient,
  operatorId: string
) {

  return client.get(
    `/v1/operators/verify/${operatorId}`
  )
}

export async function confirmOperatorVerification(
  client: HTTPClient,
  operatorId: string
) {

  return client.post(
    `/v1/operators/verify/${operatorId}`,
    {}
  )
}