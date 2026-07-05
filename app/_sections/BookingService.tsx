import { BatteryCharging } from "lucide-react"
import { ButtonLink } from "../components/ui/button"
import { ContactForm } from "../components/client-widgets"

const BookingService: React.FC = () => {

    return (
        <section id="booking" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr]">
                <div className="rounded-lg bg-[#0F4CFF] p-6 text-white sm:p-12" data-reveal>
                    <BatteryCharging className="h-12 w-12" />
                    <h2 className="mt-8 max-w-3xl text-2xl font-black tracking-tight sm:text-5xl">
                        Siap Mengembalikan Performa Dump Truck Anda
                    </h2>
                    <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-50 sm:text-base sm:leading-8">
                        Jadwalkan pemeriksaan unit, konsultasikan kerusakan, atau minta
                        estimasi perawatan fleet perusahaan Anda.
                    </p>
                    <div className="mt-8 grid gap-3 sm:grid-cols-[auto_auto] sm:justify-start">
                        <ButtonLink href="#booking" variant="secondary" size="lg" className="w-full sm:w-auto">
                            Booking Sekarang
                        </ButtonLink>
                        <ButtonLink href="https://wa.me/6281234567890" variant="outline" size="lg" className="w-full sm:w-auto">
                            Hubungi Teknisi
                        </ButtonLink>
                    </div>
                </div>
                <div data-reveal>
                    <ContactForm />
                </div>
            </div>
        </section>
    )
}

export default BookingService