"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CaretLeft,
  CaretRight,
  Check,
  MagnifyingGlass,
  Plus,
  X,
} from "@phosphor-icons/react";
import {
  CATALOGUE,
  DOSAGE_GROUPS,
  DOSAGE_GROUP_COUNTS,
  FEATURED_FORMULATIONS,
  filterCatalogue,
  type DosageGroup,
} from "@/data/catalogue";
import { CtaButton } from "./CtaButton";
import { useEnquiry } from "./EnquiryProvider";

interface CatalogueBrowserProps {
  mode: "preview" | "full";
}

const PAGE_SIZE = 10;

type PaginationItem = number | "ellipsis";

function getPaginationItems(
  currentPage: number,
  totalPages: number,
): PaginationItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }

  let left = Math.max(2, currentPage - 1);
  let right = Math.min(totalPages - 1, currentPage + 1);

  if (currentPage <= 3) {
    left = 2;
    right = 4;
  } else if (currentPage >= totalPages - 2) {
    left = totalPages - 3;
    right = totalPages - 1;
  }

  const items: PaginationItem[] = [1];

  if (left === 3) {
    items.push(2);
  } else if (left > 3) {
    items.push("ellipsis");
  }

  for (let page = left; page <= right; page += 1) {
    items.push(page);
  }

  if (right === totalPages - 2) {
    items.push(totalPages - 1);
  } else if (right < totalPages - 2) {
    items.push("ellipsis");
  }

  items.push(totalPages);
  return items;
}

