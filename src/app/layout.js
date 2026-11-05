import { Inter, Young_Serif } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const youngSerif = Young_Serif({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-young-serif',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://www.psicologajosefina.page'),
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'lQYjnClZB5qJVt-DT3QsJ7bYoYpMsKQkTPZ4c6HdUno',
  },
  title: "Psicóloga Josefina García da Rosa | Maldonado, Punta del Este y San Carlos",
  description: "Psicóloga clínica en Maldonado, Punta del Este y San Carlos. Atención individual presencial y online. Primera entrevista sin compromiso. Agendá tu turno.",
  keywords: "psicóloga Maldonado, psicóloga Punta del Este, psicóloga San Carlos, psicología clínica, terapia individual, salud mental Uruguay, Josefina García da Rosa",
  openGraph: {
    title: "Psicóloga Josefina García da Rosa | Maldonado, Punta del Este y San Carlos",
    description: "Psicóloga clínica en Maldonado, Punta del Este y San Carlos. Atención individual presencial y online.",
    url: "https://www.psicologajosefina.page",
    siteName: "Psicóloga Josefina García da Rosa",
    locale: "es_UY",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Psicóloga Josefina García da Rosa — Psicología Clínica Integral en Maldonado, Punta del Este y San Carlos",
      },
    ],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Psychologist',
  name: 'María Josefina García da Rosa Domínguez',
  alternateName: 'Josefina García da Rosa',
  jobTitle: 'Psicóloga Clínica',
  description: "Psicóloga clínica en Maldonado, Punta del Este y San Carlos. Atención individual presencial y online.",
  url: 'https://www.psicologajosefina.page',
  image: 'https://www.psicologajosefina.page/og-image.png',
  telephone: '+59898076531',
  email: 'psicjosefinagdrd@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Maldonado',
    addressRegion: 'Maldonado',
    addressCountry: 'UY',
  },
  areaServed: [
    { '@type': 'City', name: 'Maldonado' },
    { '@type': 'City', name: 'San Carlos' },
    { '@type': 'City', name: 'Punta del Este' },
  ],
  alumniOf: [
    {
      '@type': 'CollegeOrUniversity',
      name: 'Universidad Internacional de la Rioja (UNIR)',
    },
    {
      '@type': 'CollegeOrUniversity',
      name: 'Instituto Universitario Francisco de Asís (UNIFA)',
    },
  ],
  knowsAbout: [
    'Ansiedad',
    'Depresión',
    'Terapia Individual',
    'Terapia Sistémica',
    'Orientación Vocacional',
    'Crecimiento Personal',
    'Salud Mental',
  ],
  sameAs: [process.env.SOCIAL_INSTAGRAM_URL, process.env.SOCIAL_LINKEDIN_URL].filter(Boolean),
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${youngSerif.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
