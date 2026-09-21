import type { Metadata, Viewport } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/content/profile";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Aditya Katap — Full Stack Engineer, Pune", template: "%s | Aditya Katap" },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: { type: "website", locale: "en_IN", siteName: "Aditya Katap — Engineering Portfolio", title: "Aditya Katap — Full Stack Engineer", description: siteConfig.description, url: siteConfig.url },
  twitter: { card: "summary", title: "Aditya Katap — Full Stack Engineer", description: siteConfig.description },
  icons: { icon: "/portfolio/favicon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#101210", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body id="top"><a className="skip-link" href="#main">Skip to content</a><Header />{children}<Footer /></body></html>;
}
