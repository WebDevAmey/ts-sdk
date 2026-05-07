import type {
  ZodSchema
} from "zod"

export function assertValid<T>(
  schema: ZodSchema<T>,
  input: unknown
): T {

  return schema.parse(
    input
  )
}