import {
  chat,
  chatParamsFromRequestBody,
  toServerSentEventsResponse,
} from "@tanstack/ai";
import { createFileRoute } from "@tanstack/react-router";
import { env } from "cloudflare:workers";
import { buildSiteContext } from "@/content/sections";
import { createDefaultTextAdapter, resolveAiConfig } from "@/lib/ai";

/**
 * Streaming chat endpoint for the floating assistant.
 * System prompt is derived from the same section modules the marketing page renders.
 */
export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const workerEnv = {
          OPENAI_API_KEY: env.OPENAI_API_KEY,
          OPENAI_BASE_URL: env.OPENAI_BASE_URL,
          OPENAI_MODEL: env.OPENAI_MODEL,
        };
        const { apiKey } = resolveAiConfig(workerEnv);
        if (!apiKey) {
          return Response.json(
            {
              error:
                "OPENAI_API_KEY not configured. Copy .dev.vars.example to .dev.vars (local) or run `wrangler secret put OPENAI_API_KEY` (deploy).",
            },
            { status: 500 },
          );
        }

        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON body" }, { status: 400 });
        }

        try {
          const params = await chatParamsFromRequestBody(body);
          const stream = chat({
            adapter: createDefaultTextAdapter(workerEnv),
            systemPrompts: [buildSiteContext()],
            messages: params.messages,
            threadId: params.threadId,
            runId: params.runId,
          });

          return toServerSentEventsResponse(stream);
        } catch (error) {
          return Response.json(
            {
              error:
                error instanceof Error ? error.message : "An error occurred",
            },
            { status: 500 },
          );
        }
      },
    },
  },
});
