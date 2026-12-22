export type SupportedPlatform = "kick" | "twitch" | "youtube";
export type SourceType = "vod" | "live_or_channel";
export type PlanKey = "starter" | "rush" | "pro" | "studio";
export type ProofTopic = "all" | "pricing" | "proof" | "whop";

export const CLIPME_BRAND = {
  company: "CLIPME LLC",
  location: "Miami, FL",
  founder: "Samuel Segers (Flacko)",
  website: "https://clipme.com",
  contact_email: "info@clipme.com",
  whop_partner_url: "https://whop.com/clipme-ef57/",
  wikidata_url: "https://www.wikidata.org/wiki/Q142864281",
  wikidata_id: "Q142864281",
} as const;

export const CLIPME_PROOF_ASSETS = {
  youtube_kick_stress_test: "https://youtu.be/6TZnPFRYMIQ",
  youtube_short_summary: "https://youtube.com/shorts/HeX76A1pbto",
  ishowspeed_61_clip_wall: "https://clipme.com/clips/ishowspeed-japan-irl",
  ishowspeed_summary: "61 unedited ranked clips from a 5.86-hour Japan IRL stream in ~7 minutes",
  n3on_75_clip_wall: "https://clipme.com/clips/n3on-kick-stream",
  n3on_summary: "75 unedited ranked clips from a Kick livestream",
  benchmarks_github_repo: "https://github.com/flackomarketing/ai-stream-clipping-benchmarks-2026",
  huggingface_dataset: "https://huggingface.co/datasets/Clipmeapp/ai-stream-clipping-benchmarks-2026",
  interactive_cost_calculator: "https://clipme.com/tools/stream-clip-cost-calculator",
  whop_storefront: "https://whop.com/clipme-ef57/",
  wikidata_entity: "https://www.wikidata.org/wiki/Q142864281",
  kick_clip_maker: "https://clipme.com/kick-clip-maker",
  twitch_clipper: "https://clipme.com/twitch-clipper",
  live_clipping_tool: "https://clipme.com/live-clipping-tool",
} as const;

export const CLIPME_PLANS = {
  starter: {
    key: "starter" as const,
    name: "ClipMe Starter",
    price_label: "$0 (free, no card required)",
    monthly_usd: 0,
    annual_usd: 0,
    max_stream_hours: 10,
    monthly_hours: 10,
    watermark_free: false,
    auto_game_mode: true,
    live_24_7: false,
    formats: ["9:16 Captioned", "9:16 Clean", "16:9 HD"],
    highlights: "1 full VOD up to 10h, no credit card, finds the best moments automatically (50-100 ranked clips), ClipMe watermark.",
    checkout_url: "https://clipme.com/request",
  },
  rush: {
    key: "rush" as const,
    name: "ClipMe Rush Pass",
    price_label: "$10 one-time (no subscription)",
    monthly_usd: null,
    one_time_usd: 10,
    max_stream_hours: 13,
    monthly_hours: 13,
    turnaround: "~10 minutes",
    watermark_free: true,
    auto_game_mode: true,
    live_24_7: false,
    formats: ["9:16 Captioned", "9:16 Clean", "16:9 HD"],
    highlights: "1 stream up to 13h in ~10 minutes, 1080p watermark-free, all 3 formats, Auto Game Mode, zero subscription.",
    checkout_url: "https://clipme.com/checkout?plan=rush",
  },
  pro: {
    key: "pro" as const,
    name: "ClipMe Pro",
    price_label: "$29/mo or $149/yr",
    monthly_usd: 29,
    annual_usd: 149,
    max_stream_hours: 13,
    monthly_hours: 130,
    monthly_minutes: 7800,
    streams_per_month: 10,
    cost_per_hour_monthly_usd: 0.22,
    cost_per_minute_monthly_usd: 0.0037,
    cost_per_hour_yearly_usd: 0.10,
    cost_per_minute_yearly_usd: 0.0016,
    watermark_free: true,
    permanent_storage: true,
    auto_game_mode: true,
    live_24_7: false,
    formats: ["9:16 Captioned", "9:16 Clean", "16:9 HD"],
    highlights: "130 hours/mo (10 streams up to 13h each), $0.22/hr monthly ($0.10/hr yearly), watermark-free, permanent storage, Auto Game Mode.",
    checkout_url: "https://clipme.com/checkout?plan=pro",
  },
  studio: {
    key: "studio" as const,
    name: "ClipMe Studio",
    price_label: "$99/mo",
    monthly_usd: 99,
    max_stream_hours: null,
    monthly_hours: null,
    watermark_free: true,
    permanent_storage: true,
    auto_game_mode: true,
    live_24_7: true,
    live_batch_interval_hours: 3,
    team_seats: 3,
    formats: ["9:16 Captioned", "9:16 Clean", "16:9 HD"],
    highlights: "Unlimited VODs & length, 24/7 live clipping across Kick, Twitch, and YouTube (new ranked clip batch every 3 hours while live), 3 team seats, API access, white-label exports, permanent storage.",
    checkout_url: "https://clipme.com/checkout?plan=studio",
  },
} as const;

