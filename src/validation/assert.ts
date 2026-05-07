import {
  ZodError,
  type ZodSchema
} from "zod"

import {
  ProtocolError
} from "../errors/protocol"

export function assertValid<T>(
  schema: ZodSchema<T>,
  input: unknown
): T {

  try {

    return schema.parse(
      input
    )

  } catch (err) {

    if (err instanceof ZodError) {

      throw new ProtocolError(
        err.issues
          .map(
            i => i.message
          )
          .join(", ")
      )
    }

    throw err
  }
}