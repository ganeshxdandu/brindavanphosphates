import type { Metadata } from "next";
import {
  LegalDocumentPage,
  type LegalSection,
} from "@/components/LegalDocumentPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Bripha, a unit of Brindavan Phosphates Pvt Ltd, outlining how information collected through our website is used and protected.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    paragraphs: [
      'Welcome to the website of Bripha, a unit of Brindavan Phosphates Pvt Ltd ("Bripha," "we," "us," or "our"). We are committed to protecting your privacy and ensuring that your personal information is handled in a safe and responsible manner. This Privacy Policy outlines how we collect, use, and protect the information you provide when visiting our informational website.',
    ],
  },
  {
    id: "information-we-collect",
    number: "02",
    title: "Information We Collect",
    paragraphs: [
      "As our website is primarily informational, we limit the collection of personal data. We only collect information through the following channels:",
    ],
    bullets: [
      {
        label: "Information You Provide Directly",
        text: 'When you use our "Contact Us" or manufacturing enquiry form, we may collect personal details such as your name, email address, company name, phone number, and any other information you choose to include in your message.',
      },
      {
        label: "Information Collected Automatically (Cookies)",
        text: "We use standard cookies and similar tracking technologies to collect non-personal information about your visit. This may include your IP address, browser type, operating system, pages viewed, and the date and time of your visit.",
      },
    ],
  },
  {
    id: "how-we-use",
    number: "03",
    title: "How We Use Your Information",
    paragraphs: [
      "We use the information we collect solely for legitimate business purposes, including:",
    ],
    bullets: [
      {
        text: "To respond to your inquiries regarding our contract manufacturing services.",
      },
      {
        text: "To analyze website traffic and user behavior to improve our website's functionality and user experience.",
      },
      {
        text: "To ensure the security and proper functioning of our website.",
      },
    ],
  },
  {
    id: "data-sharing",
    number: "04",
    title: "Data Sharing and Disclosure",
    paragraphs: [
      "We do not sell, rent, or trade your personal information to third parties. We may share your information only in the following circumstances:",
    ],
    bullets: [
      {
        label: "Service Providers",
        text: "With trusted third-party vendors who assist us in operating our website or conducting our business (e.g., website hosting, form delivery), provided they agree to keep this information confidential.",
      },
      {
        label: "Legal Requirements",
        text: "When required by law, regulation, or legal process to protect the rights, property, or safety of Bripha, our users, or others.",
      },
    ],
  },
  {
    id: "international-users",
    number: "05",
    title: "International Users",
    paragraphs: [
      "Bripha is based in India. If you are accessing our website from outside India, please be aware that your information may be transferred to, stored, and processed in India. By using our website and providing your information, you consent to this transfer and processing in accordance with Indian laws.",
    ],
  },
  {
    id: "data-security",
    number: "06",
    title: "Data Security",
    paragraphs: [
      "We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, please note that no method of transmission over the Internet or electronic storage is 100% secure.",
    ],
  },
  {
    id: "your-rights",
    number: "07",
    title: "Your Rights",
    paragraphs: [
      "Depending on your jurisdiction, you may have the right to request access to, correction of, or deletion of the personal information you have submitted to us via our contact form. To exercise these rights, please contact us using the details provided below.",
    ],
  },
  {
    id: "contact-us",
    number: "08",
    title: "Contact Us",
    paragraphs: [
      "If you have any questions or concerns about this Privacy Policy, please contact us at:",
    ],
    contactCard: true,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      title="Privacy Policy"
      effectiveDate="November 24, 2026"
      sections={PRIVACY_SECTIONS}
      companionLink={{
        label: "Terms & Conditions",
        href: "/terms-and-conditions",
      }}
    />
  );
}
