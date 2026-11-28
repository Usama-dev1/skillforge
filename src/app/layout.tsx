import type { Metadata } from "next";
import { Lato, Roboto_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { FccNavbar } from "@/components/layout/FccNavbar";
import { QueryProvider } from "@/providers/QueryProvider";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Learning Project — Interactive Coding Curriculum",
  description:
    "Learn HTML, CSS, and JavaScript with Markdown-driven workshops, labs, and quizzes.",
};

// WHY: this tiny script runs before hydration so a saved light theme never
// flashes dark on reload. It only reads a fixed key, never user input.
const themeScript = `(function(){try{var t=localStorage.getItem("lp-theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${lato.variable} ${robotoMono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-gold focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <QueryProvider>
          <FccNavbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
