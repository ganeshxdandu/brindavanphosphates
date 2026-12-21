export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://bripha.in";

export const SITE_NAME = "BRIPHA";
export const LEGAL_ENTITY_NAME = "Brindavan Phosphates Pvt. Ltd.";
export const DEFAULT_TITLE =
  "BRIPHA — Pharmaceutical Contract Manufacturing | Global Trust Through Local Excellence";
export const DEFAULT_DESCRIPTION =
  "WHO-GMP & Revised Schedule M Aligned pharmaceutical contract manufacturing in Panoli GIDC, Gujarat. High-volume production across 288 formulations including tablets, capsules, liquid orals, and semisolids.";
export const DEFAULT_OG_IMAGE = "/hero/bripha_hero_01.webp";

export const SITE_KEYWORDS = [
  "BRIPHA",
  "Brindavan Phosphates Pvt Ltd",
  "pharmaceutical contract manufacturing",
  "third party pharma manufacturing India",
  "Panoli GIDC pharmaceutical manufacturer",
  "Gujarat contract manufacturing pharma",
  "tablets capsules oral liquids semisolids manufacturer",
  "WHO-GMP Revised Schedule M aligned",
  "State FDA Form 25 Form 28",
  "Brindavan Kamadhenu Group",
];

/**
 * Organization & manufacturing facility JSON-LD structured data.
 */
export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        legalName: LEGAL_ENTITY_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/bripha.svg`,
        email: "contact@bripha.in",
        foundingDate: "1993",
        description: DEFAULT_DESCRIPTION,
        parentOrganization: {
          "@type": "Organization",
          name: "Brindavan-Kamadhenu Group",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Panoli GIDC",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "contact@bripha.in",
          availableLanguage: ["English", "Hindi", "Gujarati"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}
