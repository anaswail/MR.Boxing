"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  AnimatePresence,
} from "framer-motion";
import { useState } from "react";
import Button from "./Button";
// @ts-ignore
import gloves from "../../assets/gloves.webp";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Training", href: "#packages" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#footer" },
];

const Header = () => {
  const { scrollYProgress, scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest < 600) {
      setHidden(false);
      return;
    }
    setHidden(latest > previous && latest > 100);
  });

  return (
    <>
      {/* ── Header Bar ── */}
      <motion.header
        animate={{ y: hidden ? "-96%" : 0 }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
        className="fixed top-0 left-0 z-50 w-full"
      >
        <div className="relative flex items-center justify-between px-6 py-4 md:px-10 bg-[#0A0000]/80 backdrop-blur-2xl border-b border-white/5 shadow-[0_4px_40px_rgba(0,0,0,0.5)]">
          {/* Logo */}
          <a href="#" className="flex items-center gap-1 group select-none">
            <img
              src={gloves}
              alt="gloves"
              className="w-6 group-hover:-translate-y-0.5 transition-all duration-300"
            />
            <span className="text-xl font-black uppercase bg-linear-to-r from-red-500 via-white to-white bg-clip-text hover:via-red-500 transition-colors duration-600 text-transparent">
              MR.Boxing
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-white/70">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="relative group py-1 hover:text-white transition-colors duration-200 font-['Barlow_Condensed'] tracking-[0.15em] uppercase text-xs"
              >
                {label}
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-red-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#training"
              className="font-['Barlow_Condensed'] text-xs font-bold tracking-[0.2em] uppercase px-6 py-2.5 bg-red-600 text-white hover:bg-red-700 hover:shadow-[0_4px_20px_rgba(220,38,38,0.4)] transition-all duration-300 active:scale-95"
            >
              Join Now →
            </a>
            <Button className="bg-neutral-950" link="">
              عربي
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="md:hidden relative z-10 flex flex-col justify-center items-end gap-[5px] w-8 h-8"
          >
            <motion.span
              animate={
                menuOpen
                  ? { rotate: 45, y: 7, width: "100%" }
                  : { rotate: 0, y: 0, width: "100%" }
              }
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="block h-0.5 bg-white rounded-full origin-center"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="block h-0.5 w-3/4 bg-red-500 rounded-full"
            />
            <motion.span
              animate={
                menuOpen
                  ? { rotate: -45, y: -7, width: "100%" }
                  : { rotate: 0, y: 0, width: "100%" }
              }
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="block h-0.5 bg-white rounded-full origin-center"
            />
          </button>
        </div>

        {/* Scroll progress bar */}
        <span className="absolute bottom-0 left-0 w-full h-[4%] bg-mist-950/50">
          <motion.span
            style={{ scaleX: scrollYProgress }}
            className="absolute inset-0 bg-red-600 origin-left"
          />
        </span>
      </motion.header>

      {/* ── Mobile Full-Screen Menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-[#0A0000] md:hidden overflow-hidden"
          >
            {/* Decorative red glow */}
            <div className="absolute -right-16 top-1/4 w-64 h-150 bg-red-700/10 rotate-12 blur-3xl pointer-events-none" />

            {/* Nav items */}
            <nav className="flex flex-col justify-center flex-1 px-10 gap-2 mt-16">
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: -24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    y: -16,
                    transition: {
                      duration: 0.2,
                      delay: (NAV_LINKS.length - 1 - i) * 0.07,
                      ease: "easeIn",
                    },
                  }}
                  transition={{
                    duration: 0.4,
                    delay: 0.35 + i * 0.09,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                >
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center gap-4 py-4 border-b border-white/8"
                  >
                    <span className="text-red-500 font-mono text-xs tabular-nums opacity-50">
                      0{i + 1}
                    </span>
                    <span className="font-['Bebas_Neue'] text-5xl tracking-wide text-white group-hover:text-red-500 transition-colors duration-200">
                      {label}
                    </span>
                    <span className="ml-auto text-white/20 group-hover:text-red-600 transition-colors duration-200 text-xl">
                      →
                    </span>
                  </a>
                </motion.div>
              ))}

              {/* CTA row */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: -12,
                  transition: { duration: 0.18, delay: 0, ease: "easeIn" },
                }}
                transition={{
                  duration: 0.4,
                  delay: 0.35 + NAV_LINKS.length * 0.09,
                  ease: [0.25, 1, 0.5, 1],
                }}
                className="mt-8 flex flex-col gap-3"
              >
                <a
                  href="#training"
                  onClick={() => setMenuOpen(false)}
                  className="w-full h-12 flex items-center justify-center font-['Barlow_Condensed'] text-sm font-bold tracking-[0.2em] uppercase bg-red-600 text-white hover:bg-red-700 transition-all"
                >
                  Join Now →
                </a>
                <Button className="bg-black w-full h-12" link="">
                  العربية
                </Button>
              </motion.div>
            </nav>

            {/* Footer tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ delay: 0.7, duration: 0.4 }}
              className="px-10 pb-10 text-xs text-white/20 uppercase tracking-widest font-['Barlow_Condensed']"
            >
              Train · Fight · Conquer.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
