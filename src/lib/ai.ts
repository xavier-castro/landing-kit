/**
 * TanStack AI adapter seam.
 *
 * Default: OpenAI-compatible Chat Completions via `@tanstack/ai-openai/compatible`.
 * Swap the factory body to point at another vendor without touching route handlers.
 *
 * Env (Workers secrets / .dev.vars):
 *   OPENAI_API_KEY   required
 *   OPENAI_BASE_URL  optional, default https://api.openai.com/v1
 *   OPENAI_MODEL     optional, default gpt-4o-mini
 */
import { openaiCompatible } from "@tanstack/ai-openai/compatible";

export type AiEnv = {
  OPENAI_API_KEY?: string;
  OPENAI_BASE_URL?: string;
  OPENAI_MODEL?: string;
};

export function resolveAiConfig(env: AiEnv = {}) {
  const apiKey =
    env.OPENAI_API_KEY ??
    (typeof process !== "undefined" ? process.env.OPENAI_API_KEY : undefined) ??
    "";
  const baseURL =
    env.OPENAI_BASE_URL ??
    (typeof process !== "undefined" ? process.env.OPENAI_BASE_URL : undefined) ??
    "https://api.openai.com/v1";
  const model =
    env.OPENAI_MODEL ??
    (typeof process !== "undefined" ? process.env.OPENAI_MODEL : undefined) ??
    "gpt-4o-mini";

  return { apiKey, baseURL, model };
}

/** Build the default text adapter. One-file swap point for other providers. */
export function createDefaultTextAdapter(env: AiEnv = {}) {
  const { apiKey, baseURL, model } = resolveAiConfig(env);

  const provider = openaiCompatible({
    name: "default",
    baseURL,
    apiKey,
    models: [model],
  });

  return provider(model);
}
