export class Auth4AgentError
extends Error {

  code: string

  status?: number

  constructor(
    message: string,
    code = "AUTH4AGENT_ERROR",
    status?: number
  ) {

    super(message)

    this.name =
      this.constructor.name

    this.code =
      code

    this.status =
      status
  }
}