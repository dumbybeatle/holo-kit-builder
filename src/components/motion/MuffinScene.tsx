import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Scenă full-screen: caricatură feminină în linie subțire care, pe măsură ce
 * derulezi, ridică elegant o brioșă și o mănâncă.
 */
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function MuffinScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  // Brațul urcă spre gură (morfare de traiectorie, umărul rămâne fix)
  const handX = useTransform(p, [0.05, 0.45], [472, 330]);
  const handY = useTransform(p, [0.05, 0.45], [612, 302]);
  const elbowX = useTransform(p, [0.05, 0.45], [446, 452]);
  const elbowY = useTransform(p, [0.05, 0.45], [548, 472]);
  const armPath = useMotionTemplate`M398 442 Q${elbowX} ${elbowY} ${handX} ${handY}`;
  // briosa e desenată în jurul (300,380); o mutăm în mână (hand + 20px lateral)
  const muffinX = useTransform(handX, (v) => v + 20 - 300);
  const muffinY = useTransform(handY, (v) => v - 380);
  const handPath = useMotionTemplate`M${handX} ${handY} m-16 6 q16 14 32 0`;
  // Briosa se micșorează pe măsură ce e mâncată
  const muffinScale = useTransform(p, [0.45, 0.6, 0.75, 0.9], [1, 0.78, 0.5, 0.18]);
  const muffinOpacity = useTransform(p, [0.88, 0.97], [1, 0]);
  // Gura se deschide la mușcături
  const mouthOpen = useTransform(p, [0.42, 0.5, 0.58, 0.66, 0.74, 0.82], [0, 1, 0.2, 1, 0.2, 0.9]);
  const mouthRy = useTransform(mouthOpen, (v) => 3 + 13 * v);
  const chewY = useTransform(p, [0.45, 1], [0, 6]);

  // Obrajii / plăcerea gustului
  const blush = useTransform(p, [0.55, 0.85], [0, 0.55]);
  const sceneScale = useTransform(p, [0, 0.5], [0.96, 1.02]);

  const crumb1 = useTransform(p, [0.5, 0.8], [0, 90]);
  const crumb2 = useTransform(p, [0.6, 0.95], [0, 120]);
  const crumbO = useTransform(p, [0.5, 0.6, 0.95], [0, 0.8, 0]);

  const capLabel = useTransform(p, [0, 0.5, 1], [
    "Poftă bună",
    "O mușcătură",
    "Delicios",
  ]);

  return (
    <section
      ref={ref}
      className="relative h-[320vh] bg-[color:var(--cream-soft)]"
      aria-label="Caricatură: eleganță și o brioșă"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.p
          className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 text-[13px] font-medium tracking-wide text-foreground/45"
        >
          <motion.span>{capLabel}</motion.span>
        </motion.p>

        <motion.svg
          viewBox="0 0 600 760"
          style={{ scale: sceneScale, color: "var(--terracotta)" }}
          className="h-[78vh] max-h-[760px] w-auto"
          aria-hidden
        >
          {/* păr */}
          <g {...stroke} style={{ color: "var(--wine)", stroke: "currentColor" }}>
            <path d="M196 250c-12-86 34-138 104-138s116 52 104 138c-6 44-6 74-14 96-6-46-24-64-36-78-30 10-84 12-118-8-8 24-24 40-30 86-8-24-8-56-10-96z" />
          </g>

          {/* față */}
          <g {...stroke}>
            <path d="M214 236c0-58 38-96 86-96s86 38 86 96c0 62-38 116-86 116s-86-54-86-116z" />
            {/* ochi */}
            <path d="M248 232c8-9 22-9 30 0" />
            <path d="M322 232c8-9 22-9 30 0" />
            {/* gene */}
            <path d="M244 224l-8-6M356 224l8-6" />
            {/* nas */}
            <path d="M300 246v22c0 6-5 9-10 10" />
          </g>

          {/* obraji */}
          <motion.g style={{ opacity: blush, color: "var(--terracotta)" }}>
            <circle cx="246" cy="272" r="14" fill="currentColor" opacity="0.5" />
            <circle cx="354" cy="272" r="14" fill="currentColor" opacity="0.5" />
          </motion.g>

          {/* gură: închisă + deschisă */}
          <motion.g {...stroke} style={{ opacity: useTransform(mouthOpen, (v) => 1 - v), y: chewY }}>
            <path d="M280 300c8 8 32 8 40 0" />
          </motion.g>
          <motion.g {...stroke} style={{ opacity: mouthOpen, y: chewY }}>
            <motion.ellipse
              cx="300"
              cy="304"
              rx="22"
              ry={mouthRy}
              fill="var(--wine)"
              fillOpacity="0.12"
            />
          </motion.g>


          {/* gât + umeri + rochie */}
          <g {...stroke}>
            <path d="M282 350v26M318 350v26" />
            <path d="M300 376c-52 6-96 40-110 96-10 40-14 86-14 130h248c0-44-4-90-14-130-14-56-58-90-110-96z" />
            <path d="M262 386c10 22 26 34 38 34s28-12 38-34" />
          </g>

          {/* cercei */}
          <g {...stroke} style={{ color: "var(--saffron)", stroke: "currentColor" }}>
            <path d="M214 268v18M386 268v18" />
            <circle cx="214" cy="292" r="6" />
            <circle cx="386" cy="292" r="6" />
          </g>

          {/* braț + briosă */}
          <g>
            <motion.path {...stroke} d={armPath} />
            <motion.path {...stroke} d={handPath} />

            {/* briosa e desenată în jurul centrului view-box (300,380) ca scalarea
                să se facă exact în punctul ei, apoi e translatată în mână */}
            <motion.g
              style={{
                x: muffinX,
                y: muffinY,
                scale: muffinScale,
                opacity: muffinOpacity,
              }}
            >
              <g {...stroke} style={{ color: "var(--saffron)", stroke: "currentColor" }}>
                <path d="M270 374c0-24 14-40 30-40s30 16 30 40z" />
                <path d="M268 376h64l-8 44a10 10 0 0 1-10 8h-28a10 10 0 0 1-10-8z" />
                <path d="M280 384l-4 36M300 384v36M320 384l4 36" />
                <circle cx="290" cy="356" r="3" />
                <circle cx="310" cy="362" r="3" />
              </g>
            </motion.g>
          </g>



          {/* firimituri */}
          <motion.g style={{ y: crumb1, opacity: crumbO, color: "var(--saffron)" }}>
            <circle cx="336" cy="340" r="3.5" fill="currentColor" />
            <circle cx="352" cy="356" r="2.5" fill="currentColor" />
          </motion.g>
          <motion.g style={{ y: crumb2, opacity: crumbO, color: "var(--terracotta)" }}>
            <circle cx="268" cy="346" r="3" fill="currentColor" />
          </motion.g>

          {/* linii decorative de "savoare" */}
          <motion.g
            {...stroke}
            style={{ opacity: blush, color: "var(--olive)", stroke: "currentColor" }}
          >
            <path d="M170 168c-6 10 4 16 0 26M150 196c-6 10 4 16 0 26" />
            <path d="M430 168c6 10-4 16 0 26" />
          </motion.g>
        </motion.svg>
      </div>
    </section>
  );
}
