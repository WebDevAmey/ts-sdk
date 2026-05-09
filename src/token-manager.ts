import { decodeJwt } from "jose";

export type AuthFn = () => Promise<{ token: string }>;

export interface TokenManagerOptions {
  refreshBuffer?: number;
  onRefreshError?: (err: unknown) => void;
}

export class TokenManager {
  private raw: string | null = null;
  private exp = 0;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private inflight: Promise<string> | null = null;
  private readonly buf: number;
  private readonly onErr: (e: unknown) => void;

  constructor(private readonly auth: AuthFn, opts: TokenManagerOptions = {}) {
    const b = opts.refreshBuffer ?? 30_000;
    if (b < 0) throw new RangeError("TokenManager: refreshBuffer must be >= 0");
    this.buf = b;
    this.onErr = opts.onRefreshError ?? ((e) => console.error("[TokenManager]", e));
  }

  async getToken(): Promise<string> {
    if (this.raw && Date.now() < this.exp - this.buf) return this.raw;
    this.inflight ??= this.refresh().finally(() => { this.inflight = null; });
    return this.inflight;
  }

  invalidate(): void {
    this.raw = null;
    this.exp = 0;
    this.clear();
  }

  destroy(): void { this.invalidate(); }

  private async refresh(): Promise<string> {
    const { token } = await this.auth();
    const claims = decodeJwt(token);
    if (typeof claims.exp !== "number") throw new Error("TokenManager: missing exp");
    this.raw = token;
    this.exp = claims.exp * 1_000;
    this.schedule();
    return token;
  }

  private schedule(): void {
    this.clear();
    const delay = this.exp - Date.now() - this.buf;
    if (delay <= 0) return;
    this.timer = setTimeout(() => { this.refresh().catch(this.onErr); }, delay);
    this.timer?.unref?.();
  }

  private clear(): void {
    if (this.timer) { clearTimeout(this.timer); this.timer = null; }
  }
}