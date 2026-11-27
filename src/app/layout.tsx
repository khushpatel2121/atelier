import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import "./globals.css";

// next/font downloads the font at build time and self-hosts it (no layout shift).
// `variable` exposes it as a CSS variable that our Tailwind theme picks up.
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Atelier X Architects",
  description: "Atelier X Architects: architecture and interiors.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script below adds a class to <html>
    // before React loads, so the server and client markup differ on purpose.
    <html
      lang="en"
      className={`${jost.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs before first paint: if the loader was already shown this session,
            mark <html> so CSS hides the loader and there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("atelier-loaded")==="1")document.documentElement.classList.add("loader-seen")}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <Cursor />
        <Loader />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
