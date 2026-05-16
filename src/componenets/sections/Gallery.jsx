import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef, useState } from "react";

import img1 from "../../assets/gallery.webp";
import img2 from "../../assets/gallery (2).webp";
import img3 from "../../assets/gallery (3).webp";
import img4 from "../../assets/gallery (4).webp";
import img5 from "../../assets/gallery (5).webp";
import img6 from "../../assets/gallery (6).webp";
import img7 from "../../assets/gallery (7).webp";
import img8 from "../../assets/gallery (8).webp";
import img9 from "../../assets/gallery (9).webp";
import img10 from "../../assets/gallery (10).webp";
import img11 from "../../assets/gallery (11).webp";
import img12 from "../../assets/gallery (12).webp";
import img13 from "../../assets/gallery (13).webp";
import img14 from "../../assets/gallery (14).webp";
import img15 from "../../assets/gallery (15).webp";
import img16 from "../../assets/gallery (16).webp";
import img17 from "../../assets/gallery (17).webp";
import img18 from "../../assets/gallery (18).webp";
import img19 from "../../assets/gallery (19).webp";
import img20 from "../../assets/gallery (20).webp";
import img21 from "../../assets/gallery (21).webp";
import img22 from "../../assets/gallery (22).webp";
import img23 from "../../assets/gallery (23).webp";
import img24 from "../../assets/gallery (24).webp";
import img25 from "../../assets/gallery (25).webp";
import img26 from "../../assets/gallery (26).webp";
import img27 from "../../assets/gallery (27).webp";
import img28 from "../../assets/gallery (28).webp";
import img29 from "../../assets/gallery (29).webp";
import img30 from "../../assets/gallery (30).webp";
import img31 from "../../assets/gallery (31).webp";
import img32 from "../../assets/gallery (32).webp";
import img33 from "../../assets/gallery (33).webp";
import img34 from "../../assets/gallery (34).webp";
import img35 from "../../assets/gallery (35).webp";
import img36 from "../../assets/gallery (36).webp";
import img37 from "../../assets/gallery (37).webp";

// Split images into two tracks
const ROW_ONE = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
  img11,
  img12,
  img13,
  img14,
  img15,
  img16,
  img17,
  img18,
  img19,
];
const ROW_TWO = [
  img20,
  img21,
  img22,
  img23,
  img24,
  img25,
  img26,
  img27,
  img28,
  img29,
  img30,
  img31,
  img32,
  img33,
  img34,
  img35,
  img36,
  img37,
];

// Each image card height (px) — keep consistent for layout
const CARD_H = 260;
const CARD_W = 340;
const GAP = 12;

/**
 * Pure CSS infinite marquee — no JS animation loop, GPU-composited.
 * We duplicate the list so the seam is invisible.
 */
function MarqueeRow({
  images,
  direction = "left",
  speed = 20,
  paused = false,
}) {
  // Duplicate for seamless loop
  const doubled = [...images, ...images];

  return (
    <div className="relative overflow-hidden w-full" style={{ height: CARD_H }}>
      <div
        className={`flex gap-[${GAP}px] will-change-transform`}
        style={{
          display: "flex",
          gap: GAP,
          width: "max-content",
          animation: `marquee-${direction} ${speed}s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {doubled.map((src, i) => (
          <GalleryCard key={i} src={src} />
        ))}
      </div>
    </div>
  );
}

function GalleryCard({ src }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative overflow-hidden flex-shrink-0 cursor-pointer select-none"
      style={{ width: CARD_W, height: CARD_H }}
      animate={{ scale: hovered ? 1.03 : 1, zIndex: hovered ? 10 : 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      id="gallery"
    >
      {/* Image */}
      <motion.img
        src={src}
        alt="MR.Boxing gym"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
        animate={{
          filter: hovered
            ? "grayscale(0%) contrast(110%) brightness(0.9)"
            : "grayscale(30%) contrast(100%) brightness(0.75)",
          scale: hovered ? 1.08 : 1,
        }}
        transition={{ duration: 0.8 }}
      />

      {/* Red corner accent on hover */}
      <motion.div
        className="absolute top-0 left-0 w-1 h-full bg-red-600 origin-top"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Bottom overlay on hover */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <span className="font-['Barlow_Condensed'] text-[0.6rem] tracking-[0.3em] uppercase text-red-500 font-bold">
          MR.Boxing
        </span>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Parallax on section header only
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const headerY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <>
      {/* Inject keyframes via style tag */}
      <style>{`
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="relative bg-[#0a0a0a] pt-32 pb-20 w-full overflow-hidden"
      >
        {/* Vignette edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-20 pointer-events-none" />

        {/* Header */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: headerY }}
          className="relative z-10 max-w-7xl mx-auto px-6 mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-0.5 bg-red-600" />
            <span className="uppercase tracking-[0.35em] text-sm font-bold text-red-600 font-['Barlow_Condensed']">
              Inside the Gym
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-['Bebas_Neue'] text-6xl md:text-7xl leading-none tracking-tight">
              <span className="block text-white">THE</span>
              <span className="block bg-gradient-to-r from-red-600 via-red-500 to-red-700 bg-clip-text text-transparent">
                GALLERY
              </span>
            </h2>
            <p className="text-gray-500 text-sm max-w-sm font-['Barlow'] leading-relaxed lg:text-right">
              Every drop of sweat. Every round. Every moment that shapes a
              champion — captured inside MR.Boxing, Cairo.
            </p>
          </div>
        </motion.div>

        {/* Marquee rows */}
        <div className="relative z-10 flex flex-col gap-3">
          <MarqueeRow
            images={ROW_ONE}
            direction="left"
            speed={prefersReducedMotion ? 0 : 55}
          />
          <MarqueeRow
            images={ROW_TWO}
            direction="right"
            speed={prefersReducedMotion ? 0 : 45}
          />
        </div>

        {/* Bottom CTA strip */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 mt-16 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-gray-600 text-xs font-['Barlow'] tracking-wide uppercase">
            Follow us on Instagram for daily content →{" "}
            <a
              href="https://www.instagram.com/cap_bibo_star_box_/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-600 hover:text-red-500 transition-colors font-bold"
            >
              @cap_bibo_star_box_
            </a>
          </p>

          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            <span className="font-['Barlow_Condensed'] text-xs tracking-[0.25em] uppercase text-gray-500">
              Updated weekly
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
