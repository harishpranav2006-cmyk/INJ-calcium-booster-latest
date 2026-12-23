import Analytics from "./campaign/Analytics";
import "./campaign/consent.css";
import {
  Plus_Jakarta_Sans,
  Baloo_Thambi_2,
  Noto_Sans_Tamil,
} from "next/font/google";
import "./utilities.css";
import "./theme.css";
import "./collection.css";
import "./site-frame.css";
import "lenis/dist/lenis.css";
import "pannellum/build/pannellum.css";
import Store from "./store";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const tamilDisplay = Baloo_Thambi_2({
  subsets: ["tamil", "latin"],
  display: "swap",
  adjustFontFallback: false,
  variable: "--font-tamil-display",
});

const tamilBody = Noto_Sans_Tamil({
  subsets: ["tamil", "latin"],
  display: "swap",
  adjustFontFallback: false,
  variable: "--font-tamil",
});

export const metadata = {
  icons: { icon: "/assets/logo.webp" },
  title: "INJ Calcium Booster 250 g | Nutrition & Preparation | INJ Exports",
  description:
    "Explore INJ Calcium Booster with delivery across Tiruvannamalai district. See the 250 g pack price, nutrition facts and step-by-step milk preparation guide.",
};
export default function Layout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${tamilDisplay.variable} ${tamilBody.variable}`}
    >
      <body id="home" suppressHydrationWarning>
        <Store>{children}</Store>
        <Analytics />
      </body>
    </html>
  );
}
