import SectionHeading from "../components/ui/SectionHeading";
import Image from "next/image";

const brands = [
    {
        brand_name: "Hino",
        logo: "/hino.png"
    },
    {
        brand_name: "Mitsubishi Fuso",
        logo: "/mitsubishi.png"
    },
    {
        brand_name: "Isuzu",
        logo: "/isuzu.png"
    },
    {
        brand_name: "UD Trucks",
        logo: "/ud.png"
    },
    {
        brand_name: "Mercedes-Benz Truck",
        logo: "/merci.png"
    },
    {
        brand_name: "Scania",
        logo: "/scania.png"
    },
    {
        brand_name: "Volvo Truck",
        logo: "/volvo.png"
    },
]

const BrandSection: React.FC = () => {

    return (
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Merek Kendaraan"
                    title="Melayani Semua Merek Dump Truck"
                />
                <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4" data-reveal>
                    {brands.map((brand) => (
                        <div
                            key={brand.brand_name}
                            className="flex min-h-20 items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 text-center text-sm font-black shadow-sm dark:border-white/10 dark:bg-zinc-900 sm:min-h-24 xl:min-h-28"
                        >
                            <div className="space-y-3 p-2">
                                <Image
                                    alt={brand.brand_name}
                                    width={100}
                                    height={100}
                                    src={`${brand.logo}`}
                                />

                                {/* <p className="text-center">{brand.brand_name}</p> */}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default BrandSection;