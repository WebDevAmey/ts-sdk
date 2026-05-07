import { z }
from "zod"

import {
  DID_REGEX,
  SCOPE_REGEX
} from "../constants"

export const DIDSchema =
  z.string()
    .regex(
      DID_REGEX,
      "invalid DID format"
    )

export const ScopeSchema =
  z.string()
    .regex(
      SCOPE_REGEX,
      "invalid scope format"
    )

export const ScopeArraySchema =
  z.array(
    ScopeSchema
  )
  .min(
    1,
    "at least one scope required"
  )

export const AudienceSchema =
  z.string()
    .min(
      1,
      "audience required"
    )

export const URLSchema =
  z.string()
    .url(
      "invalid server url"
    )

export const JWTSchema =
  z.string()
    .regex(
      /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/,
      "invalid jwt"
    )

export const TTLSchema =
  z.string()
    .regex(
      /^[0-9]+(s|m|h)$/,
      "invalid ttl"
    )