export const FORMSPREE_ENDPOINT = "https://formspree.io/f/maejpaae";

export interface EnquirySubmissionPayload {
  fullName: string;
  companyName: string;
  workEmail: string;
  phoneNumber: string;
  requirement: string;
  dosageForm: string;
  notes: string;
  source: "Homepage Enquiry Section" | "Catalogue Enquiry Modal";
  selectedFormulations?: string[];
  recaptchaToken?: string | null;
}

export type SubmitEnquiryResult =
  | { ok: true }
  | { ok: false; error: string };

/**
 * Submits a BRIPHA manufacturing enquiry payload to the Formspree endpoint.
 */
export async function submitEnquiry(
  payload: EnquirySubmissionPayload,
): Promise<SubmitEnquiryResult> {
  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        fullName: payload.fullName,
        companyName: payload.companyName,
        email: payload.workEmail,
        phoneNumber: payload.phoneNumber,
        manufacturingRequirement: payload.requirement,
        productDosageForm: payload.dosageForm,
        requirementsNotes: payload.notes,
        selectedFormulations: payload.selectedFormulations?.join("\n"),
        source: payload.source,
        ...(payload.recaptchaToken
          ? { "g-recaptcha-response": payload.recaptchaToken }
          : {}),
        _replyto: payload.workEmail,
        _subject: `BRIPHA Enquiry — ${payload.requirement.trim() || "General Manufacturing Enquiry"} (${payload.companyName})`,
      }),
    });

    if (response.ok) {
      return { ok: true };
    }

    const data = (await response.json().catch(() => null)) as {
      error?: string;
      errors?: Array<{ message?: string }>;
    } | null;

    const apiMessage =
      data?.errors
        ?.map((item) => item.message)
        .filter(Boolean)
        .join(", ") || data?.error;

    return {
      ok: false,
      error:
        apiMessage ||
        "We could not submit your enquiry right now. Please try again.",
    };
  } catch {
    return {
      ok: false,
      error:
        "Network error while sending your enquiry. Please check your connection and try again.",
    };
  }
}
