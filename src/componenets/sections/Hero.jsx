import { motion } from "framer-motion";
import hero from "../../assets/hero.webp";

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center px-6 py-20 bg-[#0a0a0a] overflow-hidden">
      {/* Diagonal red atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* ── TEXT CONTENT ── */}
        <motion.div
          className="flex flex-col gap-6 items-center lg:items-start text-center lg:text-left"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          {/* Corner label */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="font-['Barlow_Condensed'] text-xs font-semibold tracking-[0.25em] uppercase text-red-600">
              Est. 2020 · Boxing Academy
            </span>
            <span className="hidden lg:block h-px w-16 bg-gradient-to-r from-red-600 to-transparent" />
          </motion.div>

          {/* Heading */}
          <div className="relative pl-0 lg:pl-6">
            <span className="hidden lg:block absolute left-0 top-0 h-full w-0.75 rounded-full bg-red-600 origin-top" />

            <h1 className="font-['Bebas_Neue'] leading-[0.9] lg:whitespace-nowrap">
              <motion.span
                className="block text-[clamp(4rem,9vw,7rem)] text-white"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                TRAIN
              </motion.span>

              <motion.span
                className="block text-[clamp(4rem,9vw,7rem)] text-transparent [-webkit-text-stroke:2px_#dc2626]"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                LIKE
              </motion.span>

              <motion.span
                className="block text-[clamp(4rem,9vw,7rem)] bg-gradient-to-r from-red-600 via-red-400 to-red-800 bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                A CHAMPION
              </motion.span>
            </h1>
          </div>

          {/* Description */}
          <motion.p
            className="font-['Barlow'] text-base lg:text-lg leading-relaxed text-neutral-400 max-w-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            Professional boxing training designed to build{" "}
            <strong className="text-neutral-200 font-medium">
              confidence, strength,
            </strong>{" "}
            and the mindset of a true champion. Join hundreds of fighters who've
            found their edge.
          </motion.p>

          {/* Stats */}
          <motion.div
            className="flex items-center gap-6 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            {[
              { num: "340+", label: "Athletes Trained" },
              { num: "12", label: "Championship Titles" },
              { num: "15Y", label: "Experience" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                className="flex items-center gap-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.1 }}
              >
                {i > 0 && <div className="w-px h-10 bg-neutral-800" />}
                <div className="flex flex-col gap-0.5">
                  <span className="font-['Bebas_Neue'] text-3xl text-red-600 leading-none">
                    {s.num}
                  </span>
                  <span className="font-['Barlow_Condensed'] text-[0.65rem] tracking-[0.2em] uppercase text-neutral-500">
                    {s.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center lg:justify-start"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
          >
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="
                group relative overflow-hidden
                font-['Barlow_Condensed'] text-sm font-bold tracking-[0.2em] uppercase
                px-8 py-3.5 bg-red-600 text-white
                [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]
                hover:shadow-[0_8px_30px_rgba(220,38,38,0.4)]
                transition-all duration-300 cursor-pointer
              "
            >
              <a href="https://wa.me/201147720527?text=I'm%20coming%20from%20MR.Boxing%20website%20and%20i%20need%20to%20subscribe%20with%20you">
                <span className="absolute inset-0 bg-red-700 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2">
                  Start Training
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </span>
              </a>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.97 }}
              className="
                group relative overflow-hidden
                font-['Barlow_Condensed'] text-sm font-bold tracking-[0.2em] uppercase
                px-8 py-3.5 bg-transparent text-neutral-200
                border border-neutral-700
                [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]
                hover:border-red-600 hover:text-white
                transition-all duration-300 cursor-pointer
              "
            >
              <a href="https://youtube.com/shorts/exB4v9KPV8Q?si=4BWlKvg4R-7DxFaP">
                <span className="absolute inset-0 bg-white/5 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2">
                  Watch Video
                  <span className="text-xs group-hover:translate-x-1 transition-transform duration-300">
                    ▶
                  </span>
                </span>
              </a>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* ── IMAGE CONTENT ── */}
        <motion.div
          className="flex justify-center items-center"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className="relative w-full max-w-sm lg:max-w-md">
            {/* Dot grid decoration */}
            <motion.div
              className="absolute -bottom-8 -right-8 w-28 h-28 opacity-30 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #dc2626 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.3 }}
              transition={{ delay: 1.2 }}
            />

            {/* Image frame */}
            <motion.div
              className="group relative"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <motion.img
                src={hero}
                alt="Champion boxer"
                className="
                  relative z-10 w-full block rounded-sm
                  grayscale-[20%] contrast-105
                  transition-all duration-500
                "
                whileHover={{
                  filter: "grayscale(0%) contrast(110%)",
                  x: -8,
                  y: -8,
                }}
                transition={{ duration: 0.5 }}
              />

              {/* Red shadow layer */}
              <motion.span
                className="
                  absolute inset-0 rounded-sm z-0
                  bg-gradient-to-br from-red-600 to-red-900
                  transition-transform duration-500
                "
                initial={{ x: 8, y: 8 }}
                whileHover={{ x: 16, y: 16 }}
              />

              {/* Corner tag */}
              <motion.span
                className="
                  absolute top-4 -left-4 z-20
                  bg-red-600 text-white
                  font-['Barlow_Condensed'] text-[0.65rem] font-bold tracking-[0.2em] uppercase
                  px-3 py-1.5
                  [clip-path:polygon(0_0,100%_0,100%_70%,calc(100%-8px)_100%,0_100%)]
                "
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 }}
              >
                MR.Boxing
              </motion.span>

              {/* Watermark number */}
              <motion.span
                className="absolute bottom-4 right-4 z-20 font-['Bebas_Neue'] text-7xl leading-none text-white/6 pointer-events-none select-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                01
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
