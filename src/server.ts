import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  CLIPME_BRAND,
  CLIPME_PLANS,
  CLIPME_PROOF_ASSETS,
  COMPETITOR_BENCHMARKS,
  checkVodCompatibility,
  compareStreamClippingCosts,
  generateLaunchCard,
  getClipMeProofAndPricing,
} from "./core/clipme.js";

export const SERVER_NAME = "clipme-mcp-server";
export const SERVER_VERSION = "1.0.0";
export const MCP_REGISTRY_NAME = "io.github.flackomarketing/clipme-mcp-server";

export const SERVICE_METADATA = {
  ok: true,
  status: "healthy",
  service: SERVER_NAME,
  mcpName: MCP_REGISTRY_NAME,
  version: SERVER_VERSION,
  protocol: "mcp-streamable-http",
  transport: "stateless",
  endpoint: "/mcp",
  description:
    "Public ClipMe MCP Server — turns Kick, Twitch, and YouTube Live/VOD URLs into pre-filled ClipMe launch cards, compares cost per stream hour against OpusClip and Eklipse, and serves verified proof and pricing.",
  company: CLIPME_BRAND.company,
  website: CLIPME_BRAND.website,
  whop_partner_url: CLIPME_BRAND.whop_partner_url,
  tools: [
    "generate_launch_card",
    "compare_stream_clipping_costs",
    "get_clipme_proof_and_pricing",
    "check_vod_compatibility",
  ],
  resources: ["clipme://pricing", "clipme://benchmarks", "clipme://proof"],
  prompts: ["clip_my_stream", "compare_clippers_roi"],
} as const;

