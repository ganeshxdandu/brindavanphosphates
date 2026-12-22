"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { submitEnquiry } from "@/lib/submitEnquiry";
import { isRecaptchaEnabled, RecaptchaV2 } from "./RecaptchaV2";
import { TealMeshBackground, type MeshBlobConfig } from "./TealMeshBackground";

const CONTACT_MESH_BLOBS: MeshBlobConfig[] = [
  {
    width: "68%",
    height: "74%",
    color: "#0b4953",
    top: "-18%",
    left: "-12%",
    opacity: 0.9,
    blurPx: 90,
  },
  {
    width: "56%",
    height: "62%",
    color: "#156e7c",
    top: "18%",
    left: "16%",
    opacity: 0.72,
    blurPx: 96,
  },
  {
    width: "64%",
    height: "68%",
    color: "#258c9c",
    bottom: "-24%",
    right: "-8%",
    opacity: 0.82,
    blurPx: 105,
  },
  {
    width: "48%",
    height: "56%",
    color: "#2ea0b2",
    bottom: "-26%",
    left: "28%",
    opacity: 0.55,
    blurPx: 96,
  },
];

const GOOGLE_MAPS_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3710.6140759165696!2d72.9992829!3d21.561940500000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0230068cfd289%3A0xd670f8953f43a3fd!2sBrindavan%20Phosphates%20Pvt%20Ltd%20(BRIPHA)!5e0!3m2!1sen!2sin!4v1797337751192!5m2!1sen!2sin";

interface FormState {
  fullName: string;
  companyName: string;
  workEmail: string;
  phoneNumber: string;
  requirement: string;
  dosageForm: string;
  notes: string;
}

const INITIAL_FORM_STATE: FormState = {
  fullName: "",
  companyName: "",
  workEmail: "",
  phoneNumber: "",
  requirement: "",
  dosageForm: "",
  notes: "",
};

interface FieldConfig {
  id: string;
  key: Exclude<keyof FormState, "notes">;
  label: string;
  type: "text" | "email" | "tel";
  autoComplete?: string;
  required?: boolean;
}

const ENQUIRY_FIELDS: FieldConfig[] = [
  {
    id: "contact-full-name",
    key: "fullName",
    label: "Full Name",
    type: "text",
    autoComplete: "name",
  },
  {
    id: "contact-company",
    key: "companyName",
    label: "Company Name",
    type: "text",
    autoComplete: "organization",
  },
  {
    id: "contact-email",
    key: "workEmail",
    label: "Work Email",
    type: "email",
    autoComplete: "email",
  },
  {
    id: "contact-phone",
    key: "phoneNumber",
    label: "Phone Number",
    type: "tel",
    autoComplete: "tel",
  },
  {
    id: "contact-requirement",
    key: "requirement",
    label: "Manufacturing Requirement",
    type: "text",
    required: false,
  },
  {
    id: "contact-dosage-form",
    key: "dosageForm",
    label: "Product / Dosage Form",
    type: "text",
    required: false,
  },
];

const INPUT_CLASS =
  "h-[44px] w-full rounded-[7px] border border-[#e3eaec] bg-[#f2f5f6] px-3.5 font-sans text-[13.5px] text-heading transition-colors focus:border-brand focus:bg-white focus:outline-none sm:h-[46px]";

const LABEL_CLASS =
  "font-sans text-[12.5px] font-normal tracking-[-0.01em] text-brand sm:text-[13px]";

