import { motion } from "motion/react";

/**
 * Caricaturi HoReCa desenate cu linii subțiri — fundal decorativ, non-interactiv.
 */

const stroke = {
  fill: "none",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Chef() {
  return (
    <g {...stroke}>
      <path d="M18 26c-6 0-10-4-10-9s5-8 9-6c1-5 5-8 11-8s10 3 11 8c4-2 9 1 9 6s-4 9-10 9z" />
      <path d="M18 26v12a5 5 0 0 0 5 5h12a5 5 0 0 0 5-5V26" />
      <path d="M20 34h16" />
      <circle cx="24" cy="46" r="1.4" />
      <circle cx="34" cy="46" r="1.4" />
      <path d="M25 52c2 2 6 2 8 0" />
    </g>
  );
}

function Pizza() {
  return (
    <g {...stroke}>
      <path d="M30 6 6 50c14 8 34 8 48 0z" />
      <path d="M12 44c12 6 24 6 36 0" />
      <circle cx="26" cy="30" r="2.6" />
      <circle cx="36" cy="38" r="2.6" />
      <circle cx="30" cy="19" r="2" />
    </g>
  );
}

function Coffee() {
  return (
    <g {...stroke}>
      <path d="M12 22h30v16a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12z" />
      <path d="M42 26h5a6 6 0 0 1 0 12h-5" />
      <path d="M8 54h40" />
      <path d="M22 8c-2 3 2 5 0 8M31 6c-2 3 2 5 0 8" />
    </g>
  );
}

function Wine() {
  return (
    <g {...stroke}>
      <path d="M16 8h24c0 12-4 20-12 22-8-2-12-10-12-22z" />
      <path d="M28 30v18" />
      <path d="M18 52h20" />
      <path d="M17 18h22" />
    </g>
  );
}

function Cutlery() {
  return (
    <g {...stroke}>
      <path d="M16 6v16a5 5 0 0 0 10 0V6M21 22v32" />
      <path d="M16 6v10M26 6v10" />
      <path d="M40 6c5 4 5 14 0 18v30" />
    </g>
  );
}

function Croissant() {
  return (
    <g {...stroke}>
      <path d="M8 38c8-20 36-20 44 0-6-4-10 2-16-2-5-3-8 4-14 1-4-2-8 0-14 1z" />
      <path d="M20 30l-3-7M30 26v-8M40 30l3-7" />
    </g>
  );
}

function Burger() {
  return (
    <g {...stroke}>
      <path d="M8 24c0-9 10-16 22-16s22 7 22 16z" />
      <path d="M8 30h44M8 38c4 4 8 0 12 3s8-1 12 1 8-3 12 0" />
      <path d="M10 46h40a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6z" />
    </g>
  );
}

function Waiter() {
  return (
    <g {...stroke}>
      <circle cx="24" cy="14" r="7" />
      <path d="M12 52v-12a12 12 0 0 1 12-12c4 0 7 1 9 4" />
      <path d="M33 32l8-6" />
      <path d="M30 24h24" />
      <path d="M38 24c0-3 2-5 4-5s4 2 4 5" />
    </g>
  );
}

const DOODLES = [Chef, Pizza, Coffee, Wine, Cutlery, Croissant, Burger, Waiter];

type Item = {
  i: number;
  top: string;
  left: string;
  size: number;
  rotate: number;
  color: string;
  delay: number;
};

const PALETTE = [
  "var(--terracotta, #c2603f)",
  "var(--olive, #6b7f52)",
  "var(--saffron, #d99a20)",
  "var(--wine, #7b3245)",
];

const LAYOUT: Item[] = [
  { i: 0, top: "8%", left: "4%", size: 110, rotate: -8, color: PALETTE[0], delay: 0 },
  { i: 1, top: "22%", left: "88%", size: 96, rotate: 12, color: PALETTE[2], delay: 0.4 },
  { i: 2, top: "58%", left: "2%", size: 88, rotate: 9, color: PALETTE[1], delay: 0.8 },
  { i: 3, top: "70%", left: "91%", size: 92, rotate: -14, color: PALETTE[3], delay: 0.2 },
  { i: 4, top: "40%", left: "94%", size: 78, rotate: 6, color: PALETTE[1], delay: 1.1 },
  { i: 5, top: "86%", left: "12%", size: 100, rotate: -5, color: PALETTE[2], delay: 0.6 },
  { i: 6, top: "4%", left: "70%", size: 84, rotate: 10, color: PALETTE[0], delay: 1.3 },
  { i: 7, top: "50%", left: "10%", size: 96, rotate: -10, color: PALETTE[3], delay: 0.9 },
];

export function HorecaDoodles({
  className = "",
  opacity = 0.16,
  count = 8,
}: {
  className?: string;
  opacity?: number;
  count?: number;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {LAYOUT.slice(0, count).map((item, idx) => {
        const Doodle = DOODLES[item.i % DOODLES.length];
        return (
          <motion.svg
            key={idx}
            viewBox="0 0 60 60"
            width={item.size}
            height={item.size}
            style={{
              position: "absolute",
              top: item.top,
              left: item.left,
              color: item.color,
              opacity,
            }}
            stroke="currentColor"
            initial={{ opacity: 0, scale: 0.9, rotate: item.rotate - 6 }}
            whileInView={{ opacity, scale: 1, rotate: item.rotate }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, delay: item.delay, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.g
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 7 + (idx % 4),
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay,
              }}
            >
              <Doodle />
            </motion.g>
          </motion.svg>
        );
      })}
    </div>
  );
}
