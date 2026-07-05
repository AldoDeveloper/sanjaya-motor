import SectionHeading from "../components/ui/SectionHeading";
import Image from "next/image";

interface GalleryItem {
    label: string;
    src: string;
}

const gallerys: Array<GalleryItem> = [
    {
        label: "Perbaikan Rem",
        src: "/gallery/rem.png"
    },
    {
        label: "Service Berkala",
        src: "/gallery/berkala.png"
    },
    {
        label: "Overhaul Mesin",
        src: "/gallery/overhaul.png"
    },
    {
        label: "Perbaikan Transmisi",
        src: "/gallery/tranmisi.png"
    },
    {
        label: "Service Differential",
        src: "/gallery/differential.png"
    },
    {
        label: "Service Hydraulic",
        src: "/gallery/hydraulic.png"
    },
    {
        label: "Kelistrikan",
        src: "/gallery/kelistrikan.png"
    },
    {
        label: "AC Dump Truck",
        src: "/gallery/ac.png"
    },
    {
        label: "Steering",
        src: "/gallery/steering.png"
    },
    {
        label: "Suspensi",
        src: "/gallery/suspensi.png"
    },
    {
        label: "Welding & Fabrication",
        src: "/gallery/welding.png"
    },
];

const Galeries: React.FC = () => {

    return (
        <section id="galeri" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Galeri"
                    title="Aktivitas Bengkel & Perawatan Unit"
                />
                <div className="masonry" data-reveal>
                    {gallerys.map(({ label, src }) => (
                        <figure key={label} className="masonry-item group relative overflow-hidden rounded-lg">
                            <Image
                                src={src}
                                alt={label}
                                width={800}
                                height={900}
                                className="w-full object-cover transition duration-500 group-hover:scale-105"
                                loading="lazy"
                            />
                            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-lg font-black text-white">
                                {label}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    )
};

export default Galeries;