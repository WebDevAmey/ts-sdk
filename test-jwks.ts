import {
  HTTPClient
} from "./src/client/http"

async function testHTTP() {

  const client =
    new HTTPClient({
      baseURL:
        "http://localhost:8080"
    })

  const jwks =
    await client.get(
      "/.well-known/jwks.json"
    )

  console.dir(jwks, { depth: null })
}

testHTTP()