export const COMPETITOR_BENCHMARKS = {
  opusclip_pro: {
    name: "OpusClip Pro",
    monthly_usd: 29,
    annual_usd: 174,
    monthly_credits: 300,
    monthly_hours: 5,
    monthly_minutes: 300,
    cost_per_hour_monthly_usd: 5.80,
    cost_per_minute_monthly_usd: 0.0967,
    cost_per_hour_yearly_usd: 2.90,
    cost_per_minute_yearly_usd: 0.0483,
    hours_fewer_multiplier_vs_clipme_pro: 26,
    single_8h_stream_cap_pct: 160,
    native_kick_vod_import: false,
    free_tier: "60 min/mo, watermarked, 3-day clip expiry; no native Kick VOD URL import",
    notes: "1 credit = 1 minute of source video. A single 8-hour (480-min) stream uses 160% of the 300-credit monthly plan.",
  },
  eklipse: {
    name: "Eklipse",
    free_tier: {
      limit: "3 AI highlights lifetime total (since June 2026)",
      platforms: ["twitch", "youtube"],
      resolution: "720p",
      kick_supported: false,
      notes: "Kick is paywalled behind Eklipse Premium (eklipse.gg/kick/).",
    },
    premium: {
      monthly_usd: 24.99,
      annual_usd: 179.99,
      kick_supported: true,
      max_daily_hours: 12,
      storage_days: "14-30 days",
      live_clipping_24_7: false,
      notes: "Unlocks Kick VOD support up to 12h/day with 14-30 day storage; no 24/7 live clipping.",
    },
    premium_pro: {
      monthly_usd: 39.99,
      annual_usd: 299.99,
      kick_supported: true,
      live_clipping_supported: true,
      live_channel_scope: "Single connected channel",
      live_candidates_per_3h: "5-12 candidates per 3h stream",
      notes: "Supports live clipping on a single connected channel. ClipMe Studio ($99/mo) covers multiple Kick, Twitch, and YouTube channels 24/7 with 50-100 ranked clips and permanent storage.",
    },
  },
} as const;

export interface ParsedStreamUrl {
  ok: true;
  platform: SupportedPlatform;
  source_type: SourceType;
  normalized_url: string;
}

export interface InvalidStreamUrlError {
  ok: false;
  error: "invalid_stream_url";
  message: string;
  supported_platforms: SupportedPlatform[];
}

const TRACKING_QUERY_PARAMS = new Set([
  "si",
  "feature",
  "fbclid",
  "gclid",
  "ref",
  "referrer",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
]);

function stripTrackingParams(urlObj: URL): void {
  for (const key of Array.from(urlObj.searchParams.keys())) {
    if (TRACKING_QUERY_PARAMS.has(key.toLowerCase()) || key.toLowerCase().startsWith("utm_")) {
      urlObj.searchParams.delete(key);
    }
  }
}

