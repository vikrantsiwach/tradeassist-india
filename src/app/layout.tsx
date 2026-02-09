import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

const SITE_URL = 'https://tradeassistindia.vercel.app';
const SITE_NAME = 'TradeAssist India';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - Professional Trading Assistant Services for Indian Markets`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Expert trading assistance for Indian stock markets. Get real-time trading calls, market analysis, and professional guidance for NSE & BSE. SEBI registered research analyst with 80%+ accuracy.',
  keywords: [
    'trading assistant India',
    'stock market India',
    'NSE trading calls',
    'BSE trading',
    'intraday trading signals',
    'swing trading India',
    'technical analysis India',
    'SEBI registered analyst',
    'Nifty trading',
    'Bank Nifty calls',
    'Indian stock market tips',
    'trading education India',
    'portfolio management India',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    title: `${SITE_NAME} - Professional Trading Assistant Services`,
    description:
      'Expert trading assistance for Indian stock markets. Real-time calls, market analysis & professional guidance for NSE & BSE.',
    siteName: SITE_NAME,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} Trading Services`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} - Professional Trading Assistant`,
    description: 'Expert trading assistance for Indian stock markets with 80%+ accuracy',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code', // Add after Google Search Console setup
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: SITE_NAME,
    description: 'Professional trading assistant services for Indian stock markets',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og-image.jpg`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-9876543210',
      contactType: 'Customer Service',
      email: 'info@tradeassistindia.com',
      availableLanguage: ['English', 'Hindi'],
    },
    sameAs: ['https://twitter.com/tradeassistindia', 'https://t.me/tradeassistindia'],
    areaServed: 'IN',
    priceRange: '₹₹',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${SITE_URL}#services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Pricing',
        item: `${SITE_URL}#pricing`,
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
