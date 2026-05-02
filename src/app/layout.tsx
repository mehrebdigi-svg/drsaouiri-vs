import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cabinet Dentaire Dr. Kaoutar Saouri | Dentiste Guercif 35100",
  description: "Cabinet Dentaire Multidisciplinaire à Guercif. Prenez rendez-vous avec Dr. SAOURI Kaoutar : Implantologie, Orthodontie, Esthétique et Soins Dentaires.",
  keywords: "Dentiste Guercif, Chirurgien dentiste Guercif 35100, Cabinet dentaire Guercif, Dr Kaoutar Saouri, soins dentaires Guercif, implantologie dentaire Maroc",
  openGraph: {
    title: "Cabinet Dentaire Dr. Kaoutar Saouri - Guercif",
    description: "Optez pour un sourire radieux au Cabinet Dentaire Multidisciplinaire Dr. Kaoutar Saouri. Implantologie, Orthodontie et blanchiment dentaire à Guercif.",
    url: "https://votre-site-web.ma", // Replace with real domain
    siteName: "Cabinet Dentaire Dr. Kaoutar Saouri",
    locale: "fr_MA",
    type: "website",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Cabinet Dentaire Multidisciplinaire Dr. Kaoutar Saouri",
  "image": "https://votre-site-web.ma/images/doctor-portrait.webp", // Replace with real domain URL
  "@id": "",
  "url": "https://votre-site-web.ma",
  "telephone": "+212535676766",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Angle Av My Hassan Rue Beni Marine. Imm Hassan Oulad Rifia",
    "addressLocality": "Guercif",
    "postalCode": "35100",
    "addressCountry": "MA"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 34.2247517,
    "longitude": -3.349895
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    "opens": "09:00",
    "closes": "18:00"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
