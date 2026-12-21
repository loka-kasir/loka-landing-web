import type { Metadata } from "next";
import { GoogleAnalytics } from '@next/third-parties/google';
import { Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";

import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import MetaPixel from "@/components/site/MetaPixel";
import SupportChat from "@/components/site/SupportChat";
import { APP_STORE_URL, getAppRequest } from '@/data/cta';
import { siteLinks } from '@/data/site/links';
import { ACCOUNTING_APP_URL } from '@/data/site/accounting';
import { COMPANION_PRODUCTS_LIVE } from '@/data/site/products';
import { siteDetails, getSiteMetadata, getHomeShareMetadata } from '@/data/siteDetails';
import { HTML_LANG, LOCALES, OG_LOCALE, localePath, type Locale } from '@/data/localized';
import { alternatesFor } from '@/lib/hreflang';

import "../globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> },
): Promise<Metadata> {
  const { locale } = await params;
  if (!(LOCALES as readonly string[]).includes(locale)) notFound();
  const active = locale as Locale;
  const meta = getSiteMetadata(active);
  const { image } = getHomeShareMetadata(active);
  const canonicalUrl = `${siteDetails.siteUrl}${localePath(active, '/')}`;

  return {
    metadataBase: new URL(siteDetails.siteUrl),
    title: meta.title,
    description: meta.description,
    applicationName: siteDetails.siteName,
    authors: [{ name: 'Kreativita Sinergi', url: 'https://www.kreativitasinergi.com' }],
    creator: 'Kreativita Sinergi',
    publisher: 'Kreativita Sinergi',
    category: 'Point of Sale Software',
    alternates: alternatesFor(active, '/'),
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonicalUrl,
      type: 'website',
      siteName: siteDetails.siteName,
      locale: OG_LOCALE[active],
      images: [{ ...image, type: 'image/jpeg' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
      },
    },
  };
}

// Structured data (JSON-LD) — membantu Google menampilkan rich result untuk
// aplikasi & organisasi. Mengikuti skema schema.org.
function buildJsonLd(locale: Locale) {
  const meta = getSiteMetadata(locale);
  const canonicalUrl = `${siteDetails.siteUrl}${localePath(locale, '/')}`;
  const websiteId = `${siteDetails.siteUrl}/#website`;
  const appId = `${siteDetails.siteUrl}/#software`;
  const publisherId = 'https://www.kreativitasinergi.com/#organization';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': appId,
        name: 'Loka Kasir',
        alternateName: 'Loka Kasir POS',
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Point of Sale',
        operatingSystem: 'Android, iOS, iPadOS, Windows, Web',
        description: meta.description,
        url: canonicalUrl,
        inLanguage: HTML_LANG[locale],
        installUrl: 'https://play.google.com/store/apps/details?id=id.lokakasir.app',
        featureList: [
          'Transaksi point of sale',
          'Manajemen stok dan multi-outlet',
          'Shift dan absensi karyawan',
          'Laporan penjualan real-time',
          'Kitchen Display System',
          'Mode offline dan sinkronisasi cloud',
        ],
        offers: [
          // Tidak ada paket gratis — hanya trial 14 hari, lalu wajib berlangganan.
          // Angkanya sama dengan harga bawaan PricingPlans (fallback `/subscription-prices`).
          {
            '@type': 'Offer',
            name: 'Paket Pro Bulanan',
            price: '59000',
            priceCurrency: 'IDR',
          },
          {
            '@type': 'Offer',
            name: 'Paket Pro Tahunan',
            price: '590000',
            priceCurrency: 'IDR',
          },
        ],
        brand: { '@type': 'Brand', name: 'Loka Kasir' },
        publisher: { '@id': publisherId },
        // Produk saudara, bukan produk yang sama — karena itu `isRelatedTo`, dan
        // BUKAN `sameAs`. `sameAs` berarti "ini entitas yang sama di alamat lain";
        // memakainya di sini akan memberi tahu mesin pencari bahwa Loka Kasir dan
        // Loka Accounting adalah satu produk, lalu menggabungkan sinyal keduanya.
        // Hanya ditulis saat produk lain tampil (COMPANION_PRODUCTS_LIVE): sebelum
        // itu alamat aplikasinya belum aktif dan mesin pencari akan menemui 404.
        ...(COMPANION_PRODUCTS_LIVE
          ? {
              isRelatedTo: {
                '@type': 'SoftwareApplication',
                name: 'Loka Kasir Accounting',
                applicationCategory: 'BusinessApplication',
                url: ACCOUNTING_APP_URL,
              },
            }
          : {}),
        sameAs: [
          siteDetails.social.instagramPage,
          siteDetails.social.youtubePage,
          'https://play.google.com/store/apps/details?id=id.lokakasir.app',
          APP_STORE_URL,
          'https://apps.microsoft.com/detail/9mxbj5l6rdp8',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: siteDetails.siteName,
        url: siteDetails.siteUrl,
        inLanguage: HTML_LANG[locale],
        publisher: { '@id': publisherId },
        about: { '@id': appId },
      },
      {
        '@type': 'Organization',
        '@id': publisherId,
        name: 'Kreativita Sinergi',
        url: 'https://www.kreativitasinergi.com',
        logo: `${siteDetails.siteUrl}/images/kreativita-logo.png`,
        email: 'halo@kreativitasinergi.com',
      },
    ],
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!(LOCALES as readonly string[]).includes(locale)) notFound();
  const active = locale as Locale;
  const links = siteLinks(active);

  return (
    <html lang={HTML_LANG[active]}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildJsonLd(active)).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body
        className={`${jakarta.variable} font-sans antialiased`}
      >
        {siteDetails.googleAnalyticsId && <GoogleAnalytics gaId={siteDetails.googleAnalyticsId} />}
        {siteDetails.metaPixelId && <MetaPixel pixelId={siteDetails.metaPixelId} />}
        <SiteHeader locale={active} />
        <main>
          {children}
        </main>
        <SiteFooter locale={active} />
        <SupportChat key={active} locale={active} links={{
          pricing: links.harga,
          register: links.register,
          login: links.login,
          download: links.download,
          guide: links.panduan,
          faq: links.faq,
          whatsapp: links.whatsapp(getAppRequest(active).whatsappMessage),
        }} />
      </body>
    </html>
  );
}
