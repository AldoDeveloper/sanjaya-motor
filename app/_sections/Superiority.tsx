'use client'

import { Card } from "../components/ui/card";
import LucideIconStr from "../components/ui/LucideIcon";
import SectionHeading from "../components/ui/SectionHeading";

interface SuperiorityProps {
    title: string;
    icon: string;
    description?: string;
}

const advantages : Array<SuperiorityProps> = [
    { title: "Teknisi Berpengalaman", icon: "Users" },
    { title: "Peralatan Modern", icon: "Gauge" },
    { title: "Sparepart Original", icon: "BadgeCheck" },
    { title: "Garansi Service", icon: "ShieldCheck" },
    { title: "Harga Kompetitif", icon: "Calculator" },
    { title: "Cepat & Tepat", icon: "Clock" },
    { title: "Pelayanan Ramah", icon: "MessageCircle" },
    { title: "Konsultasi Gratis", icon: "Phone" },
]

const Superiority: React.FC = () => {

    return (
        <section className="bg-zinc-50 px-4 py-16 dark:bg-black sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Keunggulan"
                    title="Dibangun Untuk Operasional Berat"
                />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" data-reveal>
                    {advantages.map((advantage) => (
                        <Card key={advantage.title} className="p-5 dark:bg-zinc-950">
                            <LucideIconStr name={advantage.icon} className="h-8 w-8 text-[#0F4CFF]" />
                            <h3 className="mt-4 font-black">{advantage.title}</h3>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Superiority;