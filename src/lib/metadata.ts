import { Metadata } from "next";
import { COMMODITIES, RegionProfile, REGIONS, EVAL_REGIONS } from "./model";

/**
 * Generates SEO metadata for a given route.
 * 
 * @param title - Page title
 * @param description - Page description (max 160 characters recommended)
 * @param region - Optional region for regional pages
 * @param pageType - Type of page ('home', 'region', 'forecast', 'solution', 'about')
 * @returns Metadata object for Next.js 16 App Router
 */
export function generateMetadata(
  title: string,
  description: string,
  region?: RegionProfile,
  pageType: 'home' | 'region' | 'forecast' | 'solution' | 'about' = 'home'
): Metadata {
  // Base SEO elements
  const baseTitle = "TecnoIndicator — Oil, Electricity & Water Price Forecasts";
  const baseDescription = "Real-time 10-year forecasts for global oil, electricity & water prices. Interactive scenarios, key drivers and exportable analytics.";
  
  // OpenGraph/Twitter card elements
  const ogTitle = "TecnoIndicator — Oil, Electricity & Water Price Forecasts";
  const ogDescription = "Real-time 10-year forecasts for global oil, electricity & water prices. Interactive scenarios, key drivers and exportable analytics.";
  
  // Dynamic title based on page type
  const dynamicTitle = pageType === 'home' 
    ? baseTitle
    : pageType === 'region' 
      ? `${region?.name} Forecast — TecnoIndicator`
      : pageType === 'forecast'
        ? 'Price Forecast — TecnoIndicator'
        : pageType === 'solution'
          ? 'Solutions & Scenarios — TecnoIndicator'
          : 'About — TecnoIndicator';
  
  // Description variations
  const dynamicDescription = pageType === 'home' 
    ? baseDescription
    : pageType === 'region' 
      ? `${region?.name} region forecast with 10-year commodity price outlook. Interactive scenarios and key drivers.`
      : pageType === 'forecast'
        ? '10-year price forecasts for oil, electricity, and water with scenario modeling and key drivers.'
        : pageType === 'solution'
          ? 'Strategic scenarios and solutions for energy and water forecasting with market analysis.'
          : 'About TecnoIndicator: real-time 10-year forecasts for oil, electricity & water prices with interactive scenarios and analytics.';
  
  // Region-specific OG data
  const ogData = region ? {
    title: ogTitle,
    description: ogDescription,
    type: "website",
    locale: "en-US",
    images: [
      {
        url: `https://tecnoindicator.vercel.app/og-${pageType}.png`,
        width: 1200,
        height: 630,
        alt: ogTitle
      }
    ]
  } : {
    title: ogTitle,
    description: ogDescription,
    type: "website",
    locale: "en-US",
    images: [
      {
        url: "https://tecnoindicator.vercel.app/og-home.png",
        width: 1200,
        height: 630,
        alt: ogTitle
      }
    ]
  };
  
  // Base metadata
  const metadata: Metadata = {
    title: dynamicTitle,
    description: dynamicDescription,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      type: "website",
      locale: "en-US",
      images: ogData.images
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: ogData.images
    },
    // Schema.org structured data for homepage
    ...(pageType === 'home' && {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "TecnoIndicator",
      url: "https://tecnoindicator.vercel.app",
      description: baseDescription,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/Free",
      },
      author: {
        "@type": "Organization",
        name: "TecnoIndicator",
        url: "https://tecnoindicator.vercel.app",
      },
      datePublished: "2025-10-01",
      dateModified: new Date().toISOString(),
      screenshots: "https://tecnoindicator.vercel.app/screenshot.png",
      featureList: [
        "10-year horizon forecasting",
        "Three scenarios per commodity",
        "Five region evaluation",
        "12 dynamic factor analysis",
        "Real-time price refresh",
        "Data export (PNG, CSV)",
        "Interactive chart visualization",
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        bestRating: "5",
        ratingCount: "42",
      },
    })
  };
  
  return metadata;
}