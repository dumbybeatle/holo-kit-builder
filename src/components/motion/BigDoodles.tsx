import { motion } from "motion/react";

/**
 * Caricaturi HoReCa MARI — linii groase, culori pop, fundal decorativ.
 */

const s = {
  fill: "none",
  strokeWidth: 2.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Chef() {
  return (
    <g {...s}>
      <path d="M18 26c-6 0-10-4-10-9s5-8 9-6c1-5 5-8 11-8s10 3 11 8c4-2 9 1 9 6s-4 9-10 9z" />
      <path d="M18 26v12a5 5 0 0 0 5 5h12a5 5 0 0 0 5-5V26" />
      <path d="M20 34h16" />
      <circle cx="24" cy="46" r="1.6" />
      <circle cx="34" cy="46" r="1.6" />
      <path d="M25 52c2 2 6 2 8 0" />
    </g>
  );
}

function Pizza() {
  return (
    <g {...s}>
      <path d="M30 6 6 50c14 8 34 8 48 0z" />
      <path d="M12 44c12 6 24 6 36 0" />
      <circle cx="26" cy="30" r="2.8" />
      <circle cx="36" cy="38" r="2.8" />
      <circle cx="30" cy="19" r="2.2" />
    </g>
  );
}

function Coffee() {
  return (
    <g {...s}>
      <path d="M12 22h30v16a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12z" />
      <path d="M42 26h5a6 6 0 0 1 0 12h-5" />
      <path d="M8 54h40" />
      <path d="M22 8c-2 3 2 5 0 8M31 6c-2 3 2 5 0 8" />
    </g>
  );
}

function Wine() {
  return (
    <g {...s}>
      <path d="M16 8h24c0 12-4 20-12 22-8-2-12-10-12-22z" />
      <path d="M28 30v18M18 52h20M17 18h22" />
    </g>
  );
}

function Burger() {
  return (
    <g {...s}>
      <path d="M8 24c0-9 10-16 22-16s22 7 22 16z" />
      <path d="M8 30h44M8 38c4 4 8 0 12 3s8-1 12 1 8-3 12 0" />
      <path d="M10 46h40a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6z" />
    </g>
  );
}

function Waiter() {
  return (
    <g {...s}>
      <circle cx="24" cy="14" r="7" />
      <path d="M12 52v-12a12 12 0 0 1 12-12c4 0 7 1 9 4" />
      <path d="M33 32l8-6M30 24h24" />
      <path d="M38 24c0-3 2-5 4-5s4 2 4 5" />
    </g>
  );
}

function Megaphone() {
  return (
    <g {...s}>
      <path d="M8 24v12h10l22 12V12L18 24z" />
      <path d="M14 36v12h8V36" />
      <path d="M46 22c4 4 4 12 0 16M52 16c7 7 7 21 0 28" />
    </g>
  );
}

function Heart() {
  return (
    <g {...s}>
      <path d="M30 52C14 42 6 34 6 24a12 12 0 0 1 24-5 12 12 0 0 1 24 5c0 10-8 18-24 28z" />
    </g>
  );
}

export const DOODLE_SET = {
  Chef,
  Pizza,
  Coffee,
  Wine,
  Burger,
  Waiter,
  Megaphone,
  Heart,
};

type Name = keyof typeof DOODLE_SET;

export type BigDoodleItem = {
  name: Name;
  top: string;
  left: string;
  size: number;
  rotate: number;
  color: string;
  float?: number;
};

export function BigDoodles({
  items,
  opacity = 1,
  className = "",
}: {
  items: BigDoodleItem[];
  opacity?: number;
  className?: string;
}) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {items.map((it, i) => {
        const D = DOODLE_SET[it.name];
        return (
          <motion.svg
            key={i}
            viewBox="0 0 60 60"
            width={it.size}
            height={it.size}
            stroke="currentColor"
            style={{ position: "absolute", top: it.top, left: it.left, color: it.color, opacity }}
            initial={{ opacity: 0, scale: 0.85, rotate: it.rotate - 10 }}
            whileInView={{ opacity, scale: 1, rotate: it.rotate }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.g
              animate={{ y: [0, -(it.float ?? 12), 0] }}
              transition={{ duration: 6 + (i % 5), repeat: Infinity, ease: "easeInOut" }}
            >
              <D />
            </motion.g>
          </motion.svg>
        );
      })}
    </div>
  );
}
