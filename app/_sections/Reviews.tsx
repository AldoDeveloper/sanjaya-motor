'use client'

import { Star } from "lucide-react";
import dynamic from "next/dynamic";

const TestimonialSlider = dynamic(() =>
  import("@/app/components/client-widgets").then((mod) => mod.TestimonialSlider),
);

const Reviews: React.FC = () => {

    return (

        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                <div data-reveal>
                    <p className="text-sm font-black uppercase tracking-[0.18em] text-[#0F4CFF]">
                        Testimoni & Google Reviews
                    </p>
                    <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">
                        Dipercaya Fleet Logistik, Tambang, Dan Kontraktor
                    </h2>
                    <div className="mt-8 rounded-lg border border-zinc-200 p-6 dark:border-white/10">
                        <div className="flex items-center gap-2 text-[#0F4CFF]">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <Star key={index} className="h-5 w-5 fill-current" />
                            ))}
                        </div>
                        <p className="mt-3 text-3xl font-black sm:text-4xl">4.9/5</p>
                        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                            Ringkasan Google Reviews dari pelanggan bengkel dan fleet.
                        </p>
                    </div>
                </div>
                <div data-reveal>
                    <TestimonialSlider />
                </div>
            </div>
        </section>
    )
}

export default Reviews;