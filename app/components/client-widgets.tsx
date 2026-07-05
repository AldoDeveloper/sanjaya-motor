"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowUp, MessageCircle, Send, Star } from "lucide-react";
import { Button, ButtonLink } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import { Input, Textarea } from "@/app/components/ui/input";
import { cn } from "@/app/lib/utils";

export function Reveal({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 },
    );

    items.forEach((item) => observer.observe(item));
    requestAnimationFrame(() => setVisible(true));
    return () => observer.disconnect();
  }, []);

  return <div className={visible ? "reveal-ready" : ""}>{children}</div>;
}

export function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const total = 80;
    const tick = () => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / total, 3);
      setCount(Math.round(value * Math.min(progress, 1)));
      if (frame < total) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value]);

  return (
    <span>
      {count.toLocaleString("id-ID")}
      {suffix}
    </span>
  );
}

const testimonials = [
  {
    name: "PT Garuda Logistik Nusantara",
    role: "Fleet Manager",
    text: "Downtime armada kami turun signifikan setelah service berkala ditangani SANJAYA MOTOR. Diagnosa jelas dan estimasi biaya selalu transparan.",
  },
  {
    name: "CV Bara Konstruksi",
    role: "Project Equipment Lead",
    text: "Timnya cepat membaca masalah hydraulic dan rem. Unit kembali bekerja sesuai jadwal proyek tanpa pekerjaan ulang.",
  },
  {
    name: "PT Tambang Sumber Abadi",
    role: "Maintenance Supervisor",
    text: "Overhaul mesin dikerjakan rapi dengan dokumentasi lengkap. Kami percaya untuk unit operasional berat di site.",
  },
];

export function TestimonialSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % testimonials.length),
      4500,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      <Card className="relative overflow-hidden p-5 dark:bg-zinc-900 sm:p-8">
        <div className="absolute right-0 top-0 h-32 w-32 bg-[#0F4CFF]/10 blur-3xl" />
        <div className="mb-5 flex gap-1 text-[#0F4CFF]" aria-label="Rating 5 bintang">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className="h-5 w-5 fill-current" />
          ))}
        </div>
        <p className="text-base font-semibold leading-7 text-zinc-900 dark:text-white sm:text-xl sm:leading-9">
          &quot;{testimonials[active].text}&quot;
        </p>
        <div className="mt-8 border-t border-zinc-200 pt-5 dark:border-white/10">
          <p className="font-bold text-zinc-950 dark:text-white">
            {testimonials[active].name}
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {testimonials[active].role}
          </p>
        </div>
      </Card>
      <div className="flex justify-center gap-2">
        {testimonials.map((item, index) => (
          <button
            key={item.name}
            aria-label={`Testimoni ${index + 1}`}
            onClick={() => setActive(index)}
            className={cn(
              "h-2.5 rounded-full transition-all",
              active === index ? "w-8 bg-[#0F4CFF]" : "w-2.5 bg-zinc-300 dark:bg-zinc-700",
            )}
          />
        ))}
      </div>
    </div>
  );
}

const contactSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  phone: z.string().min(8, "Nomor WhatsApp belum valid"),
  service: z.string().min(3, "Pilih atau isi kebutuhan service"),
  message: z.string().min(10, "Tuliskan detail minimal 10 karakter"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: {
      service: "Service Berkala",
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        const name = issue.path[0] as keyof ContactFormValues;
        setError(name, { message: issue.message });
      });
      return;
    }
    setSent(true);
  };

  const status = useMemo(
    () =>
      sent
        ? "Permintaan tersimpan. Tim kami akan menghubungi Anda melalui WhatsApp."
        : "Isi form untuk konsultasi awal dan estimasi jadwal service.",
    [sent],
  );

  return (
    <Card className="p-5 dark:bg-zinc-900 sm:p-6">
      <div className="mb-6">
        <h3 className="text-xl font-black text-zinc-950 dark:text-white sm:text-2xl">
          Booking Service
        </h3>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{status}</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div>
          <Input placeholder="Nama lengkap" {...register("name")} />
          {errors.name ? <p className="mt-1 text-xs text-red-500">{errors.name.message}</p> : null}
        </div>
        <div>
          <Input placeholder="Nomor WhatsApp" {...register("phone")} />
          {errors.phone ? <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p> : null}
        </div>
        <div>
          <Input placeholder="Kebutuhan service" {...register("service")} />
          {errors.service ? <p className="mt-1 text-xs text-red-500">{errors.service.message}</p> : null}
        </div>
        <div>
          <Textarea placeholder="Ceritakan kondisi unit, merek, dan lokasi kendaraan" {...register("message")} />
          {errors.message ? <p className="mt-1 text-xs text-red-500">{errors.message.message}</p> : null}
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          <Send className="h-4 w-4" />
          Kirim Permintaan
        </Button>
      </form>
    </Card>
  );
}

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 sm:bottom-5 sm:right-5 sm:gap-3">
      {showTop ? (
        <button
          aria-label="Kembali ke atas"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex h-11 w-11 items-center justify-center rounded-md bg-zinc-950 text-white shadow-xl transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 sm:h-12 sm:w-12"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      ) : null}
      <ButtonLink
        aria-label="WhatsApp SANJAYA MOTOR"
        href="https://wa.me/+6282246048716"
        className="h-12 w-12 rounded-md bg-green-500 p-0 shadow-xl shadow-green-500/30 hover:bg-green-600 sm:h-14 sm:w-14"
      >
        <MessageCircle className="h-6 w-6" />
      </ButtonLink>
    </div>
  );
}
