import { assertProductionEnvironment } from "../production-database.mjs";

const cmsProductionOrigin = "https://studio.bmcontractorstz.com";
const websiteProductionOrigin = "https://www.bmcontractorstz.com";

/** Explicit content authorities. The default remains the existing website database. */
export function contentSource(env = process.env) {
  if (!env.BM_CONTENT_SOURCE || env.BM_CONTENT_SOURCE === "legacy")
    return "legacy";
  if (env.BM_CONTENT_SOURCE === "payload-production") {
    assertProductionEnvironment(env);
    if (
      env.VERCEL !== "1" || env.VERCEL_ENV !== "production" ||
      env.VERCEL_PROJECT_ID !== "prj_RHNQnlM5RmscyTmfXfyyWOKTwVVJ" ||
      env.BM_CMS_ORIGIN !== cmsProductionOrigin ||
      env.BM_CMS_PROTECTION_TOKEN ||
      !/^[a-f0-9]{64}$/.test(env.BM_CMS_READ_KEY || "") ||
      !/^[a-f0-9]{64}$/.test(env.BM_CMS_FEEDBACK_KEY || "") ||
      env.BM_CMS_READ_KEY === env.BM_CMS_FEEDBACK_KEY
    ) throw Error("CMS Production content authority configuration rejected");
    return "payload";
  }
  const local = env.BM_CONTENT_SOURCE === "payload-local",
    rehearsal = env.BM_CONTENT_SOURCE === "payload-rehearsal",
    hosted = env.BM_CONTENT_SOURCE === "payload-preview";
  if (
    (!local && !rehearsal && !hosted) ||
    env.VERCEL_ENV === "production" ||
    env.BM_ISOLATED_PREVIEW !== "1" ||
    env.BM_DISABLE_NOTIFICATIONS !== "1"
  )
    throw Error("CMS content authority configuration rejected");
  const u = new URL(env.DATABASE_URL || "");
  if (local || rehearsal) {
    if (
      env.VERCEL ||
      env.CI !== "true" ||
      u.hostname !== "127.0.0.1" ||
      u.pathname !== "/bm_preview_ci" ||
      u.username !== "bm_preview_runtime_ci" ||
      env.BM_CMS_ORIGIN !==
        (rehearsal ? "http://127.0.0.1:3083" : "http://127.0.0.1:3081")
    )
      throw Error("CMS local website database rejected");
  } else {
    if (
      env.VERCEL !== "1" ||
      env.VERCEL_ENV !== "preview" ||
      env.VERCEL_PROJECT_ID !== "prj_RHNQnlM5RmscyTmfXfyyWOKTwVVJ" ||
      u.pathname !== "/bm_preview_20261025" ||
      u.username !== "bm_preview_runtime_20261025" ||
      !env.BM_PREVIEW_DB_HOST ||
      u.hostname !== env.BM_PREVIEW_DB_HOST
    )
      throw Error("CMS hosted website database rejected");
    const origin = new URL(env.BM_CMS_ORIGIN || "");
    if (
      origin.protocol !== "https:" ||
      origin.origin !== env.BM_CMS_ORIGIN ||
      !/^bm-content-studio-preview-[a-z0-9-]+-erangs-projects\.vercel\.app$/.test(
        origin.hostname,
      ) ||
      !env.BM_CMS_PROTECTION_TOKEN
    )
      throw Error("CMS protected origin rejected");
  }
  if (
    !local &&
    (!env.BM_CMS_READ_KEY ||
      env.BM_CMS_READ_KEY.length < 32 ||
      !env.BM_CMS_FEEDBACK_KEY ||
      env.BM_CMS_FEEDBACK_KEY.length < 32)
  )
    throw Error("CMS bridge authentication unavailable");
  return "payload";
}
export function websiteFeedbackOrigin(env = process.env) {
  contentSource(env);
  if (env.BM_CONTENT_SOURCE === "payload-production") return websiteProductionOrigin;
  if (env.BM_CONTENT_SOURCE === "payload-local") return "http://127.0.0.1:3082";
  if (env.BM_CONTENT_SOURCE === "payload-rehearsal")
    return "http://127.0.0.1:3084";
  if (
    !/^bmcontractorstz-[a-z0-9-]+-erangs-projects\.vercel\.app$/.test(
      env.VERCEL_URL || "",
    )
  )
    throw Error("Website Preview origin rejected");
  return "https://" + env.VERCEL_URL;
}
export function projectStudioURL(env = process.env) {
  return contentSource(env) === "payload" ? env.BM_CMS_ORIGIN + "/admin/collections/projects" : null;
}
export function assertLegacyProjectWrites(env = process.env) {
  if (contentSource(env) === "payload")
    throw Error(
      "Projects are managed in BM Content Studio; legacy project writes are disabled",
    );
}
