import {
  Auth4AgentError
} from "./base"

export class VerificationError
extends Auth4AgentError {

  constructor(
    message: string
  ) {

    super(
      message,
      "VERIFICATION_ERROR",
      401
    )
  }
}