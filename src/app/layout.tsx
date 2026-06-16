import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://boatech.co.uk"),
  title: "BOA TECH LIMITED | Digital Transformation & Technology Solutions",
  description: "BOA TECH LIMITED delivers cutting-edge digital solutions, software development, cloud infrastructure, cybersecurity, AI, and business transformation services. UK-based technology consultancy.",
  keywords: "technology consultancy, software development, cloud solutions, cybersecurity, AI, digital transformation, UK technology company, BOA TECH",
  authors: [{ name: "BOA TECH LIMITED" }],
  creator: "BOA TECH LIMITED",
  publisher: "BOA TECH LIMITED",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://boatech.co.uk",
    siteName: "BOA TECH LIMITED",
    title: "BOA TECH LIMITED | Transforming Businesses Through Innovative Technology",
    description: "UK-based technology consultancy delivering software development, cloud infrastructure, cybersecurity, AI solutions, and digital transformation services.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "BOA TECH LIMITED" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BOA TECH LIMITED | Digital Transformation & Technology Solutions",
    description: "UK-based technology consultancy delivering cutting-edge digital solutions.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "BOA TECH LIMITED",
              "url": "https://boatech.co.uk",
              "logo": "https://boatech.co.uk/logo.png",
              "description": "UK-based technology consultancy delivering software development, cloud, cybersecurity, AI solutions.",
              "address": { "@type": "PostalAddress", "addressLocality": "London", "addressCountry": "GB" },
              "contactPoint": { "@type": "ContactPoint", "email": "info@boatech.co.uk", "contactType": "customer service" },
            })
          }}
        />
      </head>
      <body className="antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
