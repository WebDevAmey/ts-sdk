import {
  Auth4Agent
} from "./src"

async function main() {

  const sdk =
    new Auth4Agent({
      server:
        "http://localhost:8080"
    })

//   const operatorIdentity =
//     await sdk.identity.create(
//       "example3.com"
//     )

//   const operator =
//     await sdk.operator.register({
//       domain:
//         "example3.com",

//       publicKey:
//         operatorIdentity.publicKey
//     })

//   console.log(operator)

  const agentIdentity =
    await sdk.identity.create(
      "example3.com"
    )

  const agent =
    await sdk.agent.register({
      operatorId:
        "72ad0427-38b3-4b63-b258-8208a47334e2",

      identity:
        agentIdentity
    })

  console.log(agent)
}

main()