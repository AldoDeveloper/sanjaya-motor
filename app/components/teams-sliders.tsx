"use client";

import Slider, { Settings } from "react-slick";
import { ChevronLeft, ChevronRight, User2, UserCircle, Wrench } from "lucide-react";
import { Button } from "./ui/button";
import { capitalize } from "@/app/lib/utils";

type level = 'senior' | 'junior' | 'middle' | 'intern';

interface SlideItem {
    id: number;
    fullname?: string;
    level?: level;
    description: string;
    image: string | null;
}

const slides: SlideItem[] = [
    {
        id: 1,
        fullname: "Sarwo Edi",
        level: "senior",
        description:
            "Tim mekanik profesional yang berpengalaman menangani perawatan, perbaikan, dan diagnosis dump truck secara tepat dan efisien.",
        image: null,
    },
    {
        id: 2,
        fullname: "Indra Ratmawan",
        level: "senior",
        description:
            "Tim mekanik profesional yang berpengalaman menangani perawatan, perbaikan, dan diagnosis dump truck secara tepat dan efisien.",
        image: null,
    },
    {
        id: 3,
        fullname: "Fernando",
        level: "middle",
        description:
            "Tim mekanik profesional yang berpengalaman menangani perawatan, perbaikan, dan diagnosis dump truck secara tepat dan efisien.",
        image: null,
    },
    {
        id: 4,
        fullname: "Rahmat Surya Fanny",
        level: "middle",
        description:
            "Tim mekanik profesional yang berpengalaman menangani perawatan, perbaikan, dan diagnosis dump truck secara tepat dan efisien.",
        image: null,
    },
    {
        id: 5,
        fullname: "Bayu Ratmawan",
        level: "middle",
        description:
            "Tim mekanik profesional yang berpengalaman menangani perawatan, perbaikan, dan diagnosis dump truck secara tepat dan efisien.",
        image: null,
    },
    {
        id: 6,
        fullname: "Muhammad Imam Qory",
        level: "middle",
        description:
            "Tim mekanik profesional yang berpengalaman menangani perawatan, perbaikan, dan diagnosis dump truck secara tepat dan efisien.",
        image: null,
    },
    {
        id: 7,
        fullname: "Rizky",
        level: "junior",
        description:
            "Tim mekanik profesional yang berpengalaman menangani perawatan, perbaikan, dan diagnosis dump truck secara tepat dan efisien.",
        image: null,
    },
    {
        id: 7,
        fullname: "Reva Mika Numa",
        level: "junior",
        description:
            "Tim mekanik profesional yang berpengalaman menangani perawatan, perbaikan, dan diagnosis dump truck secara tepat dan efisien.",
        image: null,
    },
    {
        id: 8,
        fullname: "Agus Santiqo",
        level: "junior",
        description:
            "Tim mekanik profesional yang berpengalaman menangani perawatan, perbaikan, dan diagnosis dump truck secara tepat dan efisien.",
        image: null,
    },
    {
        id: 9,  
        fullname: "Hendry Yansyah",
        level: "middle",
        description:
            "Tim mekanik profesional yang berpengalaman menangani perawatan, perbaikan, dan diagnosis dump truck secara tepat dan efisien.",
        image: null,
    },
];

function NextArrow(props: any) {
    const { onClick } = props;

    return (
        <button
            onClick={onClick}
            className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/90 dark:bg-zinc-900 p-3 shadow-lg transition hover:scale-110 hover:bg-white dark:hover:bg-zinc-700 lg:flex">
            <ChevronRight size={22} />
        </button>
    );
}

function PrevArrow(props: any) {

    const { onClick } = props;

    return (
        <button
            onClick={onClick}
            className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/90 dark:bg-zinc-900 p-3 shadow-lg transition hover:scale-110 hover:bg-white dark:hover:bg-zinc-700 p-3 lg:flex">
            <ChevronLeft size={22} />
        </button>
    );
}

export default function TeamsSlider() {
    const settings: Settings = {
        dots: false,
        infinite: true,
        speed: 700,
        autoplay: true,
        autoplaySpeed: 5000,
        arrows: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        pauseOnHover: true,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        appendDots: (dots) => (
            <div>
                <ul className="absolute bottom-5 flex w-full justify-center gap-2">
                    {dots}
                </ul>
            </div>
        ),
        customPaging: () => (
            <div className="h-3 w-3 rounded-full bg-white/50 transition hover:bg-white" />
        ),
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };


    return (
        <section className="relative overflow-hidden rounded-3xl">
            <Slider {...settings}>
                {slides.map((item) => (
                    <div key={item.id} className="px-1 sm:px-2">
                        <div className="relative w-full overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 shadow">
                            {
                                item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.fullname}
                                        loading="lazy"
                                        className="h-[250px] w-full object-cover transition-transform duration-500 hover:scale-105"
                                    />
                                ) : (
                                    <div className="h-[250px] w-full flex items-center justify-center bg-zinc-200 dark:bg-zinc-800">
                                        <UserCircle className="w-35 h-35 text-zinc-400 dark:text-zinc-500" />
                                    </div>
                                )
                            }

                            <div className="p-2 sm:p-4">
                                <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                                    {item.fullname}
                                    <div className="flex items-center gap-2">
                                        <Wrench size={16} />
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400 font-bold">
                                            {item.level && capitalize(item.level)}
                                        </p>
                                    </div>
                                </h3>

                                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                                    {item.description}
                                </p>

                                <Button className="mt-3">
                                    <div className="flex items-center gap-2">
                                        <User2 size={16} />
                                        <span>Detail</span>
                                    </div>
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
        </section>
    );
}