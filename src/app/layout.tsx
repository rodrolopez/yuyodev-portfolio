import type { Metadata } from "next";
import { Geist, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import "./yuyodev.css";
import Header from "@/components/Header"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const display = Bricolage_Grotesque({
  variable: "--font-yuyo-display",
  subsets: ["latin"],
  weight: "variable",
});

const siteUrl = 'https://yuyodev.com.ar';
const title = 'YuyoDev | Desarrollo de software en San Juan';
const description = 'Estudio de software en San Juan, Argentina. Desarrollamos sitios web, sistemas a medida, automatizaciones e integraciones para negocios.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: 'YuyoDev',
  openGraph: {
    type: 'website', locale: 'es_AR', siteName: 'YuyoDev',
    title, description, url: '/',
    images: [{ url: '/social-yuyodev.png', width: 1200, height: 630, alt: 'YuyoDev — Estudio de software en San Juan, Argentina' }],
  },
  twitter: {
    card: 'summary_large_image', title, description,
    images: ['/social-yuyodev.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'YuyoDev',
    url: siteUrl,
    logo: `${siteUrl}/yuyodev-logo.png`,
    description,
    email: 'contacto@yuyodev.com.ar',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'San Juan',
      addressRegion: 'San Juan',
      addressCountry: 'AR',
    },
  };

  return (
    <html lang="es-AR" className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Resolve the palette before the first paint. No private data is read. */}
        <script dangerouslySetInnerHTML={{ __html: `(() => {
          const key = 'yuyodev-theme';
          const media = window.matchMedia('(prefers-color-scheme: dark)');
          const saved = () => { try { return localStorage.getItem(key); } catch { return null; } };
          const apply = () => {
            const value = saved();
            document.documentElement.dataset.theme = value === 'light' || value === 'dark' ? value : media.matches ? 'dark' : 'light';
            window.dispatchEvent(new Event('yuyodev:theme'));
          };
          apply();
          media.addEventListener('change', () => { if (!saved()) apply(); });
          window.addEventListener('storage', event => { if (event.key === key || event.key === null) apply(); });
        })();` }} />
        {/* Inyectamos el JSON-LD de forma segura en el Head del documento */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className={`${geistSans.className} ${display.variable} min-h-full flex flex-col`}>
        <Header />
        {children}
      </body>
    </html>
  );
}