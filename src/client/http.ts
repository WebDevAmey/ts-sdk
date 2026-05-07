import {
  TransportError
} from "../errors/transport"

import {
  AuthorizationError
} from "../errors/authorization"

import {
  VerificationError
} from "../errors/verification"

export interface HTTPClientOptions {
  baseURL: string
}

export class HTTPClient {

  constructor(
    private options: HTTPClientOptions
  ) { }

  async get<T>(
    path: string
  ): Promise<T> {

    const res = await fetch(
      this.options.baseURL + path
    )

    if (!res.ok) {
      const text = await res.text()

      if (res.status === 401) {

        throw new VerificationError(
          text
        )
      }

      if (res.status === 403) {

        throw new AuthorizationError(
          text
        )
      }

      throw new TransportError(
        text,
        res.status
      )
    }

    return res.json()
  }

  async post<T>(
    path: string,
    body: unknown
  ): Promise<T> {

    const res = await fetch(
      this.options.baseURL + path,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json"
        },

        body: JSON.stringify(body)
      }
    )

    if (!res.ok) {

      const text = await res.text()

      if (res.status === 401) {

        throw new VerificationError(
          text
        )
      }

      if (res.status === 403) {

        throw new AuthorizationError(
          text
        )
      }

      throw new TransportError(
        text,
        res.status
      )
    }

    return res.json()
  }

  async patch<T>(
    path: string,
    body: unknown
  ): Promise<T> {

    const res = await fetch(
      this.options.baseURL + path,
      {
        method: "PATCH",

        headers: {
          "Content-Type":
            "application/json"
        },

        body: JSON.stringify(body)
      }
    )

    if (!res.ok) {

      const text = await res.text()

      if (res.status === 401) {

        throw new VerificationError(
          text
        )
      }

      if (res.status === 403) {

        throw new AuthorizationError(
          text
        )
      }

      throw new TransportError(
        text,
        res.status
      )
    }

    return res.json()
  }


}