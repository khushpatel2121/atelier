import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Cursor from "@/components/Cursor";
import MotionProvider from "@/components/MotionProvider";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import "./globals.css";

// next/font downloads the font at build time and self-hosts it (no layout shift).
// `variable` exposes it as a CSS variable that our Tailwind theme picks up.
// One typeface for the whole site. No italic style is loaded, so italics can never appear.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal"],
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
      className={montserrat.variable}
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
      <body id="top" className="font-sans antialiased">
        <MotionProvider>
          <Cursor />
          <Loader />
          <Navbar />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
