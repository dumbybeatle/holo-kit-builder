import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Play, Pause, Loader2 } from "lucide-react";

type Testimonial = {
  name: string;
  role: string;
  city: string;
  quote: string;
  voiceId: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Andrei Popescu",
    role: "Proprietar Trattoria Molto",
    city: "București",
    voiceId: "JBFqnCBsd6RMkjVDRZzb",
    quote:
      "Am economisit peste cinci mii de lei doar pe designer în prima lună. Meniurile arată impecabil și le pot edita eu în Canva în cinci minute.",
  },
  {
    name: "Ioana Radu",
    role: "Manager Cafenea Verde",
    city: "Cluj-Napoca",
    voiceId: "EXAVITQu4vr4xnSDxMaL",
    quote:
      "Calendarul de marketing a fost salvarea mea. Nu mai stau două ore duminică seara să mă gândesc ce postez luni.",
  },
  {
    name: "Radu Constantin",
    role: "Pizzerie La Bella",
    city: "Iași",
    voiceId: "IKne3meq5aSn9XLyUdCD",
    quote:
      "Am cumpărat pachetul Premium și în două săptămâni am avut deja creștere de comenzi din livrare. Postările sunt exact în stilul nostru.",
  },
  {
    name: "Elena Marin",
    role: "Bistro Nord",
    city: "Timișoara",
    voiceId: "Xb7hH8MSUJpSbSDYk0k2",
    quote:
      "Flyerele pentru Black Friday și Valentine's Day mi-au adus mese pline. Le-am tipărit direct fără nicio modificare.",
  },
];

export function TestimonialsAudio() {
  return (
    <section className="bg-ink py-24 lg:py-32" id="testimoniale">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-end gap-10 border-b border-cream/10 pb-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-cream/40">
              <span className="h-px w-6 bg-cream/30" />
              CAP. 05 — VOCI
            </div>
            <p className="mt-6 font-condensed text-[64px] font-medium uppercase leading-[0.9] tracking-[-0.01em] text-cream lg:text-[88px]">
              Ascultă
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="font-display text-[30px] italic leading-[1.15] text-cream lg:text-[42px]">
              Patru proprietari. Patru orașe. Aceleași cuvinte —
              <span className="text-cream/50"> redate de vocea AI ElevenLabs.</span>
            </h2>
          </div>
        </motion.header>

        <div className="mt-16 grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <AudioRow key={t.name} t={t} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AudioRow({ t, index }: { t: Testimonial; index: number }) {
  const [status, setStatus] = useState<"idle" | "loading" | "playing">("idle");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggle = async () => {
    if (status === "playing") {
      audioRef.current?.pause();
      setStatus("idle");
      return;
    }
    if (audioRef.current) {
      await audioRef.current.play();
      setStatus("playing");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: t.quote, voiceId: t.voiceId }),
      });
      if (!res.ok) throw new Error("tts failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.onended = () => setStatus("idle");
      audioRef.current = audio;
      await audio.play();
      setStatus("playing");
    } catch {
      setStatus("idle");
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.35em] text-cream/40">
        <span className="font-num text-cream/60">0{index}</span>
        <span className="h-px flex-1 bg-cream/10" />
        {t.city}
      </div>

      <div className="mt-8 flex items-start gap-6">
        <button
          onClick={toggle}
          aria-label={status === "playing" ? "Pauză" : "Redă"}
          className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full border border-cream/20 bg-transparent text-cream transition-all duration-500 hover:border-cream hover:bg-cream hover:text-ink"
        >
          {status === "loading" ? (
            <Loader2 size={18} className="animate-spin" />
          ) : status === "playing" ? (
            <Pause size={16} />
          ) : (
            <Play size={16} className="ml-0.5" />
          )}
          {status === "playing" && (
            <span className="absolute inset-0 rounded-full ring-1 ring-cream/30 animate-ping" />
          )}
        </button>

        <div className="flex-1 pt-2">
          <Waveform active={status === "playing"} />
        </div>
      </div>

      <blockquote className="mt-8 font-display text-[22px] italic leading-[1.45] text-cream lg:text-[26px]">
        "{t.quote}"
      </blockquote>

      <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.3em] text-cream/50">
        <span className="text-cream">{t.name}</span> — {t.role}
      </p>
    </motion.article>
  );
}

function Waveform({ active }: { active: boolean }) {
  return (
    <div className="flex h-6 items-center gap-[3px]">
      {Array.from({ length: 48 }).map((_, i) => (
        <motion.span
          key={i}
          className="block w-[2px] rounded-full bg-cream/40"
          initial={{ height: 4 }}
          animate={active ? { height: [4, 14 + (i % 4) * 4, 6, 18 - (i % 5) * 3, 4] } : { height: 4 }}
          transition={{ duration: 0.9, repeat: active ? Infinity : 0, delay: i * 0.02, ease: "easeInOut" }}
          style={{ transformOrigin: "center" }}
        />
      ))}
    </div>
  );
}
