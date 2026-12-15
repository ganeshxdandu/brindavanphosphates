import Link from "next/link";
import { ArrowLeft, ArrowUpRight, EnvelopeSimple, MapPin } from "@phosphor-icons/react/dist/ssr";
import { Navbar } from "./Navbar";

export interface LegalBullet {
  label?: string;
  text: string;
}

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: LegalBullet[];
  contactCard?: boolean;
}

interface LegalDocumentPageProps {
  title: string;
  effectiveDate: string;
  sections: LegalSection[];
  companionLink: {
    label: string;
    href: string;
  };
}

export function LegalDocumentPage({
  title,
  effectiveDate,
  sections,
  companionLink,
}: LegalDocumentPageProps) {
  return (
    <main className="min-h-screen w-full bg-page">
      <div className="mx-auto w-full max-w-[1440px]">
        <Navbar variant="minimal" />
      </div>

      {/* Page Header */}
      <header className="border-b border-border-subtle">
        <div className="mx-auto w-full max-w-[1440px] px-4 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12 lg:px-[36px]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-sans text-[13px] font-medium tracking-[-0.01em] text-brand transition-colors hover:text-brand-hover"
          >
            <ArrowLeft size={14} weight="bold" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <p className="mt-6 font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-muted">
            Legal &amp; Compliance
          </p>

          <div className="mt-2.5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h1 className="font-sans text-[34px] font-medium leading-[1.08] tracking-[-0.03em] text-heading sm:text-[46px] lg:text-[52px]">
              {title}
            </h1>

            <p className="font-sans text-[13.5px] font-normal tracking-[-0.01em] text-muted">
              Effective Date:{" "}
              <span className="font-medium text-heading">{effectiveDate}</span>
            </p>
          </div>
        </div>
      </header>

      {/* Two-Column Editorial Reading Layout */}
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-[36px] lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Table of Contents & Legal Entity Block */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted/80">
                On This Page
              </p>

              <nav aria-label="Document sections" className="mt-4">
                <ol className="space-y-2 border-l border-border-subtle pl-4">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-2.5 py-0.5 font-sans text-[13.5px] tracking-[-0.01em] text-muted transition-colors hover:text-brand"
                      >
                        <span className="text-[11.5px] font-medium text-brand/70 group-hover:text-brand">
                          {section.number}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="mt-8 rounded-[12px] border border-border-subtle bg-[#f7fafb] p-5">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-muted/80">
                  Registered Unit
                </p>
                <p className="mt-2 font-sans text-[14px] font-medium tracking-[-0.015em] text-heading">
                  Bripha (A Unit of Brindavan Phosphates Pvt Ltd)
                </p>
                <p className="mt-2 flex items-start gap-2 font-sans text-[13px] leading-[1.5] text-muted">
                  <MapPin
                    size={15}
                    weight="regular"
                    className="mt-0.5 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>
                    3531/2, GIDC Estate, Panoli, Ankleshwar, Gujarat 394116,
                    India
                  </span>
                </p>
                <a
                  href="mailto:legal@bripha.in"
                  className="mt-2.5 inline-flex items-center gap-2 font-sans text-[13px] font-medium text-brand transition-colors hover:text-brand-hover"
                >
                  <EnvelopeSimple
                    size={15}
                    weight="regular"
                    aria-hidden="true"
                  />
                  <span>legal@bripha.in</span>
                </a>
              </div>

              <div className="mt-4">
                <Link
                  href={companionLink.href}
                  className="group inline-flex items-center gap-1.5 font-sans text-[13.5px] font-medium tracking-[-0.01em] text-brand transition-colors hover:text-brand-hover"
                >
                  <span>Read {companionLink.label}</span>
                  <ArrowUpRight
                    size={14}
                    weight="bold"
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Document Sections */}
          <div className="max-w-[760px] space-y-10 lg:col-span-8">
            {sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className={`scroll-mt-24 ${
                  idx > 0 ? "border-t border-border-subtle/80 pt-8 sm:pt-10" : ""
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-sans text-[12px] font-medium tracking-[0.06em] text-brand">
                    {section.number}
                  </span>
                  <h2
                    id={`${section.id}-heading`}
                    className="font-sans text-[20px] font-medium leading-[1.25] tracking-[-0.025em] text-heading sm:text-[23px]"
                  >
                    {section.title}
                  </h2>
                </div>

                {section.paragraphs && (
                  <div className="mt-4 space-y-3.5 pl-0 sm:pl-7">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="font-sans text-[15px] font-normal leading-[1.68] tracking-[-0.005em] text-body"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}

                {section.bullets && (
                  <ul className="mt-4 space-y-3 pl-0 sm:pl-7">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="relative pl-5 font-sans text-[15px] font-normal leading-[1.65] tracking-[-0.005em] text-body before:absolute before:left-0 before:top-[0.62em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand/70"
                      >
                        {bullet.label && (
                          <span className="font-medium text-heading">
                            {bullet.label}:{" "}
                          </span>
                        )}
                        {bullet.text}
                      </li>
                    ))}
                  </ul>
                )}

                {section.contactCard && (
                  <div className="mt-4 sm:pl-7">
                    <dl className="divide-y divide-border-subtle/80 rounded-[12px] border border-border-subtle bg-[#f7fafb]">
                      <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4">
                        <dt className="font-sans text-[13px] font-medium text-muted">
                          Company
                        </dt>
                        <dd className="font-sans text-[14px] text-heading sm:col-span-2">
                          Bripha (A Unit of Brindavan Phosphates Pvt Ltd)
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4">
                        <dt className="font-sans text-[13px] font-medium text-muted">
                          Address
                        </dt>
                        <dd className="font-sans text-[14px] text-heading sm:col-span-2">
                          3531/2, GIDC Estate, Panoli, Ankleshwar, Gujarat
                          394116, India
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4">
                        <dt className="font-sans text-[13px] font-medium text-muted">
                          Email
                        </dt>
                        <dd className="font-sans text-[14px] sm:col-span-2">
                          <a
                            href="mailto:legal@bripha.in"
                            className="font-medium text-brand hover:underline"
                          >
                            legal@bripha.in
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
