import http from "node:http";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { SERVICE_METADATA, createClipMeMcpServer } from "./server.js";

function setCorsHeaders(res: http.ServerResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version",
  );
  res.setHeader("Access-Control-Expose-Headers", "Mcp-Session-Id");
}

function sendJson(res: http.ServerResponse, status: number, body: unknown) {
  const payload = JSON.stringify(body, null, 2);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(payload);
}

export async function handleMcpHttpRequest(
  req: http.IncomingMessage,
  res: http.ServerResponse,
  parsedBody?: unknown,
) {
  setCorsHeaders(res);

  const method = (req.method ?? "GET").toUpperCase();
  if (method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  const urlObj = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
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
    await transport.handleRequest(req, res, parsedBody);
    return;
  }

  res.setHeader("Allow", "GET, POST, DELETE, OPTIONS");
  sendJson(res, 405, {
    ok: false,
    error: "method_not_allowed",
    message: `Unsupported method ${method}.`,
  });
}

const isEntrypoint =
  typeof process !== "undefined" &&
  process.argv[1] &&
  import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/"));

if (isEntrypoint) {
  const port = Number(process.env.PORT ?? 3333);
  const host = process.env.HOST ?? "127.0.0.1";
  const httpServer = http.createServer((req, res) => {
    handleMcpHttpRequest(req, res).catch((err) => {
      console.error("clipme-mcp-server http error:", err);
      if (!res.headersSent) {
        sendJson(res, 500, {
          jsonrpc: "2.0",
          error: { code: -32603, message: "Internal server error" },
          id: null,
        });
      }
    });
  });

  httpServer.listen(port, host, () => {
    console.error(`clipme-mcp-server Streamable HTTP listening at http://${host}:${port}/mcp`);
  });
}
