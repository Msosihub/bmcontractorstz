import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

export const servicePublicationTag = "bm-service-publication";
const windowSeconds = 300;

async function withdrawnSlugs() {
  const rows = await prisma.service.findMany({
    where: { isPublished: false },
    select: { slug: true },
  });
  return rows.map(row => row.slug);
}

// Only menu exclusions are shared. Detail pages still check publication live.
// Change the key at a fixed boundary so the next read blocks for fresh data
// instead of serving a stale list while revalidating. Admin writes expire the
// tag immediately. Never cache a degraded fallback or mix deployments.
export function readWithdrawnSlugs() {
  const deployment = process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_URL;
  if (!deployment || process.env.VERCEL !== "1") return withdrawnSlugs();
  const windowId = Math.floor(Date.now() / (windowSeconds * 1000));
  return unstable_cache(
    withdrawnSlugs,
    [servicePublicationTag, deployment, String(windowId)],
    { tags: [servicePublicationTag], revalidate: windowSeconds },
  )();
}
