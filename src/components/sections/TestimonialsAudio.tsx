import { useRef, useState } from "react";
import { motion } from "motion/react";
import { FadeUp } from "@/components/motion/FadeUp";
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
    voiceId: "JBFqnCBsd6RMkjVDRZzb", // George
    quote:
      "Am economisit peste cinci mii de lei doar pe designer în prima lună. Meniurile arată impecabil și le pot edita eu în Canva în cinci minute.",
  },
  {
    name: "Ioana Radu",
    role: "Manager Cafenea Verde",
    city: "Cluj-Napoca",
    voiceId: "EXAVITQu4vr4xnSDxMaL", // Sarah
    quote:
      "Calendarul de marketing a fost salvarea mea. Nu mai stau două ore duminică seara să mă gândesc ce postez luni.",
  },
  {
    name: "Radu Constantin",
    role: "Pizzerie La Bella",
    city: "Iași",
    voiceId: "IKne3meq5aSn9XLyUdCD", // Charlie
    quote:
      "Am cumpărat pachetul Premium și în două săptămâni am avut deja creștere de comenzi din livrare. Postările sunt exact în stilul nostru.",
  },
  {
    name: "Elena Marin",
    role: "Bistro Nord",
    city: "Timișoara",
    voiceId: "Xb7hH8MSUJpSbSDYk0k2", // Alice
    quote:
      "Flyerele pentru Black Friday și Valentine's Day mi-au adus mese pline. Le-am tipărit direct fără nicio modificare.",
  },
];

export function TestimonialsAudio() {
  return (
    <section className="py-24" id="testimoniale">
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Recenzii audio</p>
          <h2 className="mt-4 font-display text-4xl text-cream sm:text-5xl">
            Ascultă ce spun <em className="text-gold">proprietarii</em>.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-cream/70">
            Apasă play pe orice recenzie. Vocea AI (ElevenLabs) redă exact ce a scris fiecare client.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <FadeUp key={t.name} delay={i * 0.08}>
              <AudioCard t={t} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function AudioCard({ t }: { t: Testimonial }) {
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
    <div className="group relative overflow-hidden rounded-2xl border border-[color:var(--gold)]/15 bg-carbon p-6 transition-all duration-500 hover:border-[color:var(--gold)]/40 sm:p-8">
      <div className="flex items-start gap-5">
        <button
          onClick={toggle}
          aria-label={status === "playing" ? "Pauză" : "Redă"}
          className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold text-ink transition-transform hover:scale-105"
        >
          {status === "loading" ? (
            <Loader2 size={20} className="animate-spin" />
          ) : status === "playing" ? (
            <Pause size={20} />
          ) : (
            <Play size={20} className="ml-0.5" />
          )}
          {status === "playing" && (
            <span className="absolute inset-0 rounded-full ring-2 ring-gold/40 animate-ping" />
          )}
        </button>

        <div className="flex-1">
          <Waveform active={status === "playing"} />
          <p className="mt-4 text-sm leading-relaxed text-cream/85">
            "{t.quote}"
          </p>
          <p className="mt-4 text-xs uppercase tracking-widest text-muted-warm">
            <span className="text-cream">{t.name}</span> · {t.role} · {t.city}
          </p>
        </div>
      </div>
    </div>
  );
}

function Waveform({ active }: { active: boolean }) {
  return (
    <div className="flex h-8 items-center gap-[3px]">
      {Array.from({ length: 32 }).map((_, i) => (
        <motion.span
          key={i}
          className="block w-[3px] rounded-full bg-gold/60"
          initial={{ height: 6 }}
          animate={active ? { height: [6, 18 + (i % 4) * 4, 8, 22 - (i % 5) * 3, 6] } : { height: 6 }}
          transition={{ duration: 0.9, repeat: active ? Infinity : 0, delay: i * 0.02, ease: "easeInOut" }}
          style={{ transformOrigin: "center" }}
        />
      ))}
    </div>
  );
}
