import {
  createIdentity
} from "./src/did/create"

async function main() {

  const identity =
    await createIdentity(
      "example.com"
    )

  console.dir(identity, { depth: null })
}

main()