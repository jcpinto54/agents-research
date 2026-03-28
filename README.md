# Agent Stack Explorer

Interactive static website for comparing agent-stack ownership by layer:

- Planning
- Memory
- Tool use
- Observability
- Evals
- Security
- Deployment
- Human-in-the-loop controls

It also includes copy-paste starter architectures for:

- Research agent
- Coding agent
- Ops agent

## Run locally

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Deploy

This project is static and can be deployed to Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

### Vercel CLI

```bash
npx vercel --prod
```
