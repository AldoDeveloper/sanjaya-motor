'use client';

import React from "react";
import Image from "next/image";
import { CalendarCheck, CheckCircle2, Phone, Truck } from "lucide-react";
import { ButtonLink } from "../components/ui/button";
import { AnimatedCounter } from "../components/client-widgets";

const HeroSection: React.FC = () => {

    return (
        <section className="relative min-h-[640px] overflow-hidden pt-20 text-white sm:min-h-[720px] sm:pt-28">
            <Image
                src={"https://res.cloudinary.com/dhtpbpb2m/image/upload/v1782798638/cover.logo_xrewdj.png"}
                alt="Dump truck sedang diservis di bengkel modern"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/30" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(15,76,255,0.35),transparent_45%)]" />
            <div className="relative mx-auto grid max-w-7xl gap-8 px-4 pb-12 pt-12 sm:gap-12 sm:px-6 sm:pb-14 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
                <div className="max-w-3xl" data-reveal>
                    <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur sm:mb-6 sm:text-sm">
                        <Truck className="h-4 w-4 text-blue-300" />
                        Bengkel Spesialis Dump Truck
                    </div>
                    <h1 className={`max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-5xl lg:text-7xl`}>
                        Solusi Terpercaya Service & Perawatan Dump Truck
                    </h1>
                    <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-200 sm:mt-6 sm:text-lg sm:leading-8">
                        Kami melayani service berkala, overhaul mesin, perbaikan transmisi,
                        kelistrikan, hydraulic, rem, suspensi, dan perawatan menyeluruh
                        untuk berbagai merek Dump Truck.
                    </p>
                    <div className="mt-7 grid gap-3 sm:mt-8 sm:grid-cols-[auto_auto] sm:justify-start">
                        <ButtonLink href="https://wa.me/+6282246048716" size="lg" className="w-full sm:w-auto">
                            <Phone className="h-5 w-5" />
                            Hubungi Kami
                        </ButtonLink>
                        <ButtonLink href="#booking" size="lg" variant="outline" className="w-full sm:w-auto">
                            <CalendarCheck className="h-5 w-5" />
                            Booking Service
                        </ButtonLink>
                    </div>
                </div>

                <div className="grid content-end gap-3 sm:grid-cols-2 sm:gap-4" data-reveal>
                    {[
                        ["20", "+", "Tahun Pengalaman"],
                        ["1508", "+", "Unit Sudah Ditangani"],
                        ["0", "", "Teknisi Bersertifikat"],
                        ["0", "", "Garansi Pengerjaan"],
                    ].map(([value, suffix, label]) => (
                        <div
                            key={label}
                            className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur sm:p-5"
                        >
                            <p className="text-2xl font-black sm:text-3xl">
                                {Number(value) > 0 ? (
                                    <AnimatedCounter value={Number(value)} suffix={suffix} />
                                ) : (
                                    <CheckCircle2 className="h-9 w-9 text-blue-300" />
                                )}
                            </p>
                            <p className="mt-2 text-sm font-semibold text-zinc-200">{label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
};

export default HeroSection;