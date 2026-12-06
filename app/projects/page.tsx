import LegacyProjects from "@/components/content/LegacyProjects";
import ProjectsDirectory from "@/components/content/ProjectsDirectory";
import { contentSource } from "@/lib/content/source.mjs";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    lang?: string;
    industry?: string;
    service?: string;
    location?: string;
  }>;
}) {
  if (contentSource() !== "payload")
    return <LegacyProjects searchParams={searchParams} />;
  const p = await searchParams;
  return <ProjectsDirectory lang={p.lang === "sw" ? "sw" : "en"} filters={p} />;
}
