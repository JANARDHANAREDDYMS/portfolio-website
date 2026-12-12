# Portfolio agent infrastructure

The portfolio UI is unchanged. No model is connected and no conversations are collected.

## Local commands (from repository root)

```sh
npm run agent:check
npm run agent:db:local
npm run agent:dev
```

Health endpoint: http://localhost:8787/api/health

POST /api/chat is a placeholder. It rejects unknown locations and locations outside NA/EU, then returns 503 for allowed locations until the model is configured. Local requests have no geo metadata and are rejected. No local geo bypass is enabled in production configuration.

## Account setup

1. Run `npx wrangler login` and complete authorization in your browser.
2. Run `npx wrangler d1 create portfolio-agent`.
3. Replace the zero UUID in `agent/wrangler.jsonc` with the returned database ID.
4. Apply the remote schema: `npx wrangler d1 migrations apply portfolio-agent --remote --config agent/wrangler.jsonc`.
5. Deploy: `npm run agent:deploy`.

The cloud database has been created and its ID is configured. The initial migration has been applied remotely. The placeholder Worker is deployed at https://janardhana-portfolio-agent.2002msjanardhan.workers.dev. Use `/api/health` to check it; the root path returns 404 because this is an API backend.

## Before enabling real chat

Choose the model, approved sources, behavior, and trace policy. Add enforced server-side quotas and abuse protection before enabling model requests. The usage table is only a schema; quotas are not yet implemented. Configure the actual portfolio origin when adding cross-origin access; CORS alone is not abuse protection.

There is no admin API or dashboard yet. Protect any future dashboard and API with Cloudflare Access and verify Access tokens in the backend. Conversation storage must redact sensitive input, use a disclosure, and implement scheduled expiry deletion; the expiry column alone does not delete records. Do not put raw IP addresses or secrets in conversation records. Observability is disabled in the starter configuration.

Secrets belong in Wrangler secrets or an ignored `.dev.vars` file, never in browser code or Git. No AI binding or provider credentials are needed yet.
