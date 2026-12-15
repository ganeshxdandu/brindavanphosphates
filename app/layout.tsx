import type { Metadata } from "next";
import { Suspense } from "react";
import { calSans, playfairDisplay } from "./fonts";
import { EnquiryProvider } from "@/components/EnquiryProvider";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { ScrollManager } from "@/components/ScrollManager";
import "./globals.css";

export const metadata: Metadata = {
  title: "BRIPHA — Global Trust Through Local Excellence",
  description:
    "Pharmaceutical contract manufacturing supported by established quality systems, regulatory discipline and dedicated production facilities.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${calSans.variable} ${playfairDisplay.variable} min-h-full antialiased`}
    >
      <body className="min-h-full bg-page font-sans text-body">
        <LenisProvider>
          <EnquiryProvider>
            <Suspense fallback={null}>
              <ScrollManager />
            </Suspense>
            {children}
            <Footer />
          </EnquiryProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
