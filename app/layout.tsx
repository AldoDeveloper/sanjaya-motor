import type { Metadata } from "next";
import "./globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sanjayamotor.co.id"),
  title: {
    default: "SANJAYA MOTOR | Service & Perawatan Dump Truck",
    template: "%s | SANJAYA MOTOR",
  },
  description:
    "Bengkel spesialis service, perawatan, dan perbaikan Dump Truck untuk perusahaan tambang, konstruksi, perkebunan, logistik, dan pelanggan perorangan.",
  keywords: [
    "service dump truck",
    "bengkel dump truck",
    "overhaul mesin dump truck",
    "service hydraulic dump truck",
    "perbaikan transmisi dump truck",
    "service kelistrikan",
    "SANJAYA MOTOR",
  ],
  authors: [{ name: "SANJAYA MOTOR" }],
  creator: "SANJAYA MOTOR",
  publisher: "SANJAYA MOTOR",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://sanjayamotor.co.id",
    siteName: "SANJAYA MOTOR",
    title: "SANJAYA MOTOR | Service & Perawatan Dump Truck",
    description:
      "Solusi terpercaya service berkala, overhaul, transmisi, hydraulic, rem, suspensi, dan perawatan menyeluruh Dump Truck.",
    images: [
      {
        url: "https://res.cloudinary.com/dhtpbpb2m/image/upload/v1782793254/logo-sanjaya-motor_yav10h.png",
        width: 1200,
        height: 630,
        alt: "Dump truck di area industri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SANJAYA MOTOR | Service & Perawatan Dump Truck",
    description:
      "Bengkel spesialis Dump Truck dengan teknisi berpengalaman, diagnostik modern, dan garansi pengerjaan.",
    images: [
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  alternates: {
    canonical: "https://sanjayamotor.co.id",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
