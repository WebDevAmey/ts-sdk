import { HTTPClient }
    from "./client/http"

import {
    authenticate
} from "./auth/authenticate"

import {
    verifyJWT
} from "./jwt/verify"

import {
    createIdentity
} from "./did/create"
import {
    registerOperator
} from "./operator/register"

import {
    getVerificationInstructions,
    confirmOperatorVerification
} from "./operator/verify"

import {
    registerAgent
} from "./agent/register"

import {
    resolveAgent
} from "./agent/resolve"

import {
    updateAgentScopes
} from "./agent/scopes"
import {
    resolveOperator
} from "./operator/resolve"
import {
    URLSchema
} from "./validation/schemas"

import {
    assertValid
} from "./validation/assert"

export interface Auth4AgentOptions {
    server: string
}

export class Auth4Agent {

    public client: HTTPClient

    constructor(
        options: Auth4AgentOptions
    ) {
        assertValid(
            URLSchema,
            options.server
        )
        this.client =
            new HTTPClient({
                baseURL:
                    options.server
            })
    }

    identity = {
        create: createIdentity
    }

    authenticate = (
        input: Parameters<
            typeof authenticate
        >[1]
    ) =>
        authenticate(
            this.client,
            input
        )

    verify = (
        token: string
    ) =>
        verifyJWT(
            this.client,
            token
        )
    operator = {

        register: (
            input: Parameters<
                typeof registerOperator
            >[1]
        ) =>
            registerOperator(
                this.client,
                input
            ),
        resolve: (
            operatorId: string
        ) =>
            resolveOperator(
                this.client,
                operatorId
            ),
        verification: {

            instructions: (
                operatorId: string
            ) =>
                getVerificationInstructions(
                    this.client,
                    operatorId
                ),

            confirm: (
                operatorId: string
            ) =>
                confirmOperatorVerification(
                    this.client,
                    operatorId
                )
        }
    }
    agent = {

        register: (
            input: Parameters<
                typeof registerAgent
            >[1]
        ) =>
            registerAgent(
                this.client,
                input
            ),

        resolve: (
            did: string
        ) =>
            resolveAgent(
                this.client,
                did
            ),
        updateScopes: (
            input: Parameters<
                typeof updateAgentScopes
            >[1]
        ) =>
            updateAgentScopes(
                this.client,
                input
            ),
    }
}

export * from "./types/did"
export * from "./types/jwk"
export * from "./types/jwt"
export * from "./errors/base"
export * from "./errors/protocol"
export * from "./errors/verification"
export * from "./errors/authorization"
export * from "./errors/transport"