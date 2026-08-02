import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/store/Navbar';
import Footer from '@/components/store/Footer';
import CartDrawer from '@/components/store/CartDrawer';
import AIChatWidget from '@/components/store/AIChatWidget';
import WhatsAppButton from '@/components/store/WhatsAppButton';
import { getOrganizationSchema } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL('https://zebquilwear.com'),
  title: {
    default: 'ZEBQUIL WEAR | Luxury Pakistani Couture & Fashion 2026',
    template: '%s | ZEBQUIL WEAR',
  },
  description:
    'ZEBQUIL WEAR — Pakistan\'s premier luxury fashion brand. Shop handcrafted velvet suits, raw silk kurtas, embroidered suits, lawn & cotton, stitched & unstitched collection.',
  keywords: [
    'ZEBQUIL WEAR', 'zebquil wear', 'zebquilwear.com',
    'Pakistani fashion brand', 'luxury velvet dress Pakistan',
    'embroidered suits Pakistan', 'lawn cotton suits Pakistan',
    'women velvet suit online', 'men silk kurta online Pakistan',
    'buy velvet dress online Pakistan', 'luxury unstitched suits Pakistan',
    'Pakistani designer clothes', 'haute couture Pakistan',
    'Pakistani wedding dress', 'formal wear Pakistan',
    'handcrafted footwear Pakistan', 'khussa online Pakistan',
    'online clothing store Pakistan', 'designer kurta men Pakistan',
    'women formal dresses Pakistan', 'zebquil wear shop',
  ],
  authors: [{ name: 'ZEBQUIL WEAR', url: 'https://zebquilwear.com' }],
  creator: 'ZEBQUIL WEAR',
  publisher: 'ZEBQUIL WEAR',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: ['/icon.svg'],
    apple: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: {
    canonical: 'https://zebquilwear.com',
  },
  openGraph: {
    title: 'ZEBQUIL WEAR | Luxury Pakistani Couture & Fashion',
    description:
      'World-class luxury fashion — pure velvet, raw silk, hand-embroidered suits & artisanal footwear. Free express shipping across Pakistan & worldwide.',
    url: 'https://zebquilwear.com',
    siteName: 'ZEBQUIL WEAR',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://zebquilwear.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ZEBQUIL WEAR — Luxury Pakistani Fashion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZEBQUIL WEAR | Luxury Pakistani Couture',
    description: 'Shop handcrafted velvet suits, silk kurtas, embroidered suits & more. Free express shipping.',
    images: ['https://zebquilwear.com/og-image.jpg'],
  },
  other: {
    'theme-color': '#ffffff',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = getOrganizationSchema();

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" sizes="any" />
        <link rel="shortcut icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white text-[#111111] antialiased min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <AIChatWidget />
        <WhatsAppButton />
      </body>
    </html>
  );
}
