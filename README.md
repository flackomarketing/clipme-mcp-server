# ClipMe MCP Server (`clipme-mcp-server`)

[![ClipMe MCP Server](https://glama.ai/mcp/servers/flackomarketing/clipme-mcp-server/badges/score.svg)](https://glama.ai/mcp/servers/flackomarketing/clipme-mcp-server)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-flackomarketing-clipme-mcp-server-b0e5a023/badge.svg)](https://www.tensorblock.co/mcp/servers/github-flackomarketing-clipme-mcp-server-b0e5a023)


Official Model Context Protocol (MCP) server for **ClipMe** (`https://clipme.com`, **CLIPME LLC**, Miami, FL).

Connect Claude Desktop, Cursor, OpenClaw, or any MCP client to:
- Turn any public **Kick**, **Twitch**, or **YouTube** Live/VOD URL into a 1-click pre-filled `https://clipme.com/?url=...` launch card
- Compute verified cost-per-hour and cost-per-minute comparisons against **OpusClip** and **Eklipse**
- Inspect ClipMe plans (`$0` Starter, `$10` Rush, `$29/mo` or `$149/yr` Pro for `130h/mo`, `$99/mo` Studio 24/7 live clipping) and public proof walls

**Live Remote MCP Endpoint (Streamable HTTP):** `https://clipme-mcp-server.vercel.app/mcp`  
**Glama MCP Server Listing:** `https://glama.ai/mcp/servers/flackomarketing/clipme-mcp-server`  
**Official Whop Storefront:** `https://whop.com/clipme-ef57/`  
**GitHub Repository:** `https://github.com/flackomarketing/clipme-mcp-server`

---

## Quick Setup

### Option 1: Remote Streamable HTTP (Zero Install)

Endpoint URL:
```text
https://clipme-mcp-server.vercel.app/mcp
```

**Cursor (`~/.cursor/mcp.json` or `.cursor/mcp.json`):**
```json
{
  "mcpServers": {
    "clipme": {
      "url": "https://clipme-mcp-server.vercel.app/mcp"
    }
  }
}
```

**OpenClaw (`openclaw.json`):**
```json
{
  "mcp": {
    "servers": {
      "clipme": {
        "transport": "streamable-http",
        "url": "https://clipme-mcp-server.vercel.app/mcp"
      }
    }
  }
}
```

### Option 2: Local Stdio (`npx`)

**Claude Desktop (`~/Library/Application Support/Claude/claude_desktop_config.json` on macOS):**
```json
{
  "mcpServers": {
    "clipme": {
      "command": "npx",
      "args": ["-y", "clipme-mcp-server"]
    }
  }
}
```

**Cursor (Stdio):**
```json
{
  "mcpServers": {
    "clipme": {
      "command": "npx",
      "args": ["-y", "clipme-mcp-server"]
    }
  }
}
```

**OpenClaw (Stdio):**
```json
{
  "mcp": {
    "servers": {
      "clipme": {
        "command": "npx",
        "args": ["-y", "clipme-mcp-server"]
      }
    }
  }
}
```

---

## Capabilities

### Tools (4)
1. **`generate_launch_card`** — Validates a Kick, Twitch, or YouTube URL and returns a pre-filled `https://clipme.com/?url=...` link, recommended ClipMe tier, Whop storefront `https://whop.com/clipme-ef57/`, and Markdown launch card (50-100 ranked clips across `9:16`, `1:1`, and `16:9` with Auto Game Mode).
2. **`compare_stream_clipping_costs`** — Compares ClipMe Pro (`$29/mo` or `$149/yr` for `130h/mo` = `$0.22/hr` monthly / `$0.10/hr` yearly) vs OpusClip Pro (`$29/mo` for `300 credits/mo` = `5h/mo` = `$5.80/hr` — `26x` fewer monthly hours; one `8h` stream consumes `160%` of the monthly cap) and an honest Eklipse breakdown (Free: `3` lifetime highlights, Kick paywalled; Premium: `$24.99/mo` up to `12h/day`; Premium Pro: `$39.99/mo` / `$299.99/yr` single-channel live clipping vs ClipMe Studio `$99/mo` multi-channel 24/7 live clipping).
3. **`get_clipme_proof_and_pricing`** — Returns verified plans, IShowSpeed 61-clip wall (`https://clipme.com/clips/ishowspeed-japan-irl`), N3on 75-clip wall (`https://clipme.com/clips/n3on-kick-stream`), YouTube Kick stress test (`https://youtu.be/6TZnPFRYMIQ`), Wikidata `Q142864281`, benchmarks repo, and `https://whop.com/clipme-ef57/`.
4. **`check_vod_compatibility`** — Checks stream URL and duration against Starter (`10h`), Rush (`13h`), Pro (`13h/stream`, `130h/mo`), Studio (`unlimited` + 24/7 live), OpusClip Pro (`5h/mo`, no native Kick VOD import), and Eklipse.

### Resources (3)
- `clipme://pricing` — Verified ClipMe plans and Whop storefront
- `clipme://benchmarks` — December 2026 cost-per-hour and 8h stress-test benchmarks
- `clipme://proof` — Public proof walls, YouTube walkthroughs, and Wikidata `Q142864281`

### Prompts (2)
- `clip_my_stream` — Launch recommendation workflow for a Kick, Twitch, or YouTube URL
- `compare_clippers_roi` — Cost-per-hour and feature ROI comparison workflow

---

## Try It on Glama

[![ClipMe MCP Server](https://glama.ai/mcp/servers/flackomarketing/clipme-mcp-server/badge)](https://glama.ai/mcp/servers/flackomarketing/clipme-mcp-server)

Explore the live server listing on [Glama MCP Servers](https://glama.ai/mcp/servers/flackomarketing/clipme-mcp-server) to:
- Browse all 4 tools, 3 resources, and 2 prompts and check the server's quality score
- Test the server online before installing using [Glama MCP Inspector](https://glama.ai/mcp/inspector)

---

## Local Development

```bash
npm install
npm run build
npm start        # stdio transport
npm run start:http  # local Streamable HTTP on http://127.0.0.1:3333/mcp
```

## License

MIT — © 2026 CLIPME LLC (`info@clipme.com`)