export function ContactEnquiry() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [recaptchaResetCount, setRecaptchaResetCount] = useState(0);

  const updateField = <K extends keyof FormState>(field: K, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    if (isRecaptchaEnabled && !recaptchaToken) {
      setSubmitError("Please complete the reCAPTCHA verification below.");
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const result = await submitEnquiry({
      ...form,
      source: "Homepage Enquiry Section",
      recaptchaToken,
    });

    setSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
    } else {
      setSubmitError(result.error);
      setRecaptchaToken(null);
      setRecaptchaResetCount((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM_STATE);
    setSubmitError(null);
    setSubmitted(false);
    setRecaptchaToken(null);
    setRecaptchaResetCount((prev) => prev + 1);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-[1440px] scroll-mt-6 px-4 py-12 sm:px-8 sm:py-16 lg:px-[36px] lg:py-20"
    >
      <div className="relative overflow-hidden rounded-[18px] px-5 py-6 shadow-[0_20px_50px_rgba(10,60,68,0.12)] sm:rounded-[22px] sm:px-9 sm:py-9 lg:px-12 lg:py-12">
        <TealMeshBackground
          baseColor="#105b66"
          blobs={CONTACT_MESH_BLOBS}
        />

        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.22fr)] lg:items-stretch lg:gap-10 xl:gap-14">
          {/* Left Column: Heading, Supporting Copy & Embedded Google Map */}
          <div className="flex flex-col justify-between gap-8 lg:pt-4">
            <div>
              <h2
                id="contact-heading"
                className="font-sans text-[28px] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:text-[32px] lg:text-[34px]"
              >
                Looking For The Right
                <br />
                Manufacturing Partner?
              </h2>

              <p className="mt-4 max-w-[335px] font-sans text-[14.5px] font-normal leading-[1.5] tracking-[-0.015em] text-white/75 sm:text-[15.5px]">
                Tell us about your pharmaceutical manufacturing requirements.
                Our team will review your enquiry and explore how BRIPHA can
                support your product needs.
              </p>
            </div>

            <div className="w-full max-w-[440px] overflow-hidden rounded-[12px] bg-white/95 shadow-[0_12px_32px_rgba(6,37,42,0.18)] lg:max-w-none">
              <iframe
                src={GOOGLE_MAPS_EMBED_SRC}
                title="Brindavan Phosphates Pvt Ltd (BRIPHA) Location Map"
                width={600}
                height={450}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="block h-[225px] w-full border-0 sm:h-[260px] lg:h-[245px] xl:h-[265px]"
              />
            </div>
          </div>

          {/* Right Column: White Enquiry Form Card */}
          <div className="overflow-hidden rounded-[14px] bg-white shadow-[0_16px_42px_rgba(7,41,47,0.12)]">
            <div className="border-b border-border-subtle/80 px-5 py-5 text-center sm:px-8 sm:py-6">
              <h3 className="font-sans text-[18px] font-medium leading-[1.25] tracking-[-0.025em] text-brand sm:text-[21px]">
                Discuss Your Manufacturing Requirement
              </h3>
            </div>

            {submitted ? (
              <div className="flex min-h-[460px] flex-col items-center justify-center px-6 py-12 text-center sm:px-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-brand">
                  <CheckCircle size={32} weight="fill" aria-hidden="true" />
                </div>

                <h4 className="mt-5 font-sans text-[22px] font-medium tracking-[-0.02em] text-heading">
                  Manufacturing Enquiry Received
                </h4>

                <p className="mt-2.5 max-w-[440px] font-sans text-[14px] leading-[1.55] text-muted">
                  Thank you,{" "}
                  <span className="font-medium text-heading">
                    {form.fullName}
                  </span>
                  . Our team will review your requirement and get back to you
                  at{" "}
                  <span className="font-medium text-heading">
                    {form.workEmail}
                  </span>
                  .
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-7 inline-flex h-[46px] cursor-pointer items-center justify-center rounded-[7px] bg-brand px-7 font-sans text-[14px] font-medium tracking-[-0.02em] text-white transition-colors hover:bg-brand-hover"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="px-5 py-6 sm:px-8 sm:py-7"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-5">
                  {ENQUIRY_FIELDS.map((field) => (
                    <div key={field.key} className="flex flex-col gap-1.5">
                      <label htmlFor={field.id} className={LABEL_CLASS}>
                        {field.label}
                        {field.required !== false && (
                          <span
                            aria-hidden="true"
                            className="ml-0.5 text-[11px] text-accent-crimson"
                          >
                            *
                          </span>
                        )}
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        required={field.required !== false}
                        autoComplete={field.autoComplete}
                        value={form[field.key]}
                        onChange={(e) => updateField(field.key, e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-col gap-1.5 sm:mt-5">
                  <label htmlFor="contact-notes" className={LABEL_CLASS}>
                    Tell Us About Your Requirements
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={6}
                    value={form.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                    className="min-h-[150px] w-full resize-y rounded-[7px] border border-[#e3eaec] bg-[#f2f5f6] p-3.5 font-sans text-[13.5px] leading-[1.5] text-heading transition-colors focus:border-brand focus:bg-white focus:outline-none sm:min-h-[172px]"
                  />
                </div>

                <RecaptchaV2
                  resetTrigger={recaptchaResetCount}
                  onTokenChange={(token) => {
                    setRecaptchaToken(token);
                    if (token) setSubmitError(null);
                  }}
                  className="mt-5"
                />

                {submitError && (
                  <p
                    role="alert"
                    className="mt-4 rounded-[7px] border border-red-200 bg-red-50 px-3.5 py-2.5 font-sans text-[13px] text-red-700"
                  >
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[7px] bg-brand font-sans text-[14px] font-medium tracking-[-0.02em] text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:cursor-not-allowed disabled:opacity-70 sm:h-[48px]"
                >
                  {submitting ? "Sending Enquiry..." : "Send Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
