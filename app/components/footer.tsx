import { Clock, Mail, MapPin, Phone } from "lucide-react"

const Footer: React.FC = () => {
    return (
        <footer className="bg-zinc-950 px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr_1fr]">
                <div>
                    <h2 className="text-2xl font-black">SANJAYA MOTOR</h2>
                    <p className="mt-4 max-w-md leading-7 text-zinc-400">
                        Bengkel spesialis service, perawatan, dan perbaikan Dump Truck
                        untuk operasional industri.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        {["Facebook", "Instagram", "LinkedIn"].map((item) => (
                            <a key={item} href="#" className="rounded-md border border-white/10 px-3 py-2 text-sm text-zinc-300 hover:bg-white/10">
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
                <div className="space-y-4 text-sm text-zinc-300">
                    <p className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-[#0F4CFF]" /> <span>Wanayasa, Kec. Kramatwatu, Kabupaten Serang, Banten</span></p>
                    <p className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-[#0F4CFF]" /> <span>+62 8224-6048-716</span></p>
                    <p className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-[#0F4CFF]" /> <span className="min-w-0 break-words">aldo.ratmawan9999@gmail.com</span></p>
                    <p className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-[#0F4CFF]" /> <span>Senin - Minggu, 08.00 - 17.00</span></p>
                </div>
                <div className="overflow-hidden rounded-lg border border-white/10">
                    <iframe
                        title="Google Maps SANJAYA MOTOR"
                        src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1296.202166539512!2d106.09382239010608!3d-6.043528211431531!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sid!2sid!4v1783277049097!5m2!1sid!2sid"
                        className="h-56 w-full"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
            <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-sm text-zinc-500">
                Copyright 2026 SANJAYA MOTOR. All rights reserved.
            </div>
        </footer>
    )
};

export default Footer;