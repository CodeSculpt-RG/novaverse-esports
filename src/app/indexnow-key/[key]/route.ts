import { SITE_HOST } from "@/lib/seo";

export async function GET(request: Request, { params }: RouteContext<"/indexnow-key/[key]">) {
  const { key } = await params;
  if (request.headers.get("host") !== SITE_HOST || !/^[a-zA-Z0-9-]{8,128}$/.test(key) || key !== process.env.INDEXNOW_KEY) {
    return new Response(null, { status: 404 });
  }
  return new Response(key, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}
