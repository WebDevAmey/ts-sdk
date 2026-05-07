import {
  Auth4AgentError
} from "./base"

export class ProtocolError
extends Auth4AgentError {

  constructor(
    message: string
  ) {

    super(
      message,
      "PROTOCOL_ERROR"
    )
  }
}