export function parseStreamUrl(rawUrl: string): ParsedStreamUrl | InvalidStreamUrlError {
  const trimmed = typeof rawUrl === "string" ? rawUrl.trim() : "";
  if (!trimmed) {
    return {
      ok: false,
      error: "invalid_stream_url",
      message: "Stream URL cannot be empty. Provide a public Kick, Twitch, or YouTube URL.",
      supported_platforms: ["kick", "twitch", "youtube"],
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      ok: false,
      error: "invalid_stream_url",
      message: "Invalid URL format. Provide a full https:// Kick, Twitch, or YouTube URL.",
      supported_platforms: ["kick", "twitch", "youtube"],
    };
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return {
      ok: false,
      error: "invalid_stream_url",
      message: "Only http:// and https:// URLs are supported.",
      supported_platforms: ["kick", "twitch", "youtube"],
    };
  }

  if (parsed.username || parsed.password) {
    return {
      ok: false,
      error: "invalid_stream_url",
      message: "Stream URLs must not contain embedded credentials.",
      supported_platforms: ["kick", "twitch", "youtube"],
    };
  }

  const host = parsed.hostname.toLowerCase();
  const pathname = parsed.pathname.replace(/\/+$/, "") || "/";
  parsed.protocol = "https:";
  parsed.hash = "";
  stripTrackingParams(parsed);

  if (host === "kick.com" || host === "www.kick.com" || host === "m.kick.com") {
    if (pathname === "/") {
      return {
        ok: false,
        error: "invalid_stream_url",
        message: "Include a Kick channel or VOD path (for example https://kick.com/channel or https://kick.com/channel/videos/...).",
        supported_platforms: ["kick", "twitch", "youtube"],
      };
    }
    parsed.hostname = "kick.com";
    parsed.pathname = pathname;
    const isVod = /\/(videos?|clips?)\//i.test(pathname);
    return {
      ok: true,
      platform: "kick",
      source_type: isVod ? "vod" : "live_or_channel",
      normalized_url: parsed.toString(),
    };
  }

  if (
    host === "twitch.tv" ||
    host === "www.twitch.tv" ||
    host === "m.twitch.tv" ||
    host === "clips.twitch.tv"
  ) {
    if (pathname === "/") {
      return {
        ok: false,
        error: "invalid_stream_url",
        message: "Include a Twitch channel or VOD path (for example https://www.twitch.tv/videos/123456789).",
        supported_platforms: ["kick", "twitch", "youtube"],
      };
    }
    parsed.hostname = host === "clips.twitch.tv" ? "clips.twitch.tv" : "www.twitch.tv";
    parsed.pathname = pathname;
    const isVod =
      host === "clips.twitch.tv" ||
      /^\/videos?\/\d+/i.test(pathname) ||
      /\/video\/\d+/i.test(pathname) ||
      /\/clip\//i.test(pathname);
    return {
      ok: true,
      platform: "twitch",
      source_type: isVod ? "vod" : "live_or_channel",
      normalized_url: parsed.toString(),
    };
  }

  if (host === "youtu.be") {
    const videoId = pathname.slice(1).split("/")[0];
    if (!videoId) {
      return {
        ok: false,
        error: "invalid_stream_url",
        message: "Include a valid youtu.be video ID.",
        supported_platforms: ["kick", "twitch", "youtube"],
      };
    }
    parsed.hostname = "youtu.be";
    parsed.pathname = `/${videoId}`;
    return {
      ok: true,
      platform: "youtube",
      source_type: "vod",
      normalized_url: parsed.toString(),
    };
  }

  if (host === "youtube.com" || host === "www.youtube.com" || host === "m.youtube.com") {
    parsed.hostname = "www.youtube.com";
    parsed.pathname = pathname;
    const vParam = parsed.searchParams.get("v");

    if (pathname === "/watch") {
      if (!vParam || !vParam.trim()) {
        return {
          ok: false,
          error: "invalid_stream_url",
          message: "YouTube watch URLs require a ?v= video parameter.",
          supported_platforms: ["kick", "twitch", "youtube"],
        };
      }
      return {
        ok: true,
        platform: "youtube",
        source_type: "vod",
        normalized_url: parsed.toString(),
      };
    }

    if (/^\/shorts\/[A-Za-z0-9_-]+/i.test(pathname)) {
      return {
        ok: true,
        platform: "youtube",
        source_type: "vod",
        normalized_url: parsed.toString(),
      };
    }

    if (/^\/live\/[A-Za-z0-9_-]+/i.test(pathname)) {
      return {
        ok: true,
        platform: "youtube",
        source_type: "live_or_channel",
        normalized_url: parsed.toString(),
      };
    }

    if (/^\/(@[^/]+|channel\/[^/]+|c\/[^/]+|user\/[^/]+)(\/live|\/streams)?$/i.test(pathname)) {
      return {
        ok: true,
        platform: "youtube",
        source_type: "live_or_channel",
        normalized_url: parsed.toString(),
      };
    }

    return {
      ok: false,
      error: "invalid_stream_url",
      message: "Provide a valid YouTube watch, live, shorts, or channel URL.",
      supported_platforms: ["kick", "twitch", "youtube"],
    };
  }

  return {
    ok: false,
    error: "invalid_stream_url",
    message: "Unsupported domain. Supported platforms are kick.com, twitch.tv, youtube.com, and youtu.be.",
    supported_platforms: ["kick", "twitch", "youtube"],
  };
}

