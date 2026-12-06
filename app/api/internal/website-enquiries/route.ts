import { timingSafeEqual } from "node:crypto";
import { crmLiveConfigured } from "@/lib/enquiries/crm-client";
import { processNextWebsiteEnquiry } from "@/lib/enquiries/crm-worker";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function GET(request: Request) {
  if (!crmLiveConfigured()) return new Response(null, { status: 404 });
  const expected = Buffer.from(`Bearer ${process.env.CRON_SECRET}`);
  const supplied = Buffer.from(request.headers.get("authorization") ?? "");
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied))
    return new Response(null, { status: 403 });
  try {
    return Response.json({ status: await processNextWebsiteEnquiry() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("BM website enquiry synchronization unavailable");
    return new Response(null, { status: 503 });
  }
}
