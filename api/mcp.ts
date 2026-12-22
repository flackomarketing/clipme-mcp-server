import type { IncomingMessage, ServerResponse } from "node:http";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { SERVICE_METADATA, createClipMeMcpServer } from "../dist/server.js";

type VercelRequest = IncomingMessage & {
  body?: unknown;
  query?: Record<string, string | string[]>;
};

function setCorsHeaders(res: ServerResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version",
  );
  res.setHeader("Access-Control-Expose-Headers", "Mcp-Session-Id");
}

function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body, null, 2));
}

export default async function handler(req: VercelRequest, res: ServerResponse) {
  setCorsHeaders(res);

  const method = (req.method ?? "GET").toUpperCase();
  if (method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  const urlObj = new URL(req.url ?? "/", `https://${req.headers.host ?? "localhost"}`);
  const pathname = urlObj.pathname;

  if (method === "GET") {
    if (pathname === "/mcp" || pathname === "/api/mcp") {
      const accept = String(req.headers.accept ?? "").toLowerCase();
      if (accept.includes("text/event-stream")) {
        res.setHeader("Allow", "POST");
        sendJson(res, 405, {
          jsonrpc: "2.0",
          error: {
            code: -32000,
            message: "Method Not Allowed. Stateless server accepts POST /mcp.",
          },
          id: null,
        });
        return;
      }
    }

    sendJson(res, 200, SERVICE_METADATA);
    return;
  }

  if (method === "POST" || method === "DELETE") {
    try {
      const server = createClipMeMcpServer();
      const transport = new StreamableHTTPServerTransport({
        sessionIdGenerator: undefined,
        enableJsonResponse: true,
      });

      res.on("close", () => {
        void transport.close().catch(() => {});
        void server.close().catch(() => {});
      });

      await server.connect(transport);
      await transport.handleRequest(req, res, req.body);
    } catch (err) {
      console.error("clipme-mcp-server vercel handler error:", err);
      if (!res.headersSent) {
        sendJson(res, 500, {
          jsonrpc: "2.0",
          error: { code: -32603, message: "Internal server error" },
          id: null,
        });
      }
    }
    return;
  }

  res.setHeader("Allow", "GET, POST, DELETE, OPTIONS");
  sendJson(res, 405, {
    ok: false,
    error: "method_not_allowed",
    message: `Unsupported method ${method}.`,
  });
}