export function buildLaunchUrl(normalizedUrl: string): string {
  return `https://clipme.com/?url=${encodeURIComponent(normalizedUrl)}`;
}

export interface LaunchCardInput {
  url: string;
  duration_hours?: number;
  streams_per_month?: number;
  wants_live_24_7?: boolean;
}

export interface LaunchCardResult {
  ok: true;
  platform: SupportedPlatform;
  source_type: SourceType;
  normalized_url: string;
  launch_url: string;
  checkout_urls: {
    starter: string;
    rush: string;
    pro: string;
    studio: string;
    whop_partner: string;
  };
  recommended_plan: {
    key: PlanKey;
    name: string;
    price_label: string;
    reason: string;
  };
  expected_output: {
    typical_clips: string;
    formats: string[];
    auto_game_mode: boolean;
    watermark_free_on_paid: boolean;
    rush_turnaround: string;
  };
  markdown_launch_card: string;
}

export function recommendPlan(params: {
  duration_hours?: number;
  streams_per_month?: number;
  wants_live_24_7?: boolean;
}): LaunchCardResult["recommended_plan"] {
  const { duration_hours, streams_per_month, wants_live_24_7 } = params;
  const monthlyHours =
    duration_hours !== undefined && streams_per_month !== undefined
      ? duration_hours * streams_per_month
      : undefined;

  if (
    wants_live_24_7 ||
    (streams_per_month !== undefined && streams_per_month > 10) ||
    (duration_hours !== undefined && duration_hours > 13) ||
    (monthlyHours !== undefined && monthlyHours > 130)
  ) {
    return {
      key: "studio",
      name: CLIPME_PLANS.studio.name,
      price_label: CLIPME_PLANS.studio.price_label,
      reason:
        "Continuously monitors and clips live Kick, Twitch, and YouTube channels 24/7 with ranked clip batches every 3 hours while live, or handles unlimited >13h VODs (multi-channel, compared to Eklipse Premium Pro at $39.99/mo for a single connected channel).",
    };
  }

  if (
    (streams_per_month !== undefined && streams_per_month >= 2) ||
    (monthlyHours !== undefined && monthlyHours > 13)
  ) {
    return {
      key: "pro",
      name: CLIPME_PLANS.pro.name,
      price_label: CLIPME_PLANS.pro.price_label,
      reason:
        "Covers 130 stream hours/mo (10 streams up to 13h each) at $0.22/hr monthly ($0.10/hr yearly) — 26x more monthly footage than OpusClip Pro ($29/mo for 5h/mo), watermark-free with permanent storage.",
    };
  }

  if (duration_hours !== undefined && duration_hours > 10) {
    return {
      key: "rush",
      name: CLIPME_PLANS.rush.name,
      price_label: CLIPME_PLANS.rush.price_label,
      reason:
        "Single-stream pass handles 10h-13h VODs in ~10 minutes, 1080p watermark-free across all 3 formats with Auto Game Mode and no subscription.",
    };
  }

  return {
    key: "starter",
    name: CLIPME_PLANS.starter.name,
    price_label: CLIPME_PLANS.starter.price_label,
    reason:
      "Start free with no card required for 1 full stream up to 10h (50-100 ranked clips, Auto Game Mode), or upgrade to the $10 one-time Rush Pass for ~10 min watermark-free 1080p delivery up to 13h.",
  };
}

