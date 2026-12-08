import { Rubik, Source_Sans_3 } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/Chrome';
import { JsonLd } from '@/components/ui';
import { site } from '@/config/site';
import { graph, organizationLd, websiteLd } from '@/lib/jsonld';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';
import '@/styles/sections.css';
import '@/styles/mi.css';
import '@/styles/lu.css';

const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-body-face', display: 'swap' });
const poppins = Rubik({ subsets: ['latin'], variable: '--font-head', display: 'swap', weight: ['500', '600', '700'] });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'FooxTV IPTV – Best Subscription for Live TV & 4K VOD', template: '%s | FooxTV' },
  description: site.description,
  applicationName: site.name,
  manifest: '/manifest.webmanifest',
  formatDetection: { telephone: false },
  openGraph: {
    siteName: site.name,
    type: 'website',
    locale: site.ogLocale,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: 'FooxTV IPTV: 50,000+ live channels and 200,000+ VOD movies and series in 4K' }],
  },
  twitter: { card: 'summary_large_image' },
  ...verificationMeta(),
};

/** Only emit verification tags that have a real code in config/site.js. */
function verificationMeta() {
  const { google, bing, yandex } = site.verification || {};
  if (!google && !bing && !yandex) return {};
  return {
    verification: {
      ...(google ? { google } : {}),
      ...(yandex ? { yandex } : {}),
      ...(bing ? { other: { 'msvalidate.01': bing } } : {}),
    },
  };
}

export const viewport = {
  themeColor: site.themeColor,
  colorScheme: 'dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang={site.locale} className={`${sourceSans.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
                <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <JsonLd data={graph(organizationLd(), websiteLd())} />
      </body>
    </html>
  );
}
