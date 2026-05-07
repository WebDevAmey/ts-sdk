import fs from "fs/promises"

import {
  Auth4Agent
} from "../src"

async function main() {

  const sdk =
    new Auth4Agent({
      server:
        "http://localhost:8080"
    })

  const domain =
    "example4.com"

  const operatorIdentity =
    await sdk.identity.create(
      domain
    )

  const operator =
    await sdk.operator.register({

      domain,

      identity:
        operatorIdentity
    })

  const fixture = {

    domain,

    operator,

    operatorIdentity
  }

  await fs.mkdir(
    "./fixtures",
    {
      recursive: true
    }
  )

  await fs.writeFile(
    "./fixtures/operator.json",
    JSON.stringify(
      fixture,
      null,
      2
    )
  )

  console.log(
    "\noperator created\n"
  )

  console.log(
    JSON.stringify(
      operator,
      null,
      2
    )
  )

  console.log(
    "\nverify domain before continuing\n"
  )
}

main()