import { motion } from "motion/react";

/**
 * Fundal „în surdină” cu mockup-uri de template-uri (meniu, postare, story, flyer)
 * — pur decorativ, non-interactiv, opacitate mică.
 */

type Kind = "menu" | "post" | "story" | "flyer";

type Item = {
  kind: Kind;
  top: string;
  left: string;
  w: number;
  rotate: number;
  color: string;
};

const DEFAULT_ITEMS: Item[] = [
  { kind: "menu", top: "6%", left: "6%", w: 150, rotate: -8, color: "var(--pop-red)" },
  { kind: "post", top: "18%", left: "78%", w: 160, rotate: 7, color: "var(--pop-blue)" },
  { kind: "story", top: "54%", left: "3%", w: 120, rotate: 6, color: "var(--pop-mint)" },
  { kind: "flyer", top: "66%", left: "80%", w: 150, rotate: -6, color: "var(--pop-pink)" },
  { kind: "post", top: "40%", left: "44%", w: 130, rotate: -3, color: "var(--pop-sun)" },
];

function Frame({ kind, color }: { kind: Kind; color: string }) {
  const ratio = kind === "story" ? 1.78 : kind === "post" ? 1 : 1.41;
  const W = 100;
  const H = Math.round(W * ratio);
  const line = (y: number, w: number, k: number) => (
    <rect key={`l${k}`} x={12} y={y} width={w} height={3.5} rx={1.75} fill="currentColor" opacity={0.55} />
  );

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ color }} aria-hidden>
      <rect x={1.5} y={1.5} width={W - 3} height={H - 3} rx={3} fill="none" stroke="currentColor" strokeWidth={2.5} />
      {kind === "menu" && (
        <>
          {line(14, 46, 0)}
          {line(24, 66, 1)}
          <rect x={12} y={36} width={W - 24} height={26} rx={2} fill="currentColor" opacity={0.18} />
          {[70, 80, 90, 100, 110, 120].map((y, i) => line(y, i % 2 ? 58 : 74, i + 2))}
        </>
      )}
      {kind === "post" && (
        <>
          <rect x={10} y={10} width={W - 20} height={W - 42} rx={2} fill="currentColor" opacity={0.2} />
          <circle cx={W / 2} cy={(W - 22) / 2} r={12} fill="none" stroke="currentColor" strokeWidth={2.5} />
          {line(H - 24, 62, 0)}
          {line(H - 15, 40, 1)}
        </>
      )}
      {kind === "story" && (
        <>
          <rect x={10} y={10} width={W - 20} height={10} rx={2} fill="currentColor" opacity={0.25} />
          <rect x={10} y={30} width={W - 20} height={70} rx={2} fill="currentColor" opacity={0.16} />
          {line(112, 70, 0)}
          {line(122, 50, 1)}
          <rect x={22} y={H - 30} width={W - 44} height={14} rx={7} fill="currentColor" opacity={0.3} />
        </>
      )}
      {kind === "flyer" && (
        <>
          {line(16, 70, 0)}
          {line(26, 52, 1)}
          <rect x={12} y={40} width={W - 24} height={44} rx={2} fill="currentColor" opacity={0.18} />
          {[92, 102, 112].map((y, i) => line(y, i === 2 ? 44 : 68, i + 2))}
          <rect x={12} y={H - 22} width={40} height={12} rx={2} fill="currentColor" opacity={0.32} />
        </>
      )}
    </svg>
  );
}

export function TemplateWall({
  items = DEFAULT_ITEMS,
  opacity = 0.1,
  className = "",
}: {
  items?: Item[];
  opacity?: number;
  className?: string;
}) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {items.map((it, i) => (
        <motion.div
          key={i}
          style={{ position: "absolute", top: it.top, left: it.left, width: it.w, opacity }}
          initial={{ opacity: 0, y: 20, rotate: it.rotate - 5 }}
          whileInView={{ opacity, y: 0, rotate: it.rotate }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 0.9, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 8 + (i % 4), repeat: Infinity, ease: "easeInOut" }}
          >
            <Frame kind={it.kind} color={it.color} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

export type { Item as TemplateWallItem };
