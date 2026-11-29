import type { Language } from "@/lib/i18n/config";
import { navigationSnapshot } from "@/lib/navigation/server";
import { destinationById, isVisible } from "@/lib/navigation/resolve";
import { navigationHref } from "@/lib/navigation/href";
import "./maintenance-reference.css";
/** One contextual route, using the existing fail-safe publication authority. */
export async function MaintenanceReference({lang}:{lang:Language}){
  const {unpublished}=await navigationSnapshot(),d=destinationById.get("maintenance-support");
  if(!d||!isVisible(d,unpublished))return null;
  return <aside className="bm-maintenance-ref"><p>{lang==="sw"?"Unatunza mifumo iliyopo?":"Looking after existing systems?"}</p><a href={navigationHref(d.href!,lang)}>{lang==="sw"?"Matengenezo ya ratiba na mikataba ya huduma":"Explore planned maintenance & service agreements"} <span aria-hidden="true">↗</span></a></aside>;
}
