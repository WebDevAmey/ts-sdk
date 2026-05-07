import {
    Auth4Agent
} from "./src"

async function main() {

    const sdk =
        new Auth4Agent({
            server:
                "http://localhost:8080"
        })

    // const operatorIdentity =
    //     await sdk.identity.create(
    //         "example4.com"
    //     )

    // const operator =
    //     await sdk.operator.register({
    //         domain:
    //             "example4.com",

    //         identity:
    //             operatorIdentity
    //     })

    // console.log(
    //     "operator:",
    //     operator.id
    // )

    const agentIdentity =
        await sdk.identity.create(
            "example4.com"
        )

    const agent =
        await sdk.agent.register({
            operatorId:
                "6afde163-731e-47af-a747-b736003e7f2b",

            identity:
                agentIdentity
        })

    console.log(
        "agent:",
        agent
    )
    await sdk.agent.updateScopes({

        operatorId:
            "6afde163-731e-47af-a747-b736003e7f2b",

        did:
            agentIdentity.did,

        allowedScopes: [
            "read:payments"
        ]
    })

    console.log(
        "scopes updated"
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

    console.log(token)
}

main()