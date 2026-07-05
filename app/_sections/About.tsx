'use client'

import React from "react";
import Image from "next/image";
import { LucideIcon } from "lucide-react";
import { Card } from "../components/ui/card";
import * as LucideIcons from "../components/ui/LucideIcon";

interface WhyItem {
    title: string;
    icon: LucideIcon | string;
    description: string;
};

const whyItems: WhyItem[] = [
    {
        title: "Teknisi Ahli",
        icon: "Users",
        description:
            "Teknisi ahli berpengalaman dalam perawatan, perbaikan, dan diagnosis kendaraan serta alat berat dengan mengutamakan kualitas, ketelitian, dan kepuasan pelanggan.",
    },
    {
        title: "Sparepart Berkualitas",
        icon: "BadgeCheck",
        description:
            "Kami menyediakan dan menggunakan sparepart berkualitas tinggi yang telah melalui proses seleksi untuk memastikan performa, keandalan, dan usia pakai kendaraan tetap optimal.",
    },
    {
        title: "Harga Transparan",
        icon: "Calculator",
        description:
            "Setiap estimasi biaya disampaikan secara terbuka dan mudah dipahami. Pelanggan akan mengetahui rincian jasa, sparepart, serta total biaya sebelum proses perbaikan dimulai.",
    },
    {
        title: "Garansi Service",
        icon: "ShieldCheck",
        description:
            "Setiap pekerjaan yang kami lakukan didukung dengan garansi servis sesuai syarat dan ketentuan yang berlaku. Apabila terjadi kendala yang berkaitan dengan hasil pengerjaan, kami siap melakukan pemeriksaan dan penanganan kembali.",
    },
    {
        title: "Pengerjaan Cepat",
        icon: "Clock",
        description:
            "Didukung teknisi berpengalaman dan peralatan yang memadai, kami menyelesaikan setiap pekerjaan secara efisien tanpa mengurangi standar kualitas dan keamanan.",
    },
    {
        title: "Support Perusahaan",
        icon: "Truck",
        description:
            "Kami menyediakan layanan khusus untuk perusahaan dalam pengelolaan servis dan perawatan armada Dump Truck. Dengan dukungan teknisi berpengalaman, kami membantu menjaga kendaraan tetap dalam kondisi optimal sehingga operasional bisnis berjalan lancar.",
    },
];

const AboutSection: React.FC = () => {
    return (
        <section id="tentang" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr]">
                <div data-reveal>
                    <p className={`text-2xl sm:text-4xl font-black uppercase font-playfair tracking-[0.10em] text-[#0F4CFF]`}>
                        Tentang Kami
                    </p>
                    <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">
                        Mengapa Memilih SANJAYA MOTOR?
                    </h2>
                    <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base sm:leading-8">
                        SANJAYA MOTOR merupakan bengkel profesional yang berfokus pada
                        perawatan dan perbaikan Dump Truck dengan standar industri.
                        Didukung teknisi berpengalaman serta peralatan diagnostik modern
                        untuk memastikan kendaraan selalu siap bekerja.
                    </p>
                    <div className="mt-8 overflow-hidden rounded-lg">
                        <Image
                            src="https://res.cloudinary.com/dhtpbpb2m/image/upload/v1782808023/mekanik_k1u4pk.png"
                            alt="Teknisi melakukan service kendaraan berat"
                            width={900}
                            height={620}
                            className="h-full w-full object-cover"
                        />
                    </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:pt-14" data-reveal>
                    {whyItems.map(({ title, icon: Icon, description }, idx) => (
                        <Card key={title} className="flex justify-center flex-col items-center p-5 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900">
                            {
                                typeof Icon === "string" ? (
                                    <LucideIcons.default 
                                        name={Icon} 
                                        className="h-8 w-8 text-blue-500" />
                                ) : (
                                    <Icon className="h-8 w-8 text-blue-500" />
                                )
                            }
                            <h3 className="mt-4 font-black">{title}</h3>
                            <p className="mt-2 text-sm text-center leading-6 text-zinc-600 dark:text-zinc-400">
                                {description}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
};

export default AboutSection;