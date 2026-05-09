const RE_EXACT = /^[a-z][a-z0-9_-]*:[a-z][a-z0-9_-]*$/;
const RE_ACT_W = /^[a-z][a-z0-9_-]*:\*$/;
const RE_NS_W  = /^\*:[a-z][a-z0-9_-]*$/;
const RE_ALL_W = /^\*:\*$/;

export interface ParsedScope { namespace: string; action: string }

export class ScopeError extends Error {
  override readonly name = "ScopeError";
}

export const isValidScope = (s: string): boolean =>
  RE_EXACT.test(s) || RE_ACT_W.test(s) || RE_NS_W.test(s) || RE_ALL_W.test(s);

export function parseScope(s: string): ParsedScope {
  if (!isValidScope(s)) throw new ScopeError(`Invalid scope: "${s}"`);
  const i = s.indexOf(":");
  return { namespace: s.slice(0, i), action: s.slice(i + 1) };
}

export function scopeCovers(granted: string, required: string): boolean {
  if (!isValidScope(granted) || !isValidScope(required)) return false;
  if (granted === "*:*" || granted === required) return true;
  const g = parseScope(granted);
  const r = parseScope(required);
  if (g.action === "*") return g.namespace === r.namespace;
  if (g.namespace === "*") return g.action === r.action;
  return false;
}

export function isScopeSatisfied(required: string, granted: readonly string[]): boolean {
  if (!isValidScope(required)) throw new ScopeError(`Invalid scope: "${required}"`);
  return granted.some((g) => scopeCovers(g, required));
}

export function validateScopes(scopes: readonly string[]): { valid: string[]; invalid: string[] } {
  const out = { valid: [] as string[], invalid: [] as string[] };
  for (const s of scopes) (isValidScope(s) ? out.valid : out.invalid).push(s);
  return out;
}