export function CatalogueBrowser({ mode }: CatalogueBrowserProps) {
  const [query, setQuery] = useState("");
  const [dosageGroup, setDosageGroup] = useState<DosageGroup | "All">("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const tableTopRef = useRef<HTMLDivElement>(null);

  const { selectedItems, isSelected, toggleItem, openModal } = useEnquiry();

  const availableCategories = useMemo(() => {
    const base =
      dosageGroup === "All"
        ? CATALOGUE
        : CATALOGUE.filter((item) => item.dosageGroup === dosageGroup);
    return Array.from(new Set(base.map((item) => item.category)));
  }, [dosageGroup]);

  const isShowingFeatured = mode === "preview" && !query.trim();

  const rows = useMemo(() => {
    if (isShowingFeatured) {
      return FEATURED_FORMULATIONS;
    }
    return filterCatalogue(CATALOGUE, query, dosageGroup, categoryFilter);
  }, [isShowingFeatured, query, dosageGroup, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, rows.length);
  const visibleRows = rows.slice(startIndex, endIndex);

  const paginationItems = useMemo(
    () => getPaginationItems(safePage, totalPages),
    [safePage, totalPages],
  );

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    setCurrentPage(1);
  };

  const handleGroupChange = (nextGroup: DosageGroup | "All") => {
    setDosageGroup(nextGroup);
    setCategoryFilter("All");
    setCurrentPage(1);
  };

  const handleCategoryChange = (nextCategory: string) => {
    setCategoryFilter(nextCategory);
    setCurrentPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.min(Math.max(1, nextPage), totalPages);
    if (clamped === safePage) return;
    setCurrentPage(clamped);
    if (tableTopRef.current) {
      const rect = tableTopRef.current.getBoundingClientRect();
      if (rect.top < 16) {
        tableTopRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  };

  const resetFilters = () => {
    setQuery("");
    setDosageGroup("All");
    setCategoryFilter("All");
    setCurrentPage(1);
  };

  return (
    <section
      id={mode === "preview" ? "products" : "catalogue"}
      aria-labelledby="catalogue-heading"
      className={`mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[36px] ${
        mode === "preview"
          ? "py-16 sm:py-20 lg:py-24"
          : "pt-8 pb-20 sm:pt-12 sm:pb-24"
      }`}
    >
      {mode === "full" && (
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-sans text-[13px] font-medium tracking-[-0.01em] text-brand transition-colors hover:text-brand-hover"
          >
            <ArrowLeft size={15} weight="bold" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      )}

      {/* Header Row */}
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-8">
        <h2
          id="catalogue-heading"
          className="shrink-0 font-sans text-[30px] font-medium leading-[1.14] tracking-[-0.03em] text-heading sm:text-[36px] lg:text-[42px]"
        >
          Our Product <br className="hidden md:block" />
          <span className="text-brand">Portfolio</span>
        </h2>

        <p className="max-w-[360px] font-sans tracking-tight text-[15px] font-normal leading-[1.5] text-muted sm:max-w-[420px] sm:text-[17px] md:max-w-[340px] lg:max-w-[440px] lg:text-[20px]">
          A wide range of pharmaceutical formulations across tablets, capsules,
          liquid orals and semi-solid preparations.
        </p>
      </div>

      {/* Search & Primary Action Controls */}
      <div className="mt-8 flex flex-col gap-3.5 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Box */}
        <div className="flex h-[48px] w-full items-center justify-between gap-2 rounded-[8px] border border-border-subtle bg-page pl-3.5 pr-[5px] transition-colors focus-within:border-brand lg:w-[340px]">
          <input
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search by molecule or composition"
            aria-label="Search by molecule or composition"
            className="min-w-0 flex-1 bg-transparent font-sans text-[13px] text-heading placeholder:text-muted/65 focus:outline-none"
          />

          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              aria-label="Clear search query"
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-subtle hover:text-heading"
            >
              <X size={13} weight="bold" aria-hidden="true" />
            </button>
          )}

          <span
            aria-hidden="true"
            className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[4px] bg-brand text-white"
          >
            <MagnifyingGlass size={16} weight="bold" />
          </span>
        </div>

        {/* Action Buttons (shared CTA styling) */}
        <div className="flex flex-wrap items-center gap-3">
          <CtaButton
            href="/BRIPHA_Product_Catalogue.pdf"
            download="BRIPHA_Product_Catalogue.pdf"
            label="Download Catalogue"
            variant="inverse"
            icon="arrow-down"
            className="border border-border-subtle !shadow-none"
          />

          {mode === "preview" && (
            <CtaButton
              href="/products"
              label="Explore Catalogue"
              variant="primary"
              icon="arrow-up-right"
            />
          )}
        </div>
      </div>

      {/* Full Catalogue Filters (Dosage Group Tabs + Category Select on /products) */}
      {mode === "full" && (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter by dosage form"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={dosageGroup === "All"}
              onClick={() => handleGroupChange("All")}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-sans text-[12.5px] font-medium tracking-[-0.01em] transition-colors ${
                dosageGroup === "All"
                  ? "border-brand bg-brand text-white"
                  : "border-border-subtle bg-card-tinted text-heading hover:bg-card-hover"
              }`}
            >
              All ({CATALOGUE.length})
            </button>

            {DOSAGE_GROUPS.map((group) => {
              const active = dosageGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleGroupChange(group)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-sans text-[12.5px] font-medium tracking-[-0.01em] transition-colors ${
                    active
                      ? "border-brand bg-brand text-white"
                      : "border-border-subtle bg-card-tinted text-heading hover:bg-card-hover"
                  }`}
                >
                  {group} ({DOSAGE_GROUP_COUNTS[group]})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="category-filter"
              className="font-sans text-[12.5px] text-muted"
            >
              Category:
            </label>
            <select
              id="category-filter"
              value={categoryFilter}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="h-[36px] cursor-pointer rounded-[8px] border border-border-subtle bg-page px-3 font-sans text-[12.5px] text-heading focus:border-brand focus:outline-none"
            >
              <option value="All">All Categories</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Catalogue Table */}
      <div ref={tableTopRef} className="mt-5 scroll-mt-4">
        {/* Desktop / Tablet Header & Rows */}
        <div className="hidden sm:block">
          <div className="grid grid-cols-[minmax(0,2.2fr)_minmax(0,0.9fr)_minmax(0,1.4fr)_88px] items-center rounded-[6px] bg-brand py-3 text-white">
            <span className="pl-5 pr-3 font-sans text-[13px] font-medium tracking-[-0.01em]">
              Composition (Strength)
            </span>
            <span className="pr-3 font-sans text-[13px] font-medium tracking-[-0.01em]">
              Form
            </span>
            <span className="pr-3 font-sans text-[13px] font-medium tracking-[-0.01em]">
              Category
            </span>
            <span className="pr-5 text-center font-sans text-[13px] font-medium tracking-[-0.01em]">
              Enquiry
            </span>
          </div>

          {visibleRows.length > 0 ? (
            <div className="divide-y divide-border-subtle border-b border-border-subtle">
              {visibleRows.map((item) => {
                const selected = isSelected(item.id);
                return (
                  <div
                    key={item.id}
                    className={`grid min-h-[54px] grid-cols-[minmax(0,2.2fr)_minmax(0,0.9fr)_minmax(0,1.4fr)_88px] items-center py-2.5 transition-colors ${
                      selected ? "bg-teal-50/55" : "hover:bg-surface-subtle/70"
                    }`}
                  >
                    <div className="pl-5 pr-3 font-sans text-[13px] font-normal text-heading lg:text-[13.5px]">
                      {item.composition}
                    </div>
                    <div className="pr-3 font-sans text-[13px] font-normal text-body lg:text-[13.5px]">
                      {item.form}
                    </div>
                    <div className="pr-3 font-sans text-[13px] font-normal text-body lg:text-[13.5px]">
                      {item.category}
                    </div>
                    <div className="flex justify-center pr-5">
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-pressed={selected}
                        aria-label={
                          selected
                            ? `Remove ${item.composition} from enquiry`
                            : `Add ${item.composition} to enquiry`
                        }
                        className={`flex h-[28px] w-[28px] cursor-pointer items-center justify-center rounded-full transition-colors ${
                          selected
                            ? "bg-brand text-white"
                            : "bg-[#e4eff1] text-brand hover:bg-teal-100"
                        }`}
                      >
                        {selected ? (
                          <Check size={14} weight="bold" aria-hidden="true" />
                        ) : (
                          <Plus size={14} weight="bold" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center border-b border-border-subtle py-12 text-center">
              <p className="font-sans text-[15px] font-medium text-heading">
                No formulations matched &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-3 cursor-pointer font-sans text-[13px] font-medium text-brand underline underline-offset-4 hover:text-brand-hover"
              >
                Reset search &amp; filters
              </button>
            </div>
          )}
        </div>

        {/* Mobile List View (< sm) */}
        <div className="sm:hidden">
          <div className="flex items-center justify-between rounded-[6px] bg-brand px-4 py-2.5 text-white">
            <span className="font-sans text-[12.5px] font-medium tracking-[-0.01em]">
              Composition &amp; Dosage
            </span>
            <span className="font-sans text-[12.5px] font-medium tracking-[-0.01em]">
              Enquiry
            </span>
          </div>

          {visibleRows.length > 0 ? (
            <div className="divide-y divide-border-subtle border-b border-border-subtle">
              {visibleRows.map((item) => {
                const selected = isSelected(item.id);
                return (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between gap-3 px-2 py-3.5 transition-colors ${
                      selected ? "bg-teal-50/55" : ""
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-sans text-[13.5px] font-normal leading-[1.35] text-heading">
                        {item.composition}
                      </p>
                      <p className="mt-1 font-sans text-[12px] text-muted">
                        <span>{item.form}</span>
                        <span className="mx-1.5 text-border-strong">·</span>
                        <span>{item.category}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-pressed={selected}
                      aria-label={
                        selected
                          ? `Remove ${item.composition} from enquiry`
                          : `Add ${item.composition} to enquiry`
                      }
                      className={`flex h-[32px] w-[32px] shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors ${
                        selected
                          ? "bg-brand text-white"
                          : "bg-[#e4eff1] text-brand"
                      }`}
                    >
                      {selected ? (
                        <Check size={15} weight="bold" aria-hidden="true" />
                      ) : (
                        <Plus size={15} weight="bold" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center border-b border-border-subtle py-10 text-center">
              <p className="font-sans text-[14px] font-medium text-heading">
                No formulations matched &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2.5 cursor-pointer font-sans text-[12.5px] font-medium text-brand underline underline-offset-4"
              >
                Reset search &amp; filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Count Caption & Pagination Controls */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="font-sans text-[12px] text-muted/85">
            {isShowingFeatured ? (
              <>
                Showing {rows.length} of {CATALOGUE.length} formulations
              </>
            ) : rows.length > 0 ? (
              <>
                Showing {startIndex + 1}&ndash;{endIndex} of {rows.length}{" "}
                formulations
                {rows.length < CATALOGUE.length &&
                  ` (${CATALOGUE.length} total)`}
              </>
            ) : (
              <>Showing 0 of {CATALOGUE.length} formulations</>
            )}
          </p>

          {mode === "preview" && query.trim() && rows.length > 0 && (
            <Link
              href="/products"
              className="font-sans text-[12px] font-medium text-brand hover:underline"
            >
              Browse full {CATALOGUE.length}-item catalogue &rarr;
            </Link>
          )}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Catalogue pagination"
            className="flex items-center justify-between gap-1.5 sm:justify-end"
          >
            <button
              type="button"
              onClick={() => handlePageChange(safePage - 1)}
              disabled={safePage === 1}
              aria-label="Previous page"
              className="inline-flex h-[34px] cursor-pointer items-center gap-1 rounded-[8px] border border-border-subtle bg-page px-2.5 font-sans text-[12.5px] font-medium text-heading transition-colors hover:bg-card-hover disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-page"
            >
              <CaretLeft size={14} weight="bold" aria-hidden="true" />
              <span>Prev</span>
            </button>

            <span className="px-2 font-sans text-[12.5px] font-medium text-muted sm:hidden">
              Page {safePage} of {totalPages}
            </span>

            <div className="hidden items-center gap-1 sm:flex">
              {paginationItems.map((item, idx) => {
                if (item === "ellipsis") {
                  return (
                    <span
                      key={`ellipsis-${idx}`}
                      aria-hidden="true"
                      className="flex h-[34px] w-[28px] items-center justify-center font-sans text-[12.5px] text-muted"
                    >
                      &hellip;
                    </span>
                  );
                }

                const active = item === safePage;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handlePageChange(item)}
                    aria-label={`Go to page ${item}`}
                    aria-current={active ? "page" : undefined}
                    className={`flex h-[34px] min-w-[34px] cursor-pointer items-center justify-center rounded-[8px] border px-2 font-sans text-[12.5px] font-medium transition-colors ${
                      active
                        ? "border-brand bg-brand text-white"
                        : "border-border-subtle bg-page text-heading hover:bg-card-hover"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handlePageChange(safePage + 1)}
              disabled={safePage === totalPages}
              aria-label="Next page"
              className="inline-flex h-[34px] cursor-pointer items-center gap-1 rounded-[8px] border border-border-subtle bg-page px-2.5 font-sans text-[12.5px] font-medium text-heading transition-colors hover:bg-card-hover disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-page"
            >
              <span>Next</span>
              <CaretRight size={14} weight="bold" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>

      {/* Conditional Teal Selection Bar — appears ONLY when >= 1 formulation is selected */}
      {selectedItems.length > 0 && (
        <div
          role="region"
          aria-live="polite"
          aria-label="Selected formulations summary"
          className="sticky bottom-4 z-30 mt-7 flex animate-[fadeInUp_240ms_ease-out] flex-col gap-4 rounded-[10px] bg-brand px-5 py-4 text-white shadow-[var(--shadow-cta)] sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          <div>
            <p className="font-sans text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white sm:text-[20px]">
              {selectedItems.length} Formulation
              {selectedItems.length === 1 ? "" : "s"} Selected
            </p>
            <p className="mt-0.5 font-sans text-[12px] font-normal text-on-dark-muted sm:text-[13px]">
              Added to your manufacturing enquiry
            </p>
          </div>

          <CtaButton
            onClick={openModal}
            label="Review Enquiry"
            variant="inverse"
            icon="arrow-right"
            className="!shadow-none"
          />
        </div>
      )}
    </section>
  );
}
