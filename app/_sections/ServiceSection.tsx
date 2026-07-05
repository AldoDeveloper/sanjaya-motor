'use client'
import React from "react";
import SectionHeading from "../components/ui/SectionHeading";
import { Card } from "../components/ui/card";
import LucideIconStr from "../components/ui/LucideIcon";

const serviceItems: Array<[string, string, string]> = [
  ["Service Berkala", "Wrench", "Service berkala untuk menjaga performa, keamanan, dan keandalan dump truck agar selalu siap beroperasi secara optimal."],
  ["Overhaul Mesin", "Cog", "Perbaikan menyeluruh pada mesin dump truck untuk mengembalikan performa dan efisiensi operasionalnya."],
  ["Perbaikan Transmisi", "Gauge", "Perbaikan dan pemeliharaan sistem transmisi untuk memastikan perpindahan gigi yang halus dan responsif."],
  ["Service Differential", "Disc3", "Perawatan dan perbaikan sistem differential untuk memastikan pengoperasian yang stabil dan aman."],
  ["Service Hydraulic", "Hammer", "Perawatan dan perbaikan sistem hidrolik untuk memastikan performa yang optimal."],
  ["Perbaikan Rem", "ShieldCheck", "Perbaikan dan pemeliharaan sistem pengereman untuk memastikan keselamatan dan efisiensi."],
  ["Kelistrikan", "Zap", "Perawatan dan perbaikan sistem listrik untuk memastikan semua komponen berfungsi dengan baik."],
  ["AC Dump Truck", "Fan", "Perawatan dan perbaikan sistem AC untuk memastikan kenyamanan operator."],
  ["Steering", "Truck", "Perawatan dan perbaikan sistem steering untuk memastikan kontrol yang baik."],
  ["Suspensi", "Gauge", "Perawatan dan perbaikan sistem suspensi untuk memastikan kenyamanan dan keamanan."],
  ["Welding & Fabrication", "Hammer", "Jasa las dan fabrikasi untuk perbaikan dan modifikasi struktur dump truck."],
  ["Emergency Service", "Phone", "Layanan darurat untuk menangani masalah teknis yang memerlukan penanganan segera."],
];

const ServiceSection: React.FC = () => {

    return (
        <section id="layanan" className="bg-zinc-50 px-4 py-16 dark:bg-black sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Layanan Kami"
                    title="Perawatan Menyeluruh Untuk Dump Truck"
                    description="Setiap pekerjaan diawali pemeriksaan teknis, diagnosa, estimasi, dan quality control sebelum unit diserahkan."
                />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" data-reveal>
                    {serviceItems.map(([service, iconName, description]) => (
                        <Card key={service} className="group p-5 hover:-translate-y-1 hover:border-[#0F4CFF] hover:shadow-lg dark:bg-zinc-950">
                            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-blue-50 text-[#0F4CFF] transition group-hover:bg-[#0F4CFF] group-hover:text-white dark:bg-blue-500/10">
                                <LucideIconStr name={iconName}/>
                            </div>
                            <h3 className="mt-5 text-lg font-black">{service}</h3>
                            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                                {description}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
};

export default ServiceSection;