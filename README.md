# Ground Truth

Ground Truth, a first principles coach, by Kyle Cemate.

Ground Truth is a short course that teaches first principles thinking. It has 12 lessons that walk you through how to break a problem down to what you know is true and build a new answer from there. Each lesson has a practice question, and lesson 12 is an AI coach that walks you through solving a real problem step by step and ends with a one-page summary.

## Stack

- Cloudflare Pages for the static site (`public/`)
- Cloudflare Pages Functions for the API (`functions/api/coach.js` and `functions/api/practice.js`)
- Cloudflare Workers AI, model `@cf/meta/llama-3.3-70b-instruct-fp8-fast`, through the `AI` binding
- Cloudflare KV (binding `USAGE`) for a daily cap on AI usage, plus a short-term limit per visitor

The lessons are static files and do not use AI. Only the practice questions and the coach call the model.

## Layout

- `public/`: pages, lessons, styles, icons, manifest and service worker
- `public/_headers`: security and caching headers
- `functions/api/`: the coach and practice endpoints
- `wrangler.toml`: Pages project settings and bindings
- `tests/`: local stub tests, live checks and sample coach sessions

## Run locally

```
npm install
npx wrangler pages dev public
```

The AI coach needs the Workers AI binding and a KV namespace. To use a real KV namespace, put its ID in place of `YOUR_KV_NAMESPACE_ID` in `wrangler.toml`.

## Deploy

```
npx wrangler pages deploy public --project-name ground-truth-coach
```

## License

MIT. See [LICENSE](LICENSE).
