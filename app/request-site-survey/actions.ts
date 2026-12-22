"use server";
import { reportPreviewDatabaseFailure } from "@/lib/database-diagnostics.mjs";
import { setEnquiryReceipt } from "@/lib/enquiries/receipt";
import { redirect } from "next/navigation";
import { scheduleEnquiryDelivery } from "@/lib/enquiries/dispatch";
import { notifyWebsiteEnquiry } from "@/lib/enquiries/office-alert";
import {
  parseEnquiry,
  enquiryDraft,
  EnquiryValidationError,
  type EnquiryState,
} from "@/lib/enquiries/validation";
import { persistEnquiry, EnquiryRateError } from "@/lib/enquiries/store";
export async function createSiteSurveyRequest(
  _state: EnquiryState,
  form: FormData,
): Promise<EnquiryState> {
  const lang = form.get("lang") === "sw" ? "sw" : "en";
  try {
    const input = parseEnquiry(form, "survey");
    const result = await persistEnquiry("survey", input);
    if (result.isNew) scheduleEnquiryDelivery(result.id);
    await setEnquiryReceipt("survey", result.id);
    if (result.isNew)
      await notifyWebsiteEnquiry("survey", result.reference, input).catch(
        () => {},
      );
  } catch (error) {
    if (
      !(error instanceof EnquiryValidationError) &&
      !(error instanceof EnquiryRateError)
    )
      reportPreviewDatabaseFailure(error, "survey");
    return {
      draft: enquiryDraft(form),
      error:
        error instanceof EnquiryValidationError
          ? "invalid"
          : error instanceof EnquiryRateError
            ? "rate"
            : "unavailable",
    };
  }
  redirect("/request-site-survey/success?lang=" + lang);
}
