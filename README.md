# landing-kit

General-purpose marketing landing Template for client work.

- **Framework:** [TanStack Start](https://tanstack.com/start/latest)
- **Deploy:** Cloudflare Workers (`@cloudflare/vite-plugin` + wrangler)
- **Chrome UI:** [shadcn/ui](https://ui.shadcn.com) (`src/components/ui`, nav/footer/assistant)
- **Marketing UI:** [Canvas UI](https://canvasui.dev) (`src/components/canvasui`, hero effect)
- **AI:** [TanStack AI](https://tanstack.com/ai/latest) floating assistant, grounded in `src/content/sections.ts`
- **Tokens:** one shared theme in `src/styles/globals.css`

Scaffolded via [`qorrol`](https://github.com/xavier-castro/qorrol-cli):

```sh
qorrol create my-site --template landing-kit
```

## Quick start

```sh
pnpm install
cp .dev.vars.example .dev.vars   # add OPENAI_API_KEY for the assistant
pnpm dev
```

```sh
pnpm build
pnpm deploy
```

```sh
pnpm cf-typegen
```

## Layout

```
src/
├── content/sections.ts     # single source of truth (page + assistant context)
├── components/
│   ├── ui/                 # shadcn chrome primitives
│   ├── chrome/             # nav + footer
│   ├── sections/           # marketing sections (Canvas where it counts)
│   ├── canvasui/           # Canvas UI components
│   └── assistant/          # floating AI widget
├── lib/ai.ts               # OpenAI-compatible adapter seam
└── routes/
    ├── index.tsx           # home
    ├── pricing.tsx         # example second route
    └── api/chat.ts         # assistant SSE endpoint
```

### Add a route

Create `src/routes/about.tsx`:

```tsx
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: () => <div className="p-8">About</div>,
});
```

Link it from `src/content/sections.ts` → `nav.links`.

### Rebrand

Edit CSS variables in `src/styles/globals.css` and copy in `src/content/sections.ts`. Both the page and the assistant pick up the same content.

### AI provider

Default is OpenAI-compatible via `@tanstack/ai-openai/compatible`. Swap the factory in `src/lib/ai.ts`. Env:

| Var | Required | Default |
|---|---|---|
| `OPENAI_API_KEY` | yes (for chat) | — |
| `OPENAI_BASE_URL` | no | `https://api.openai.com/v1` |
| `OPENAI_MODEL` | no | `gpt-4o-mini` |

## Out of scope (v1)

Auth, billing, CMS, blog/MDX, email provider, DB, i18n, contact form backend. CTAs are `mailto:` / external links.

## DX

- `pnpm dev` / `build` / `preview` / `deploy` / `cf-typegen`
- TanStack Router Devtools in development
- Tailwind 4 + shadcn tokens + Canvas Liquid hero
