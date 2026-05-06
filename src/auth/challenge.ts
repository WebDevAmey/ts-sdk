import { HTTPClient }
from "../client/http"

export interface ChallengeResponse {
  challenge: string
  nonce: string
  expires_at: string
}

export async function getChallenge(
  client: HTTPClient,
  did: string
): Promise<ChallengeResponse> {

  return client.post(
    "/v1/challenge",
    {
      did
    }
  )
}