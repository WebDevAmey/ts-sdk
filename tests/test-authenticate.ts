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

  const raw =
    await fs.readFile(
      "./fixtures/operator.json",
      "utf8"
    )

  const fixture =
    JSON.parse(raw)

  const operator =
    fixture.operator

  const domain =
    fixture.domain

  const agentIdentity =
    await sdk.identity.create(
      domain
    )

  const agent =
    await sdk.agent.register({

      operatorId:
        operator.id,

      identity:
        agentIdentity
    })

  console.log(
    "\nagent registered\n"
  )

  console.log(agent)

  await sdk.agent.updateScopes({

    operatorId:
      operator.id,

    did:
      agentIdentity.did,

    allowedScopes: [
      "read:payments"
    ]
  })

  console.log(
    "\nscopes updated\n"
  )

  const token =
    await sdk.authenticate({

      did:
        agentIdentity.did,

      seed:
        agentIdentity.seed,

      scope:
        "read:payments",

      audience:
        "api.example.com"
    })

  console.log(
    "\ntoken issued\n"
  )

  console.log(token)

  const verified =
    await sdk.verify(
      token.token
    )

  console.log(
    "\ntoken verified\n"
  )

  console.log(
    JSON.stringify(
      verified,
      null,
      2
    )
  )
}

main()