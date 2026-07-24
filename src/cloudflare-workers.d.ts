/**
 * Ambient types for `import { env } from "cloudflare:workers"`.
 *
 * `worker-configuration.d.ts` (from `pnpm cf-typegen`) defines the base `Env`
 * from wrangler.jsonc / .dev.vars. Secrets that are not in config are merged
 * here so the assistant route typechecks without a local .dev.vars.
 *
 * Full workerd runtime types are optional — drop `--include-runtime=false`
 * from the cf-typegen script if you need them.
 */
declare module "cloudflare:workers" {
  type LandingKitSecrets = {
    OPENAI_API_KEY?: string;
    OPENAI_BASE_URL?: string;
    OPENAI_MODEL?: string;
  };

  // `Env` is the global interface emitted by wrangler types.
  export const env: Env & LandingKitSecrets;
}
