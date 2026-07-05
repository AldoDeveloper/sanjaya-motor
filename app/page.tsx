import { Cog, Disc3, Fan, Gauge, Hammer, Phone, ShieldCheck, Truck, Wrench, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Navbar } from "@/app/components/navbar";
import { FloatingActions, Reveal } from "@/app/components/client-widgets";
import HeroSection from "./_sections/HeroSection";
import AboutSection from "./_sections/About";
import TeamsSection from "./_sections/Teams";
import ServiceSection from "./_sections/ServiceSection";
import BrandSection from "./_sections/BrandSection";
import Workflow from "./_sections/Workflow";
import Galeries from "./_sections/Galeries";
import Superiority from "./_sections/Superiority";
import Reviews from "./_sections/Reviews";
import Faq from "./_sections/Faq";
import BookingService from "./_sections/BookingService";
import Footer from "./components/footer";

const serviceItems: Array<[string, LucideIcon]> = [
  ["Service Berkala", Wrench],
  ["Overhaul Mesin", Cog],
  ["Perbaikan Transmisi", Gauge],
  ["Service Differential", Disc3],
  ["Service Hydraulic", Hammer],
  ["Perbaikan Rem", ShieldCheck],
  ["Kelistrikan", Zap],
  ["AC Dump Truck", Fan],
  ["Steering", Truck],
  ["Suspensi", Gauge],
  ["Welding & Fabrication", Hammer],
  ["Emergency Service", Phone],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "SANJAYA MOTOR",
  description:"Bengkel spesialis service, perawatan, dan perbaikan Dump Truck.",
  url: "https://sanjayamotor.co.id",
  telephone: "+62-812-3456-7890",
  email: "service@sanjayamotor.co.id",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Industri Raya No. 88",
    addressLocality: "Balikpapan",
    addressRegion: "Kalimantan Timur",
    addressCountry: "ID",
  },
  openingHours: "Mo-Sa 08:00-17:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "128",
  },
  areaServed: ["Tambang", "Konstruksi", "Perkebunan", "Logistik"],
  makesOffer: serviceItems.map(([name]) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name },
  })),
};

export default function Home() {
  return (
    <Reveal>
      <main id="home" className="min-h-screen bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white">
        
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Navbar />
        <HeroSection />
        <AboutSection />
        <TeamsSection />
        <ServiceSection />
        <BrandSection />
        <Workflow />
        <Galeries />
        <Superiority />
        <Reviews />
        <Faq />
        <BookingService/>
        <Footer/>
        <FloatingActions />
      </main>
    </Reveal>
  );
}
