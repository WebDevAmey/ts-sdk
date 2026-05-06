export function toBase64URL(
  input: Uint8Array
): string {

  return Buffer
    .from(input)
    .toString("base64url")
}

export function fromBase64URL(
  input: string
): Uint8Array {

  return new Uint8Array(
    Buffer.from(input, "base64url")
  )
}