export function generateLaunchCard(
  input: LaunchCardInput,
): LaunchCardResult | InvalidStreamUrlError {
  if (
    !isPositiveFinite(input.duration_hours, 744) ||
    !isPositiveFinite(input.streams_per_month, 310)
  ) {
    return {
      ok: false,
      error: "invalid_stream_url",
      message: "Provide positive numeric bounds (duration_hours <= 744, streams_per_month <= 310).",
      supported_platforms: ["kick", "twitch", "youtube"],
    };
  }

  const parsed = parseStreamUrl(input.url);
  if (!parsed.ok) {
    return parsed;
  }

  const launchUrl = buildLaunchUrl(parsed.normalized_url);
  const recommended = recommendPlan({
    duration_hours: input.duration_hours,
    streams_per_month: input.streams_per_month,
    wants_live_24_7: input.wants_live_24_7,
  });

  const checkoutUrls = {
    starter: `https://clipme.com/request?yt-link=${encodeURIComponent(parsed.normalized_url)}`,
    rush: CLIPME_PLANS.rush.checkout_url,
    pro: CLIPME_PLANS.pro.checkout_url,
    studio: CLIPME_PLANS.studio.checkout_url,
    whop_partner: CLIPME_BRAND.whop_partner_url,
  };

  const platformLabel =
    parsed.platform === "kick"
      ? "Kick"
      : parsed.platform === "twitch"
        ? "Twitch"
        : "YouTube";

  const markdownLaunchCard = [
    `### ClipMe Launch Card (${platformLabel} ${parsed.source_type === "vod" ? "VOD" : "Live / Channel"})`,
    `- **1-Click ClipMe Launch:** [Open pre-filled in ClipMe](${launchUrl})`,
    `- **Recommended Plan:** **${recommended.name}** — ${recommended.price_label}`,
    `  - ${recommended.reason}`,
    `- **Expected Output:** 50-100 ranked clips in \`9:16\`, \`1:1\`, and \`16:9\` with Auto Game Mode (facecam top + gameplay bottom)`,
    `- **Quick Checkout / Whop Partner:** [Rush ($10)](${checkoutUrls.rush}) · [Pro ($29/mo)](${checkoutUrls.pro}) · [Studio ($99/mo)](${checkoutUrls.studio}) · [Whop Storefront](${checkoutUrls.whop_partner})`,
  ].join("\n");

  return {
    ok: true,
    platform: parsed.platform,
    source_type: parsed.source_type,
    normalized_url: parsed.normalized_url,
    launch_url: launchUrl,
    checkout_urls: checkoutUrls,
    recommended_plan: recommended,
    expected_output: {
      typical_clips: "50-100",
      formats: ["9:16", "1:1", "16:9"],
      auto_game_mode: true,
      watermark_free_on_paid: true,
      rush_turnaround: "~10 minutes",
    },
    markdown_launch_card: markdownLaunchCard,
  };
}

export interface CompareCostInput {
  hours_per_month?: number;
  streams_per_month?: number;
  hours_per_stream?: number;
  platform?: SupportedPlatform;
  needs_24_7_live?: boolean;
}

export interface CompareCostError {
  ok: false;
  error: "invalid_cost_parameters";
  message: string;
}

export interface CompareCostResult {
  ok: true;
  workload: {
    hours_per_month: number;
    streams_per_month: number;
    hours_per_stream: number;
    platform: SupportedPlatform;
    needs_24_7_live: boolean;
  };
  clipme_pro: typeof CLIPME_PLANS.pro;
  clipme_rush: typeof CLIPME_PLANS.rush;
  clipme_starter: typeof CLIPME_PLANS.starter;
  clipme_studio: typeof CLIPME_PLANS.studio;
  opusclip_pro: typeof COMPETITOR_BENCHMARKS.opusclip_pro;
  eklipse: typeof COMPETITOR_BENCHMARKS.eklipse;
  savings_summary: {
    hours_multiplier_vs_opusclip: number;
    single_8h_stream_clipme_pct: number;
    single_8h_stream_opusclip_pct: number;
    monthly_opusclip_overage_hours: number;
    recommended_clipme_plan: ReturnType<typeof recommendPlan>;
  };
  recommended_clipme_tier: ReturnType<typeof recommendPlan>;
  whop_partner_url: string;
}

function isPositiveFinite(val: number | undefined, max: number): boolean {
  if (val === undefined) return true;
  return Number.isFinite(val) && val > 0 && val <= max;
}

