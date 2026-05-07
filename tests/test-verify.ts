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

    const operatorId =
        fixture.operator.id

    const result =
        await sdk.operator
            .verification
            .confirm(
                operatorId
            ) as {
                verified: boolean
                message: string
                verified_at: string
            }

    console.log(
        JSON.stringify(
            result,
            null,
            2
        )
    )

    if (
        result.verified === false
    ) {

        throw new Error(
            "operator not verified"
        )
    }

    console.log(
        "\noperator verified\n"
    )
}

main()