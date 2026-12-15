import { Hero } from "@/components/Hero";
import { GroupLogoStrip } from "@/components/GroupLogoStrip";
import { AboutBripha } from "@/components/AboutBripha";
import { Capabilities } from "@/components/Capabilities";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-page p-2 sm:p-2.5">
      <Hero />
      <GroupLogoStrip />
      <AboutBripha />
      <Capabilities />
    </main>
  );
}
