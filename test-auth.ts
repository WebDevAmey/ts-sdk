import {
  Auth4Agent
} from "./src"

async function main() {

  const sdk =
    new Auth4Agent({
      server:
        "http://localhost:8080"
    })

  const identity =
    await sdk.identity.create(
      "example.com"
    )

  console.log(identity.did)
}

main()