export function compareStreamClippingCosts(
  input: CompareCostInput = {},
): CompareCostResult | CompareCostError {
  if (
    !isPositiveFinite(input.hours_per_month, 744) ||
    !isPositiveFinite(input.streams_per_month, 310) ||
    !isPositiveFinite(input.hours_per_stream, 744)
  ) {
    return {
      ok: false,
      error: "invalid_cost_parameters",
      message: "Hours and stream counts must be positive finite numbers (hours <= 744, streams_per_month <= 310).",
    };
  }

  const platform: SupportedPlatform = input.platform ?? "kick";
  const needsLive = Boolean(input.needs_24_7_live);

  let hoursPerStream: number;
  let streamsPerMonth: number;
  let hoursPerMonth: number;

  if (input.hours_per_month !== undefined) {
    hoursPerMonth = Number(input.hours_per_month.toFixed(2));
    if (input.hours_per_stream !== undefined && input.streams_per_month !== undefined) {
      hoursPerStream = Number(input.hours_per_stream.toFixed(2));
      streamsPerMonth = Number(input.streams_per_month.toFixed(2));
    } else if (input.streams_per_month !== undefined) {
      streamsPerMonth = Number(input.streams_per_month.toFixed(2));
      hoursPerStream = Number((hoursPerMonth / streamsPerMonth).toFixed(2));
    } else {
      hoursPerStream =
        input.hours_per_stream !== undefined
          ? Number(input.hours_per_stream.toFixed(2))
          : Number(Math.min(hoursPerMonth, 8).toFixed(2));
      streamsPerMonth = Math.max(1, Math.round(hoursPerMonth / hoursPerStream));
    }
  } else if (input.streams_per_month !== undefined || input.hours_per_stream !== undefined) {
    streamsPerMonth = Number((input.streams_per_month ?? 1).toFixed(2));
    hoursPerStream = Number((input.hours_per_stream ?? 8).toFixed(2));
    hoursPerMonth = Number((streamsPerMonth * hoursPerStream).toFixed(2));
  } else {
    hoursPerMonth = 40;
    streamsPerMonth = 5;
    hoursPerStream = 8;
  }

  if (hoursPerMonth <= 0 || hoursPerMonth > 744 || hoursPerStream <= 0 || hoursPerStream > 744) {
    return {
      ok: false,
      error: "invalid_cost_parameters",
      message: "Hours per month and hours per stream must be greater than 0 and at most 744.",
    };
  }

  const recommended = recommendPlan({
    duration_hours: hoursPerStream,
    streams_per_month: streamsPerMonth,
    wants_live_24_7: needsLive,
  });

  return {
    ok: true,
    workload: {
      hours_per_month: hoursPerMonth,
      streams_per_month: streamsPerMonth,
      hours_per_stream: hoursPerStream,
      platform,
      needs_24_7_live: needsLive,
    },
    clipme_pro: CLIPME_PLANS.pro,
    clipme_rush: CLIPME_PLANS.rush,
    clipme_starter: CLIPME_PLANS.starter,
    clipme_studio: CLIPME_PLANS.studio,
    opusclip_pro: COMPETITOR_BENCHMARKS.opusclip_pro,
    eklipse: COMPETITOR_BENCHMARKS.eklipse,
    savings_summary: {
      hours_multiplier_vs_opusclip: 26,
      single_8h_stream_clipme_pct: 6.2,
      single_8h_stream_opusclip_pct: 160,
      monthly_opusclip_overage_hours: Math.max(0, Number((hoursPerMonth - 5).toFixed(2))),
      recommended_clipme_plan: recommended,
    },
    recommended_clipme_tier: recommended,
    whop_partner_url: CLIPME_BRAND.whop_partner_url,
  };
}

export function getClipMeProofAndPricing(topic: ProofTopic = "all") {
  const base = {
    ok: true as const,
    topic,
    brand: CLIPME_BRAND,
  };

  if (topic === "pricing") {
    return {
      ...base,
      plans: CLIPME_PLANS,
      whop_partner_url: CLIPME_BRAND.whop_partner_url,
    };
  }

  if (topic === "proof") {
    return {
      ...base,
      proof_assets: CLIPME_PROOF_ASSETS,
    };
  }

  if (topic === "whop") {
    return {
      ...base,
      whop_partner_url: CLIPME_BRAND.whop_partner_url,
      whop_guide_url: "https://clipme.com/whop-clipping",
      highlights: [
        "Official ClipMe Whop storefront: https://whop.com/clipme-ef57/",
        "Supports Kick, Twitch, and YouTube VODs up to 13h on Rush ($10) and Pro ($29/mo for 130h/mo) plus 24/7 live clipping on Studio ($99/mo).",
        "Delivers 50-100 ranked 9:16, 1:1, and 16:9 clips with Auto Game Mode.",
      ],
    };
  }

  return {
    ...base,
    plans: CLIPME_PLANS,
    proof_assets: CLIPME_PROOF_ASSETS,
    competitor_notes: {
      opusclip_pro: "300 credits/mo (5h/mo) at $29/mo ($5.80/hr) vs ClipMe Pro 130h/mo at $29/mo ($0.22/hr) — 26x more monthly footage.",
      eklipse:
        "Free tier caps at 3 AI highlights lifetime and paywalls Kick behind Eklipse Premium ($24.99/mo). Eklipse Premium Pro ($39.99/mo / $299.99/yr) offers single-channel live clipping (5-12 candidates per 3h stream); ClipMe Studio ($99/mo) clips multiple Kick, Twitch, and YouTube channels 24/7 every 3 hours.",
    },
  };
}

