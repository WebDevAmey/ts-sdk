import {
  Auth4AgentError
} from "./base"

export class AuthorizationError
extends Auth4AgentError {

  constructor(
    message: string
  ) {

    super(
      message,
      "AUTHORIZATION_ERROR",
      403
    )
  }
}