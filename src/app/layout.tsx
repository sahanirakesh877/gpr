import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { services, site } from "@/content/site";

const inter = localFont({ src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", display: "swap", variable: "--font-inter", weight: "100 900" });
const manrope = localFont({ src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", display: "swap", variable: "--font-manrope", weight: "200 800" });

export const metadata: Metadata = {
  metadataBase: new URL("https://probizadvisors.com.au"),
  title: { default: "GPR Accountants | Accountants & Business Advisors", template: "%s | GPR Accountants" },
  description: "Accounting, taxation and business consulting for Melbourne small and medium businesses. Based in Coburg, Victoria.",
  alternates: { canonical: "/" },
  applicationName: "GPR Accountants",
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "GPR Accountants",
    title: "GPR Accountants | Accountants & Business Advisors",
    description: "Accounting, taxation and business consulting for Melbourne businesses.",
    url: "/",
    images: [{ url: "/images/gpr-home-hero.png", alt: "Melbourne business owners meeting with an accountant" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GPR Accountants | Accountants & Business Advisors",
    description: "Accounting, taxation and business consulting for Melbourne businesses.",
    images: ["/images/gpr-home-hero.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const businessData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AccountingService",
        "@id": "https://probizadvisors.com.au/#accounting-service",
        name: site.name,
        url: "https://probizadvisors.com.au/",
        image: "https://probizadvisors.com.au/images/gpr-home-hero.png",
        logo: "https://probizadvisors.com.au/logos/logo-transparent.png",
        telephone: site.phoneHref,
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Office 8, 95 Bell Street",
          addressLocality: "Coburg",
          addressRegion: "VIC",
          postalCode: "3058",
          addressCountry: "AU",
        },
        areaServed: { "@type": "City", name: "Melbourne" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Accounting and business advisory services",
          itemListElement: services.map(service => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.short,
              url: `https://probizadvisors.com.au/services#${service.slug}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://probizadvisors.com.au/#website",
        url: "https://probizadvisors.com.au/",
        name: site.name,
        inLanguage: "en-AU",
        publisher: { "@id": "https://probizadvisors.com.au/#accounting-service" },
      },
    ],
  };
  return <html lang="en-AU"><body className={`${inter.variable} ${manrope.variable}`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }} /><SiteHeader /><main id="main">{children}</main><SiteFooter /></body></html>;
}
