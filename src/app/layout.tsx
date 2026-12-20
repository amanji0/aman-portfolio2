import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ShellHeader } from "@/components/ShellHeader";
import { StatusFooter } from "@/components/StatusFooter";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: `${PROFILE.name} — Developer & Creator`,
  description:
    "Final-year CS & AI student, developer, and co-founder of lotusfields.in — building AI-powered tools, RAG pipelines, and full-stack applications.",
  openGraph: {
    title: PROFILE.name,
    description:
      "Developer building AI-powered tools, RAG systems, and full-stack software. Currently building UsePDF and DocTalk.",
    type: "website",
  },
};

const themeScript = `(() => {
  try {
    const saved = localStorage.getItem('theme') || 'dark';
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(saved === 'light' ? 'light' : 'dark');
    root.style.colorScheme = saved === 'light' ? 'light' : 'dark';
  } catch (e) {}
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} dark`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://cdn.simpleicons.org" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-nav">
          Skip to content
        </a>
        <div className="window">
          <ShellHeader />
          <main id="main-content" className="content-rail">
            <div className="relative">
              {children}
              <StatusFooter />
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
