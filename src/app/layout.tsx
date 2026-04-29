import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AnimatedBackground from "@/components/layout/AnimatedBackground";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { ThemeProvider } from "@/components/theme-provider";
import { readPublicSiteContent } from "@/server/data-store";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7fc" },
    { media: "(prefers-color-scheme: dark)", color: "#141414" },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  try {
    const content = await readPublicSiteContent();
    const name = content.profile.name?.trim() || "Portfolio";
    const title = `${name} · Web developer`;
    const description = content.profile.bio || "Developer portfolio, projects, and contact.";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

    return {
      title: {
        default: title,
        template: `%s | ${name}`,
      },
      description,
      metadataBase: siteUrl ? new URL(siteUrl) : undefined,
      openGraph: {
        title,
        description,
        type: "website",
        siteName: name,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  } catch {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    return {
      title: {
        default: "Portfolio · Web developer",
        template: "%s | Portfolio",
      },
      description: "Developer portfolio, projects, and contact.",
      metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    };
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await readPublicSiteContent();

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="portfolio-ui-theme">
          <AnimatedBackground />
          <div id="site-header">
            <Header profile={content.profile} />
          </div>
          <div id="site-breadcrumbs">
            <Breadcrumbs />
          </div>
          <div className="flex-1">{children}</div>
          <div id="site-footer">
            <Footer profile={content.profile} socialLinks={content.socialLinks} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