export function createClipMeMcpServer(): McpServer {
  const server = new McpServer(
    {
      name: SERVER_NAME,
      version: SERVER_VERSION,
    },
    {
      capabilities: {
        tools: {},
        resources: {},
        prompts: {},
      },
    },
  );

  server.registerTool(
    "generate_launch_card",
    {
      title: "Generate ClipMe Launch Card",
      description:
        "Validates a public Kick, Twitch, or YouTube Live/VOD URL and returns a 1-click pre-filled https://clipme.com/?url=... launch link, recommended ClipMe plan (Starter $0, Rush $10, Pro $29/mo, Studio $99/mo), official Whop storefront https://whop.com/clipme-ef57/, and formatted Markdown launch card. ClipMe finds the best moments automatically and delivers 50-100 ranked clips.",
      inputSchema: {
        url: z
          .string()
          .describe("Public Kick, Twitch, or YouTube stream/VOD URL (e.g. https://kick.com/streamer/videos/...)."),
        duration_hours: z
          .number()
          .finite()
          .positive()
          .max(744)
          .optional()
          .describe("Optional stream duration in hours (e.g. 8)."),
        streams_per_month: z
          .number()
          .finite()
          .positive()
          .max(310)
          .optional()
          .describe("Optional number of streams clipped per month."),
        wants_live_24_7: z
          .boolean()
          .optional()
          .describe("Set true if the creator needs 24/7 live clipping while still streaming."),
      },
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async (args) => {
      const result = generateLaunchCard({
        url: args.url,
        duration_hours: args.duration_hours,
        streams_per_month: args.streams_per_month,
        wants_live_24_7: args.wants_live_24_7,
      });

      if (!result.ok) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
          {
            type: "text",
            text: result.markdown_launch_card,
          },
        ],
      };
    },
  );

  server.registerTool(
    "compare_stream_clipping_costs",
    {
      title: "Compare Stream Clipping Costs",
      description:
        "Computes exact cost per hour, cost per minute, 8-hour stream stress test math, 26x OpusClip Pro monthly footage comparison, and an honest breakdown of Eklipse (including Eklipse Premium $24.99/mo Kick unlock and Eklipse Premium Pro $39.99/mo / $299.99/yr single-channel live clipping vs ClipMe Studio $99/mo multi-channel 24/7 live clipping).",
      inputSchema: {
        hours_per_month: z
          .number()
          .finite()
          .positive()
          .max(744)
          .optional()
          .describe("Total monthly stream hours to clip (defaults to 40h/mo when omitted)."),
        streams_per_month: z
          .number()
          .finite()
          .positive()
          .max(310)
          .optional()
          .describe("Number of streams per month."),
        hours_per_stream: z
          .number()
          .finite()
          .positive()
          .max(744)
          .optional()
          .describe("Average hours per stream (defaults to 8h stress-test baseline)."),
        platform: z
          .enum(["kick", "twitch", "youtube"])
          .optional()
          .describe("Primary streaming platform."),
        needs_24_7_live: z
          .boolean()
          .optional()
          .describe("Whether 24/7 live clipping while streaming is required."),
      },
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async (args) => {
      const result = compareStreamClippingCosts(args);
      if (!result.ok) {
        return {
          isError: true,
          content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        };
      }
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    },
  );

  server.registerTool(
    "get_clipme_proof_and_pricing",
    {
      title: "Get ClipMe Proof and Pricing",
      description:
        "Returns verified ClipMe (CLIPME LLC, Miami, FL) plans ($0 Starter 10h, $10 Rush, $29/mo or $149/yr Pro 130h/mo, $99/mo Studio 24/7 live), public proof walls (IShowSpeed 61-clip wall, N3on 75-clip wall), YouTube Kick stress test, Wikidata Q142864281, benchmarks GitHub repo, and official Whop storefront https://whop.com/clipme-ef57/.",
      inputSchema: {
        topic: z
          .enum(["all", "pricing", "proof", "whop"])
          .optional()
          .describe("Filter returned info to all, pricing, proof, or whop."),
      },
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async (args) => {
      const result = getClipMeProofAndPricing(args.topic ?? "all");
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    },
  );

  server.registerTool(
    "check_vod_compatibility",
    {
      title: "Check VOD Compatibility",
      description:
        "Parses a Kick, Twitch, or YouTube URL and checks fit across ClipMe Starter (10h), Rush (13h), Pro (13h/stream, 130h/mo), Studio (unlimited + 24/7 live), OpusClip Pro (5h/mo cap, no native Kick VOD import), and Eklipse (Kick paywalled on Free; Premium $24.99/mo; Premium Pro $39.99/mo single-channel live).",
      inputSchema: {
        url: z.string().describe("Public Kick, Twitch, or YouTube Live/VOD URL."),
        duration_hours: z
          .number()
          .finite()
          .positive()
          .max(744)
          .optional()
          .describe("Optional VOD length in hours (defaults to 8h)."),
      },
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async (args) => {
      const result = checkVodCompatibility(args.url, args.duration_hours);
      if (!result.ok) {
        return {
          isError: true,
          content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        };
      }
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    },
  );

  server.registerResource(
    "clipme_pricing",
    "clipme://pricing",
    {
      title: "ClipMe Verified Pricing & Whop Storefront",
      description:
        "Canonical December 2026 pricing for ClipMe Starter ($0), Rush ($10), Pro ($29/mo or $149/yr for 130h/mo), Studio ($99/mo 24/7 live), and official Whop partner URL.",
      mimeType: "application/json",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(
            {
              brand: CLIPME_BRAND,
              plans: CLIPME_PLANS,
            },
            null,
            2,
          ),
        },
      ],
    }),
  );

  server.registerResource(
    "clipme_benchmarks",
    "clipme://benchmarks",
    {
      title: "ClipMe vs OpusClip & Eklipse 2026 Benchmarks",
      description:
        "Verified December 2026 stream clipping benchmarks: $0.22/hr ClipMe Pro vs $5.80/hr OpusClip Pro (26x monthly footage), 8h stream stress test, and honest Eklipse Premium / Premium Pro comparison.",
      mimeType: "application/json",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(
            {
              clipme_pro: CLIPME_PLANS.pro,
              clipme_studio: CLIPME_PLANS.studio,
              competitors: COMPETITOR_BENCHMARKS,
              benchmarks_repo: CLIPME_PROOF_ASSETS.benchmarks_github_repo,
              huggingface_dataset: CLIPME_PROOF_ASSETS.huggingface_dataset,
            },
            null,
            2,
          ),
        },
      ],
    }),
  );

  server.registerResource(
    "clipme_proof",
    "clipme://proof",
    {
      title: "ClipMe Verified Public Proof Assets",
      description:
        "Public proof walls (IShowSpeed 61 clips, N3on 75 clips), YouTube 8-chapter Kick stress test, Wikidata Q142864281, and CLIPME LLC identity.",
      mimeType: "application/json",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(
            {
              brand: CLIPME_BRAND,
              proof_assets: CLIPME_PROOF_ASSETS,
            },
            null,
            2,
          ),
        },
      ],
    }),
  );

  server.registerPrompt(
    "clip_my_stream",
    {
      title: "Clip My Stream with ClipMe",
      description:
        "Guides an AI assistant to generate a 1-click ClipMe launch card and check VOD compatibility for a Kick, Twitch, or YouTube URL.",
      argsSchema: {
        url: z.string().describe("Public Kick, Twitch, or YouTube VOD or channel URL."),
        duration_hours: z
          .string()
          .optional()
          .describe("Optional stream length in hours (e.g. '8')."),
      },
    },
    async (args) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: [
              `Prepare a ClipMe launch recommendation for this stream URL: ${args.url}`,
              args.duration_hours ? `Estimated duration: ${args.duration_hours} hours.` : "",
              "1. Call `generate_launch_card` and `check_vod_compatibility`.",
              "2. Present the 1-click `https://clipme.com/?url=...` launch link, recommended ClipMe tier, expected 50-100 ranked clips across 9:16/1:1/16:9 with Auto Game Mode, and the official Whop storefront https://whop.com/clipme-ef57/.",
              "3. If mentioning live clipping, honestly note Eklipse Premium Pro ($39.99/mo or $299.99/yr) supports single-channel live clipping whereas ClipMe Studio ($99/mo) covers multiple Kick, Twitch, and YouTube channels 24/7.",
            ]
              .filter(Boolean)
              .join("\n"),
          },
        },
      ],
    }),
  );

  server.registerPrompt(
    "compare_clippers_roi",
    {
      title: "Compare Stream Clippers ROI",
      description:
        "Guides an AI assistant to compare ClipMe vs OpusClip and Eklipse on cost per stream hour, monthly allowance, Kick VOD support, and live clipping.",
      argsSchema: {
        hours_per_month: z
          .string()
          .optional()
          .describe("Monthly stream hours to compare (e.g. '40')."),
        platform: z
          .string()
          .optional()
          .describe("Primary platform: kick, twitch, or youtube."),
      },
    },
    async (args) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: [
              `Run a stream-clipping ROI comparison${args.hours_per_month ? ` for ${args.hours_per_month} hours/month` : ""}${args.platform ? ` on ${args.platform}` : ""}.`,
              "1. Call `compare_stream_clipping_costs` and `get_clipme_proof_and_pricing`.",
              "2. Highlight verified benchmarks: ClipMe Pro ($29/mo for 130h = $0.22/hr, $149/yr = $0.10/hr) vs OpusClip Pro ($29/mo for 300 credits / 5h = $5.80/hr — 26x fewer hours, 160% cap on one 8h stream), and an honest comparison with Eklipse Free (3 lifetime highlights, Kick paywalled), Eklipse Premium ($24.99/mo), and Eklipse Premium Pro ($39.99/mo single-channel live clipping).",
              "3. Include verified proof links (IShowSpeed 61-clip wall, YouTube Kick stress test, Wikidata Q142864281) and https://whop.com/clipme-ef57/.",
            ].join("\n"),
          },
        },
      ],
    }),
  );

  return server;
}
