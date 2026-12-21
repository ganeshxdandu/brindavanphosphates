import type { Metadata } from "next";
import {
  LegalDocumentPage,
  type LegalSection,
} from "@/components/LegalDocumentPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing access to and use of the website of Bripha, a unit of Brindavan Phosphates Pvt Ltd.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance-of-terms",
    number: "01",
    title: "Acceptance of Terms",
    paragraphs: [
      "By accessing and using this website, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our website.",
    ],
  },
  {
    id: "purpose-of-website",
    number: "02",
    title: "Purpose of the Website",
    paragraphs: [
      "This website is for general informational purposes only. It is designed to provide information about Bripha, Brindavan Phosphates Pvt Ltd, and our pharmaceutical contract manufacturing services.",
    ],
    bullets: [
      {
        label: "No Medical Advice",
        text: "Nothing on this website constitutes medical, pharmaceutical, or professional healthcare advice.",
      },
      {
        label: "No Commercial Transactions",
        text: "This website does not facilitate online sales, e-commerce, or the direct purchase of pharmaceutical products.",
      },
    ],
  },
  {
    id: "inquiries-and-services",
    number: "03",
    title: "Inquiries and Contract Manufacturing Services",
    paragraphs: [
      'Submitting an inquiry through our "Contact Us" form does not create a binding contract, client relationship, or manufacturing agreement between you and Bripha. All contract manufacturing services, agreements, pricing, and specific terms of service are negotiated and executed offline through formal written contracts.',
    ],
  },
  {
    id: "intellectual-property",
    number: "04",
    title: "Intellectual Property Rights",
    paragraphs: [
      "All content on this website, including text, graphics, logos, images, and software, is the property of Brindavan Phosphates Pvt Ltd or its content suppliers and is protected by Indian and international copyright and trademark laws. You may not reproduce, distribute, or modify any part of this website without our prior written consent.",
    ],
  },
  {
    id: "disclaimer-of-warranties",
    number: "05",
    title: "Disclaimer of Warranties",
    paragraphs: [
      "While we strive to keep the information on this website accurate and up-to-date, Bripha makes no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the website or the information, products, or services contained on the website. Your use of this website is at your own risk.",
    ],
  },
  {
    id: "limitation-of-liability",
    number: "06",
    title: "Limitation of Liability",
    paragraphs: [
      "To the fullest extent permitted by law, Bripha and Brindavan Phosphates Pvt Ltd shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising out of your access to, use of, or inability to use this website, or any errors or omissions in the content thereof.",
    ],
  },
  {
    id: "third-party-links",
    number: "07",
    title: "Third-Party Links",
    paragraphs: [
      "Our website may contain links to external websites that are not provided or maintained by Bripha. We do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites and are not responsible for their content or privacy practices.",
    ],
  },
  {
    id: "governing-law",
    number: "08",
    title: "Governing Law and Jurisdiction",
    paragraphs: [
      "These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes relating to these terms and conditions shall be subject to the exclusive jurisdiction of the courts located in Ankleshwar, Gujarat, India.",
    ],
  },
  {
    id: "changes-to-terms",
    number: "09",
    title: "Changes to These Terms",
    paragraphs: [
      "We reserve the right to modify or replace these Terms and Conditions at any time without prior notice. Any changes will be posted on this page with an updated Effective Date. Your continued use of the website after any changes constitutes acceptance of the new terms.",
    ],
  },
  {
    id: "contact-information",
    number: "10",
    title: "Contact Information",
    paragraphs: [
      "For any questions regarding these Terms and Conditions, please contact us at:",
    ],
    contactCard: true,
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentPage
      title="Terms & Conditions"
      effectiveDate="November 24, 2026"
      sections={TERMS_SECTIONS}
      companionLink={{
        label: "Privacy Policy",
        href: "/privacy-policy",
      }}
    />
  );
}
