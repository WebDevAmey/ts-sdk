export interface HTTPClientOptions {
  baseURL: string
}

export class HTTPClient {

  constructor(
    private options: HTTPClientOptions
  ) {}

  async get<T>(
    path: string
  ): Promise<T> {

    const res = await fetch(
      this.options.baseURL + path
    )

    if (!res.ok) {
      throw new Error(
        `GET ${path} failed`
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

      throw new Error(text)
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

      throw new Error(text)
    }

    return res.json()
  }

  
}