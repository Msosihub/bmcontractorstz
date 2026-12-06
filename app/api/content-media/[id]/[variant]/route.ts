import { cmsFetch } from "@/lib/content/bridge.mjs";
import { contentSource } from "@/lib/content/source.mjs";
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; variant: string }> },
) {
  const { id, variant } = await params;
  if (
    contentSource() !== "payload" ||
    !/^\d+$/.test(id) ||
    !["desktop", "mobile", "card"].includes(variant)
  )
    return new Response(null, { status: 404 });
  const r = await cmsFetch("/api/public/media/" + id + "/" + variant);
  if (!r.ok) return new Response(null, { status: 404 });
  if (r.headers.get("content-type") !== "image/webp")
    return new Response(null, { status: 502 });
  const bytes = await r.arrayBuffer();
  if (bytes.byteLength > 8 * 1024 * 1024)
    return new Response(null, { status: 502 });
  return new Response(bytes, {
    headers: {
      "Content-Type": "image/webp",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
