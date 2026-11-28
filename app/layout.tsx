import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/instrument-sans';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { org } from '@/lib/content';

export const metadata: Metadata = {
  metadataBase: new URL('https://hearthlight.org'),
  title: {
    default: `${org.name} — ${org.tagline}`,
    template: `%s · ${org.name}`,
  },
  description:
    'Hearthlight matches kids who are falling behind at school with trained volunteer tutors who stay — one afternoon a week, for as long as it takes. Free, always.',
  keywords: ['education', 'nonprofit', 'tutoring', 'mentorship', 'youth', 'Riga', 'Latvia', 'charity'],
  openGraph: {
    type: 'website',
    siteName: org.name,
    title: `${org.name} — ${org.tagline}`,
    description:
      'Free after-school tutoring and long-term mentorship for kids who could use a steady hand. One student, one tutor, one afternoon a week.',
    images: [{ url: '/images/og.jpg', width: 1200, height: 630, alt: `${org.name} volunteers and students at a shared table` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${org.name} — ${org.tagline}`,
    description: 'Free after-school tutoring and long-term mentorship, one afternoon a week.',
    images: ['/images/og.jpg'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#fbf6ee',
  colorScheme: 'light',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: org.name,
  url: 'https://hearthlight.org',
  description: org.mission,
  email: org.email,
  telephone: org.phone,
  foundingDate: String(org.founded),
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Lāčplēša iela 12',
    addressLocality: 'Riga',
    postalCode: 'LV-1011',
    addressCountry: 'LV',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
