'use client'

import SectionHeading from "../components/ui/SectionHeading";
import TeamsSlider from "../components/teams-sliders";

const TeamsSection: React.FC = () => {
    
    return (
        <section id="teams" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Teams"
                    title="Tim Teknis Yang Menjaga Kualitas Pengerjaan"
                    description="Setiap unit ditangani oleh tim yang memahami kebutuhan operasional dump truck, mulai dari diagnosa awal sampai pemeriksaan akhir."
                />
                <TeamsSlider/>
            </div>
        </section>
    )
};

export default TeamsSection;