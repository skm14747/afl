import handler from "../.open-next/worker.js";

const APEX_HOST = "astrologyforlove.com";
const CANONICAL_HOST = `www.${APEX_HOST}`;

/** Host rules Vercel applied at its edge: HTTPS, apex to www, noindex on preview hosts. */
const worker = {
  async fetch(request: Request, env: unknown, ctx: unknown): Promise<Response> {
    const url = new URL(request.url);
    const isSite = url.hostname === CANONICAL_HOST || url.hostname === APEX_HOST;

    if (isSite && (url.protocol === "http:" || url.hostname !== CANONICAL_HOST)) {
      url.protocol = "https:";
      url.hostname = CANONICAL_HOST;
      return new Response(null, { status: 308, headers: { Location: url.toString() } });
    }

    const response: Response = await handler.fetch(request, env, ctx);
    const out = new Response(response.body, response);
    // The adapter emits s-maxage of up to a year on pages. A new
    // deploy must show up at once, so clients and proxies must revalidate.
    if (out.headers.get("Cache-Control")?.startsWith("s-maxage")) {
      out.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    }
    if (!isSite) out.headers.set("X-Robots-Tag", "noindex, nofollow");
    return out;
  },
};

export default worker;
