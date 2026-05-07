import {
  Auth4AgentError
} from "./base"

export class TransportError
extends Auth4AgentError {

  constructor(
    message: string,
    status?: number
  ) {

    super(
      message,
      "TRANSPORT_ERROR",
      status
    )
  }
}