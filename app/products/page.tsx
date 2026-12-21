import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";

export const metadata: Metadata = {
  title: "Product Catalogue (288 Formulations)",
  description:
    "Explore BRIPHA's complete 288 pharmaceutical formulations across Tablets, Capsules, Liquid Orals, and Semisolids for contract manufacturing.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Product Catalogue (288 Formulations) | BRIPHA",
    description:
      "Explore BRIPHA's complete 288 pharmaceutical formulations across Tablets, Capsules, Liquid Orals, and Semisolids.",
    url: "/products",
  },
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen w-full bg-page">
      <div className="mx-auto w-full max-w-[1440px]">
        <Navbar variant="minimal" />
      </div>
      <CatalogueBrowser mode="full" />
    </main>
  );
}