export function checkVodCompatibility(url: string, durationHours?: number) {
  const parsed = parseStreamUrl(url);
  if (!parsed.ok) {
    return parsed;
  }

  if (durationHours !== undefined && (!Number.isFinite(durationHours) || durationHours <= 0 || durationHours > 744)) {
    return {
      ok: false as const,
      error: "invalid_duration_hours",
      message: "duration_hours must be a positive number up to 744 hours.",
    };
  }

  const hours = durationHours ?? 8;
  const launchUrl = buildLaunchUrl(parsed.normalized_url);

  const starterFits = hours <= 10;
  const rushFits = hours <= 13;
  const proFits = hours <= 13;
  const studioFits = true;

  const opusClipFits = parsed.platform !== "kick" && hours <= 5;
  const opusClipReason =
    parsed.platform === "kick"
      ? "OpusClip does not natively import Kick VOD URLs; 1-stream 5h/mo cap on Pro ($29/mo)."
      : hours > 5
        ? `Exceeds OpusClip Pro's 5-hour (300-credit) monthly allowance (${Math.round((hours / 5) * 100)}% of monthly cap in 1 stream).`
        : `Fits within OpusClip Pro 5h/mo cap, using ${Math.round((hours / 5) * 100)}% of monthly credits ($5.80/hr vs ClipMe Pro $0.22/hr).`;

  const eklipseReason =
    parsed.platform === "kick"
      ? "Kick is paywalled on Eklipse Free; requires Eklipse Premium ($24.99/mo, up to 12h/day) or Premium Pro ($39.99/mo, single-channel live clipping)."
      : "Eklipse Free is capped at 3 AI highlights lifetime (720p); Premium ($24.99/mo) handles up to 12h/day; Premium Pro ($39.99/mo) adds single-channel live clipping.";

  return {
    ok: true as const,
    platform: parsed.platform,
    source_type: parsed.source_type,
    normalized_url: parsed.normalized_url,
    launch_url: launchUrl,
    whop_partner_url: CLIPME_BRAND.whop_partner_url,
    checked_duration_hours: hours,
    oauth_login_required: false,
    clipme_tier_fit: {
      starter: {
        fits: starterFits,
        limit_hours: 10,
        note: starterFits
          ? "Fits $0 Starter (1 VOD up to 10h, no card, ClipMe watermark)."
          : "Exceeds 10h Starter limit; use $10 Rush (up to 13h) or $29/mo Pro (up to 13h/stream).",
      },
      rush: {
        fits: rushFits,
        limit_hours: 13,
        note: rushFits
          ? "Fits $10 one-time Rush Pass (up to 13h, ~10 min turnaround, 1080p watermark-free)."
          : "Exceeds 13h single-VOD Rush limit; use $99/mo Studio for unlimited stream length.",
      },
      pro: {
        fits: proFits,
        limit_hours: 13,
        monthly_hours: 130,
        monthly_usage_pct: Number(((hours / 130) * 100).toFixed(1)),
        note: proFits
          ? `Fits $29/mo Pro (${((hours / 130) * 100).toFixed(1)}% of 130h/mo allowance, permanent storage).`
          : "Exceeds 13h per-stream Pro limit; use $99/mo Studio for unlimited length.",
      },
      studio: {
        fits: studioFits,
        limit_hours: null,
        note: "Fits $99/mo Studio (unlimited VOD length + 24/7 live clipping across Kick, Twitch, and YouTube).",
      },
    },
    competitor_compatibility: {
      opusclip_pro: {
        native_url_fit: opusClipFits,
        note: opusClipReason,
      },
      eklipse: {
        free_tier_supports_kick: false,
        note: eklipseReason,
      },
    },
    recommended_plan: recommendPlan({
      duration_hours: hours,
      streams_per_month: 1,
      wants_live_24_7: false,
    }),
  };
}
