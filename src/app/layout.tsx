import { Analytics } from "@vercel/analytics/next";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { siteConfig } from "@/content/site";
import { isIndexable, showDrafts, siteUrl } from "@/lib/env";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteConfig.defaultTitle, template: siteConfig.titleTemplate },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  // Pages set their own robots value in pageMetadata, which also checks isIndexable.
  robots: isIndexable ? undefined : { index: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // "dark" is the fallback until the theme script runs, and stays if scripts are blocked.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`dark ${GeistSans.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <a
            href="#main"
            className="fixed top-2 left-2 z-50 -translate-y-20 rounded-lg bg-primary-solid px-4 py-3 font-medium text-white focus:translate-y-0 print:hidden"
          >
            Skip to content
          </a>
          {showDrafts && (
            <aside className="bg-danger-text px-4 py-2 text-center text-sm font-medium text-background print:hidden">
              Draft preview is on. Drafts are visible on this build.
            </aside>
          )}
          <Header />
          <main id="main" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
        {/* The script is only served on Vercel. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
