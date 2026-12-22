"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle, X } from "@phosphor-icons/react";
import type { Formulation } from "@/data/catalogue";
import { submitEnquiry } from "@/lib/submitEnquiry";
import { isRecaptchaEnabled, RecaptchaV2 } from "./RecaptchaV2";

interface EnquiryModalProps {
  isOpen: boolean;
  selectedItems: Formulation[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearSelection: () => void;
}

function buildRequirementSummary(items: Formulation[]): string {
  if (items.length === 0) return "General Contract Manufacturing Enquiry";
  return `Contract Manufacturing (${items.length} Formulation${items.length === 1 ? "" : "s"})`;
}

function buildDosageFormsSummary(items: Formulation[]): string {
  if (items.length === 0) return "";
  const uniqueForms = Array.from(new Set(items.map((item) => item.form)));
  return uniqueForms.join(", ");
}

function buildNotesSummary(items: Formulation[]): string {
  if (items.length === 0) return "";
  const lines = items.map(
    (item) => `• ${item.composition} (${item.form} — ${item.category})`,
  );
  return `Selected Formulations:\n${lines.join("\n")}\n\nTarget batch size, packaging format, or delivery timeline:`;
}

function EnquiryModalBody({
  selectedItems,
  onClose,
  onRemoveItem,
  onClearSelection,
}: Omit<EnquiryModalProps, "isOpen">) {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [requirement, setRequirement] = useState(() =>
    buildRequirementSummary(selectedItems),
  );
  const [dosageForm, setDosageForm] = useState(() =>
    buildDosageFormsSummary(selectedItems),
  );
  const [notes, setNotes] = useState(() => buildNotesSummary(selectedItems));
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [recaptchaResetCount, setRecaptchaResetCount] = useState(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const handleRemoveChip = (id: string) => {
    const remaining = selectedItems.filter((item) => item.id !== id);
    onRemoveItem(id);
    setRequirement(buildRequirementSummary(remaining));
    setDosageForm(buildDosageFormsSummary(remaining));
    setNotes(buildNotesSummary(remaining));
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
      fullName,
      companyName,
      workEmail,
      phoneNumber,
      requirement,
      dosageForm,
      notes,
      source: "Catalogue Enquiry Modal",
      selectedFormulations: selectedItems.map(
        (item) => `${item.composition} (${item.form} — ${item.category})`,
      ),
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

  const handleDone = () => {
    onClearSelection();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-teal-900/45 backdrop-blur-[2px]"
      />

      {/* Dialog Card */}
      <div className="relative z-10 flex max-h-[92dvh] w-full max-w-[740px] animate-[fadeInUp_220ms_ease-out] flex-col overflow-hidden rounded-[16px] border border-border-subtle bg-page shadow-2xl">
        {/* Header (pinned above scrollable body) */}
        <div className="relative flex shrink-0 items-center justify-center border-b border-border-subtle bg-page px-6 py-5 sm:px-8">
          <h2
            id="enquiry-modal-title"
            className="pr-8 font-sans text-[20px] font-medium tracking-[-0.025em] text-brand sm:pr-0 sm:text-[24px]"
          >
            Discuss Your Manufacturing Requirement
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry popup"
            className="absolute right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-subtle hover:text-heading sm:right-6"
          >
            <X size={18} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {submitted ? (
          <div className="flex flex-col items-center px-6 py-12 text-center sm:px-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-brand">
              <CheckCircle size={32} weight="fill" aria-hidden="true" />
            </div>

            <h3 className="mt-5 font-sans text-[22px] font-medium tracking-[-0.02em] text-heading">
              Manufacturing Enquiry Received
            </h3>

            <p className="mt-2.5 max-w-[460px] font-sans text-[14px] leading-[1.55] text-muted">
              Thank you, {fullName}. Our pharmaceutical contract manufacturing
              team will review your enquiry for{" "}
              <span className="font-medium text-heading">
                {selectedItems.length} selected formulation
                {selectedItems.length === 1 ? "" : "s"}
              </span>{" "}
              and respond at{" "}
              <span className="font-medium text-heading">{workEmail}</span>.
            </p>

            <button
              type="button"
              onClick={handleDone}
              className="mt-7 inline-flex h-[48px] cursor-pointer items-center justify-center rounded-[8px] bg-brand px-8 font-sans text-[14px] font-medium tracking-[-0.02em] text-white transition-colors hover:bg-brand-hover"
            >
              Done &amp; Clear Selection
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-5 py-6 sm:px-8 sm:py-7">
            {/* Selected Formulations Chips */}
            {selectedItems.length > 0 && (
              <div className="mb-5 rounded-[10px] border border-border-subtle bg-surface-subtle/70 p-3.5">
                <p className="font-sans text-[11.5px] font-medium tracking-[-0.01em] text-muted">
                  Selected Formulations ({selectedItems.length})
                </p>
                <div className="mt-2 flex max-h-[96px] flex-wrap gap-1.5 overflow-y-auto">
                  {selectedItems.map((item) => (
                    <span
                      key={item.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-page px-2.5 py-1 font-sans text-[11.5px] text-heading"
                    >
                      <span>{item.composition}</span>
                      <span className="text-muted">· {item.form}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveChip(item.id)}
                        aria-label={`Remove ${item.composition}`}
                        className="ml-0.5 flex h-4 w-4 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-teal-100 hover:text-heading"
                      >
                        <X size={10} weight="bold" aria-hidden="true" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="enquiry-full-name"
                  className="font-sans text-[13px] font-normal tracking-[-0.01em] text-brand"
                >
                  Full Name
                  <span
                    aria-hidden="true"
                    className="ml-0.5 text-[11px] text-accent-crimson"
                  >
                    *
                  </span>
                </label>
                <input
                  id="enquiry-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="h-[46px] w-full rounded-[8px] border border-border-subtle bg-surface-subtle/50 px-3.5 font-sans text-[13.5px] text-heading placeholder:text-muted/50 focus:border-brand focus:bg-page focus:outline-none"
                />
              </div>

              {/* Company Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="enquiry-company"
                  className="font-sans text-[13px] font-normal tracking-[-0.01em] text-brand"
                >
                  Company Name
                  <span
                    aria-hidden="true"
                    className="ml-0.5 text-[11px] text-accent-crimson"
                  >
                    *
                  </span>
                </label>
                <input
                  id="enquiry-company"
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Your pharmaceutical company"
                  className="h-[46px] w-full rounded-[8px] border border-border-subtle bg-surface-subtle/50 px-3.5 font-sans text-[13.5px] text-heading placeholder:text-muted/50 focus:border-brand focus:bg-page focus:outline-none"
                />
              </div>

              {/* Work Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="enquiry-email"
                  className="font-sans text-[13px] font-normal tracking-[-0.01em] text-brand"
                >
                  Work Email
                  <span
                    aria-hidden="true"
                    className="ml-0.5 text-[11px] text-accent-crimson"
                  >
                    *
                  </span>
                </label>
                <input
                  id="enquiry-email"
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="h-[46px] w-full rounded-[8px] border border-border-subtle bg-surface-subtle/80 px-3.5 font-sans text-[13.5px] text-heading placeholder:text-muted/50 focus:border-brand focus:bg-page focus:outline-none"
                />
              </div>

              {/* Phone Number */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="enquiry-phone"
                  className="font-sans text-[13px] font-normal tracking-[-0.01em] text-brand"
                >
                  Phone Number
                  <span
                    aria-hidden="true"
                    className="ml-0.5 text-[11px] text-accent-crimson"
                  >
                    *
                  </span>
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="h-[46px] w-full rounded-[8px] border border-border-subtle bg-surface-subtle/50 px-3.5 font-sans text-[13.5px] text-heading placeholder:text-muted/50 focus:border-brand focus:bg-page focus:outline-none"
                />
              </div>

              {/* Manufacturing Requirement (Prefilled) */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="enquiry-requirement"
                  className="font-sans text-[13px] font-normal tracking-[-0.01em] text-brand"
                >
                  Manufacturing Requirement
                </label>
                <input
                  id="enquiry-requirement"
                  type="text"
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                  className="h-[46px] w-full rounded-[8px] border border-border-subtle bg-surface-subtle/50 px-3.5 font-sans text-[13.5px] text-heading focus:border-brand focus:bg-page focus:outline-none"
                />
              </div>

              {/* Product / Dosage Form (Prefilled) */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="enquiry-dosage-form"
                  className="font-sans text-[13px] font-normal tracking-[-0.01em] text-brand"
                >
                  Product / Dosage Form
                </label>
                <input
                  id="enquiry-dosage-form"
                  type="text"
                  value={dosageForm}
                  onChange={(e) => setDosageForm(e.target.value)}
                  className="h-[46px] w-full rounded-[8px] border border-border-subtle bg-surface-subtle/50 px-3.5 font-sans text-[13.5px] text-heading focus:border-brand focus:bg-page focus:outline-none"
                />
              </div>
            </div>

            {/* Tell Us About Your Requirements (Prefilled) */}
            <div className="mt-4 flex flex-col gap-1.5 sm:mt-5">
              <label
                htmlFor="enquiry-notes"
                className="font-sans text-[13px] font-normal tracking-[-0.01em] text-brand"
              >
                Tell Us About Your Requirements
              </label>
              <textarea
                id="enquiry-notes"
                rows={5}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full resize-y rounded-[8px] border border-border-subtle bg-surface-subtle/50 p-3.5 font-sans text-[13.5px] leading-[1.5] text-heading focus:border-brand focus:bg-page focus:outline-none"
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
                className="mt-4 rounded-[8px] border border-red-200 bg-red-50 px-3.5 py-2.5 font-sans text-[13px] text-red-700"
              >
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 flex h-[48px] w-full cursor-pointer items-center justify-center rounded-[8px] bg-brand font-sans text-[14px] font-medium tracking-[-0.02em] text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Sending Enquiry..." : "Send Enquiry"}
            </button>
          </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function EnquiryModal({
  isOpen,
  selectedItems,
  onClose,
  onRemoveItem,
  onClearSelection,
}: EnquiryModalProps) {
  if (!isOpen) return null;

  return (
    <EnquiryModalBody
      selectedItems={selectedItems}
      onClose={onClose}
      onRemoveItem={onRemoveItem}
      onClearSelection={onClearSelection}
    />
  );
}
