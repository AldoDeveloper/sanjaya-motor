'use client'

import SectionHeading from "../components/ui/SectionHeading";

const faqs = [
  ["Apakah menerima fleet perusahaan?", "Ya. Kami melayani fleet perusahaan tambang, konstruksi, perkebunan, logistik, dan kontraktor dengan jadwal perawatan terencana."],
  ["Apakah bisa booking online?", "Bisa. Anda dapat booking melalui tombol WhatsApp atau form booking service di website ini."],
  ["Apakah tersedia emergency service?", "Tersedia untuk kondisi tertentu. Tim kami akan mengecek lokasi, jenis kerusakan, dan ketersediaan teknisi terlebih dahulu."],
  ["Apakah menggunakan sparepart original?", "Kami memprioritaskan sparepart original atau berkualitas setara sesuai kebutuhan unit dan persetujuan pelanggan."],
  ["Berapa lama pengerjaan?", "Durasi bergantung pada jenis kerusakan, ketersediaan sparepart, dan hasil diagnosa awal."],
];

const Faq: React.FC = () => {
    return (
        <section id="faq" className="bg-zinc-50 px-4 py-16 dark:bg-black sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-4xl">
                <SectionHeading eyebrow="FAQ" title="Pertanyaan Yang Sering Diajukan" />
                <div className="space-y-3" data-reveal>
                    {faqs.map(([question, answer]) => (
                        <details
                            key={question}
                            className="group rounded-lg border border-zinc-200 bg-white p-5 dark:border-white/10 dark:bg-zinc-950"
                        >
                            <summary className="cursor-pointer list-none font-black">
                                {question}
                            </summary>
                            <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-400">
                                {answer}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Faq;