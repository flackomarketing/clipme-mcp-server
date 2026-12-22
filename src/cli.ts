#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createClipMeMcpServer } from "./server.js";

async function main() {
  const server = createClipMeMcpServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("clipme-mcp-server stdio error:", err);
  process.exit(1);
});
