import "@fontsource-variable/manrope";
import "@fontsource-variable/plus-jakarta-sans";
import "./utilities.css";
import "./theme.css";
import "./collection.css";
import "lenis/dist/lenis.css";
import "pannellum/build/pannellum.css";
import Store from "./store";
export const metadata = {
  icons: { icon: "/assets/logo.webp" },
  title: "INJ Calcium Booster 250 g | Nutrition & Preparation | INJ Exports",
  description:
    "Explore INJ Calcium Booster with delivery across Tiruvannamalai district. See the 250 g pack price, nutrition facts and step-by-step milk preparation guide.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body id="home">
        <Store>{children}</Store>
      </body>
    </html>
  );
}
