import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { GroupLogoStrip } from "@/components/GroupLogoStrip";
import { AboutBripha } from "@/components/AboutBripha";
import { Capabilities } from "@/components/Capabilities";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { Partnerships } from "@/components/Partnerships";
import { Quality } from "@/components/Quality";
import { GroupExpertise } from "@/components/GroupExpertise";
import { Marquee } from "@/components/Marquee";
import { FacilityGallery } from "@/components/FacilityGallery";
import { ContactEnquiry } from "@/components/ContactEnquiry";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-page p-2 sm:p-2.5">
      <Hero />
      <GroupLogoStrip />
      <AboutBripha />
      <Capabilities />
      <CatalogueBrowser mode="preview" />
      <Partnerships />
      <Quality />
      <GroupExpertise />
      <Marquee />
      <FacilityGallery />
      <ContactEnquiry />
    </main>
  );
}
