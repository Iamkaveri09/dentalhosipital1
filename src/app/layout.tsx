import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Laasyam Dental Clinic | Best Dental Clinic in Gajularamaram, Hyderabad",
  description: "Experience premium, pain-free dental care at Laasyam Dental Clinic, Gajularamaram, Hyderabad. Expert root canals, dental implants, teeth whitening & smile design.",
  keywords: [
    "Dental Clinic in Gajularamaram",
    "Dental Clinic in Hyderabad",
    "Root Canal Treatment Hyderabad",
    "Dental Implants Hyderabad",
    "Teeth Whitening Hyderabad",
    "Best Dentist in Gajularamaram",
    "Laasyam Dental Clinic"
  ],
  authors: [{ name: "Laasyam Dental Clinic" }],
  openGraph: {
    title: "Laasyam Dental Clinic | Premium Dental Clinic in Hyderabad",
    description: "Advanced dental treatments, experienced specialists, and patient-first care at Gajularamaram, Hyderabad.",
    url: "https://laasyamdentalclinic.com",
    siteName: "Laasyam Dental Clinic",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://laasyamdentalclinic.com",
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Laasyam Dental Clinic",
  "image": "https://laasyamdentalclinic.com/logo-full.png",
  "url": "https://laasyamdentalclinic.com",
  "telephone": "+918886366668",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Opp. Pagidi Balreddy Function Hall, Gajularamaram Main Road",
    "addressLocality": "Hyderabad",
    "addressRegion": "Telangana",
    "postalCode": "500055",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 17.5188,
    "longitude": 78.4192
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "10:00",
      "closes": "21:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "10:00",
      "closes": "14:00"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased text-[#0F172A] bg-[#F8FAFC]">
        {children}
      </body>
    </html>
  );
}

