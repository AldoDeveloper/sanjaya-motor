import { Card } from "../components/ui/card";
import LucideIconStr from "../components/ui/LucideIcon";
import SectionHeading from "../components/ui/SectionHeading";

interface WorkflowProps{
    title: string;
    description?: string;
    icon: string;
}

const workflows : Array<WorkflowProps> = [
    { title: "Booking", icon: "CalendarCheck", description: "Pelanggan dapat melakukan booking service melalui website atau WhatsApp untuk memastikan ketersediaan teknisi dan jadwal service." },
    { title: "Pemeriksaan", icon: "FileSearch", description: "Teknisi akan melakukan pemeriksaan menyeluruh terhadap unit yang dibawa oleh pelanggan." },
    { title: "Diagnosa", icon: "Gauge", description: "Dilakukan diagnosa lebih lanjut untuk menentukan penyebab kerusakan dan solusi perbaikan." },
    { title: "Estimasi Biaya", icon: "Calculator", description: "Pelanggan akan diberikan estimasi biaya perbaikan yang transparan dan jelas." },
    { title: "Persetujuan", icon: "CheckCircle2", description: "Pelanggan memberikan persetujuan sebelum pekerjaan perbaikan dimulai." },
    { title: "Perbaikan", icon: "Wrench", description: "Teknisi akan melakukan perbaikan sesuai dengan estimasi biaya yang disetujui." },
    { title: "Quality Control", icon: "ClipboardCheck", description: "Dilakukan pengecekan kualitas setelah pekerjaan perbaikan selesai." },
    { title: "Kendaraan Siap Digunakan", icon: "Truck", description: "Unit siap digunakan kembali setelah semua perbaikan selesai dan lolos uji kualitas." },
]

const Workflow: React.FC = () => {

    return (
        <section id="alur" className="bg-gray-50 dark:bg-zinc-950 px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Alur Pengerjaan"
                    title="Proses Service Yang Jelas Dari Awal"
                    description="Transparansi pekerjaan membantu pelanggan memahami kondisi unit, prioritas perbaikan, dan estimasi biaya."
                />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" data-reveal>
                    {workflows.map((workflow) => (
                       <Card key={workflow.title} className="group p-5 hover:-translate-y-1 hover:border-[#0F4CFF] hover:shadow-lg dark:bg-zinc-950">
                            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-blue-50 text-[#0F4CFF] transition group-hover:bg-[#0F4CFF] group-hover:text-white dark:bg-blue-500/10">
                                <LucideIconStr name={workflow.icon}/>
                            </div>
                            <h3 className="mt-5 text-lg font-black text-gray-500 dark:text-white">{workflow.title}</h3>
                            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                                {workflow.description}
                            </p>
                       </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Workflow;