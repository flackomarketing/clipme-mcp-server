# ClipMe MCP Server — Publish & Registry Submission Guide

- **Package Name:** `clipme-mcp-server` (optional org-scope variant below: `@clipme/mcp-server`)
- **MCP Registry Name:** `io.github.flackomarketing/clipme-mcp-server`
- **Live Remote Endpoint (Streamable HTTP):** `https://clipme-mcp-server.vercel.app/mcp`
- **Service Metadata / Health Endpoints:** `https://clipme-mcp-server.vercel.app/` · `https://clipme-mcp-server.vercel.app/health`
- **GitHub Repository:** `https://github.com/flackomarketing/clipme-mcp-server`
- **Official Whop Storefront:** `https://whop.com/clipme-ef57/`

---

## 1. 1-Command `npm publish`

Local `npm whoami` is unauthenticated (`ENEEDAUTH`). Once logged into npm (`npm login`), publish publicly in one command from `mcp-server/`:

```bash
npm publish --access public
```

(`prepack` automatically runs `npm run build` and packs `dist/`, `README.md`, `LICENSE`, and `server.json`.)

### Optional `@clipme/mcp-server` Org-Scope Variant (1-Line Change)

If publishing under the `@clipme` npm scope instead of unscoped `clipme-mcp-server`, change `"name"` in `package.json` (and `"identifier"` in `server.json` / `smithery.yaml`):

```json
"name": "@clipme/mcp-server"
```

Then run `npm publish --access public`.

---

## 2. Official MCP Registry (`registry.modelcontextprotocol.io`)

`server.json` is already configured with `$schema: https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json`, npm package `clipme-mcp-server`, and remote `streamable-http` endpoint `https://clipme-mcp-server.vercel.app/mcp`.

After running `npm publish --access public`:

```bash
brew install mcp-publisher   # or download from https://github.com/modelcontextprotocol/registry/releases
mcp-publisher login github   # authenticates as flackomarketing (matching io.github.flackomarketing/*)
mcp-publisher publish
```

Verify listing:
```bash
curl -fsS "https://registry.modelcontextprotocol.io/v0/servers?search=clipme-mcp-server"
```

---

## 3. Directory & Portal Submissions

### A. Open-Source GitHub PRs
- **`wong2/awesome-mcp-servers` (Prepared Fork Branch & 1-Click PR):**
  - Fork branch committed & pushed: `https://github.com/flackomarketing/awesome-mcp-servers-1/tree/add-clipme-mcp-server` (commit `f4f2361`, adds ClipMe alphabetically under `## Official Servers` between `ClickHouse` and `Cloudflare`).
  - Note: automated `gh pr create` returned `CreatePullRequest` permission restriction on the CLI OAuth token (`gho_...`). Open the PR in 1 click via browser while signed into `flackomarketing`:
    `https://github.com/wong2/awesome-mcp-servers/compare/main...flackomarketing:awesome-mcp-servers-1:add-clipme-mcp-server?expand=1`
- **`punkpeye/awesome-mcp-servers` / `punkpeye/awesome-remote-mcp-servers`:** Requires a live Glama listing/connector badge first (step C below). Once Glama generates the badge URL, add the badge to `README.md` and submit a PR with `https://clipme-mcp-server.vercel.app/mcp` and `https://github.com/flackomarketing/clipme-mcp-server`.
- *(Note: `appcypher/awesome-mcp-servers` is archived by its maintainer; `modelcontextprotocol/servers` only accepts issues, not external PRs.)*

### B. Smithery (`https://smithery.ai`) — GitHub OAuth Required
1. Sign in at `https://smithery.ai` with GitHub (`flackomarketing`).
2. Click **Deploy / Submit Server** and select `https://github.com/flackomarketing/clipme-mcp-server` (already includes `smithery.yaml`).
3. Alternatively, register the hosted Streamable HTTP endpoint `https://clipme-mcp-server.vercel.app/mcp`.

### C. Glama (`https://glama.ai/mcp/servers`) — GitHub OAuth Required
1. Sign in at `https://glama.ai` with GitHub (`flackomarketing`).
2. Submit repository `https://github.com/flackomarketing/clipme-mcp-server` (already includes `glama.json` with `"maintainers": ["flackomarketing"]`).
3. For remote connector listing at `https://glama.ai/mcp/connectors`, enter endpoint `https://clipme-mcp-server.vercel.app/mcp` and authentication `None` (public).

### D. PulseMCP (`https://www.pulsemcp.com/servers`) — Web Form
1. Open `https://www.pulsemcp.com/submit` (or `https://www.pulsemcp.com/servers`).
2. Submit:
   - **Name:** `ClipMe`
   - **Repository URL:** `https://github.com/flackomarketing/clipme-mcp-server`
   - **Remote MCP Endpoint:** `https://clipme-mcp-server.vercel.app/mcp`
   - **Package:** `clipme-mcp-server` (`npx -y clipme-mcp-server`)
   - **Description:** `Turn Kick, Twitch, and YouTube Live/VOD URLs into 1-click ClipMe launch cards, compare cost per stream hour vs OpusClip and Eklipse, and inspect verified proof & pricing.`

---

## 4. Created GitHub Artifacts
- Repository: `https://github.com/flackomarketing/clipme-mcp-server`
- Prepared Directory Fork Branch (`wong2/awesome-mcp-servers`): `https://github.com/flackomarketing/awesome-mcp-servers-1/tree/add-clipme-mcp-server`
- 1-Click PR URL (`wong2/awesome-mcp-servers`): `https://github.com/wong2/awesome-mcp-servers/compare/main...flackomarketing:awesome-mcp-servers-1:add-clipme-mcp-server?expand=1`
