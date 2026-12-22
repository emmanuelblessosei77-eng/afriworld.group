import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Global AfriWorld Trade Advisory Group (GATAG)",
    template: "%s | GATAG",
  },
  description:
    "Global AfriWorld Trade Advisory Group connects businesses, investors and institutions across Africa, the Middle East and global markets.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Global AfriWorld Trade Advisory Group (GATAG)",
    description:
      "Trade, investment and business advisory from Dubai to the world.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Global AfriWorld Trade Advisory Group",
  alternateName: "GATAG",
  email: "babeprince88@gmail.com",
  telephone: "+971582761810",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  description:
    "Dubai-based trade, investment, project management and business advisory connecting African, Middle Eastern and international markets.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <SiteHeader />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData) }}
        />
        <div id="main-content">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
