import { Playfair_Display } from "next/font/google";
import localFont from "next/font/local";

/**
 * Official Cal Sans variable font (v2.020 from github.com/calcom/sans).
 * Supports continuous weight (400–700), optical size (opsz 8–45),
 * and geometric form (GEOM 0–100, configured to 50 in globals.css).
 */
export const calSans = localFont({
  src: "./fonts/CalSansVF.woff2",
  variable: "--font-cal-sans",
  weight: "400 700",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
});

export const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600"],
  display: "swap",
});
