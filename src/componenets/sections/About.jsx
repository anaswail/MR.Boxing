import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import ehab from "../../assets/ehab.webp";

export default function About() {
  const [statCounters, setStatCounters] = useState({
    athletes: 0,
    titles: 0,
    years: 0,
    retention: 0,
  });

  // Counter animation
  useEffect(() => {
    const animateValue = (start, end, key) => {
      let startTimestamp = null;
      const duration = 1800;

      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);

        setStatCounters((prev) => ({ ...prev, [key]: current }));

        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setStatCounters((prev) => ({ ...prev, [key]: end }));
        }
      };

      window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateValue(0, 340, "athletes");
          animateValue(0, 12, "titles");
          animateValue(0, 15, "years");
          animateValue(0, 98, "retention");
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );

    const statsEl = document.getElementById("stats-section");
    if (statsEl) observer.observe(statsEl);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-[#0a0a0a] py-32 px-6 w-full"
      id="about"
    >
      {/* Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none">
        <span className="text-[18vw] font-black text-white/5 tracking-wider font-['Bebas_Neue']">
          CHAMPION
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-12">
          <div className="w-10 h-0.5 bg-red-600" />
          <span className="uppercase tracking-[0.35em] text-sm font-bold text-red-600 font-['Barlow_Condensed']">
            Our Story · Est. 2015
          </span>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Left - Heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-['Bebas_Neue'] text-6xl md:text-7xl leading-none tracking-tight mb-8">
              <span className="block text-white">BUILT FOR</span>
              <span className="block text-transparent -webkit-text-stroke-2 text-stroke-red-600">
                THOSE WHO
              </span>
              <span className="block bg-linear-to-r from-red-600 via-red-500 to-red-700 bg-clip-text text-transparent">
                FIGHT
              </span>
            </h2>

            <p className="text-lg text-gray-400 leading-relaxed max-w-md mb-6">
              MR.Boxing Boxing Academy was founded on one principle:{" "}
              <strong className="text-gray-200">
                everyone deserves to train like a champion.
              </strong>
            </p>

            <p className="text-lg text-gray-400 leading-relaxed max-w-md">
              Our <strong className="text-gray-200">certified coaches</strong>{" "}
              have trained fighters across every level, from weekend warriors to
              national champions.
            </p>

            <div className="flex items-center gap-4 mt-10">
              <div className="w-8 h-px bg-red-600" />
              <span className="uppercase tracking-widest text-sm text-gray-500 font-medium">
                Cairo, Egypt · Main Gym
              </span>
            </div>
          </motion.div>

          {/* Right - Feature Cards */}
          <div className="space-y-6">
            {[
              {
                icon: "🥊",
                title: "Elite Technique",
                desc: "Footwork, combinations, and defensive mastery taught by coaches who’ve competed at the highest levels.",
              },
              {
                icon: "🔥",
                title: "Conditioning First",
                desc: "Our S&C programs are built around boxing — explosive power, endurance, and fight-ready fitness.",
              },
              {
                icon: "🧠",
                title: "Mental Edge",
                desc: "Strategy, composure, and ring IQ. Champions are made in the mind before they’re made in the gym.",
              },
              {
                icon: "🤝",
                title: "Brotherhood & Community",
                desc: "This isn’t a franchise. It’s a family. Every fighter who walks through the door belongs to something bigger.",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 8 }}
                className="group bg-white/5 border border-white/10 hover:border-red-600/30 hover:bg-red-950/10 p-8 grid grid-cols-[48px,1fr] gap-6 rounded-sm transition-all duration-300"
              >
                <div className="w-12 h-12 bg-red-950/50 border border-red-600/30 flex items-center justify-center text-3xl group-hover:bg-red-900/60 transition-colors rounded-sm clip-path-custom">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="uppercase tracking-widest text-sm font-bold text-gray-200 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-[15px] leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Bar */}
        <div
          id="stats-section"
          className="grid grid-cols-2 md:grid-cols-4 border border-white/10"
        >
          {[
            {
              num: statCounters.athletes,
              suffix: "+",
              label: "Athletes Trained",
              sub: "Across all weight classes",
            },
            {
              num: statCounters.titles,
              suffix: "",
              label: "Championship Titles",
              sub: "National & regional",
            },
            {
              num: statCounters.years,
              suffix: "",
              label: "Years in the Ring",
              sub: "Est. 2015, Cairo",
            },
            {
              num: statCounters.retention,
              suffix: "%",
              label: "Return Rate",
              sub: "Members who come back",
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 border-r border-white/10 last:border-r-0 hover:bg-red-950/10 transition-colors group"
            >
              <div className="font-['Bebas_Neue'] text-6xl text-red-600 mb-3 tabular-nums">
                {stat.num}
                {stat.suffix}
              </div>
              <div className="uppercase tracking-[0.25em] text-xs font-bold text-gray-500">
                {stat.label}
              </div>
              <div className="text-sm text-gray-600 mt-1">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Trainer Spotlight */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-red-600 to-red-800 translate-x-4 translate-y-4 rounded-sm -z-10" />
            <div className="relative aspect-4/5 bg-linear-to-br from-zinc-900 to-zinc-950 border border-white/10 flex items-center justify-center overflow-hidden">
              <motion.img
                src={ehab}
                alt="Champion boxer"
                className="
                                relative z-10 w-full block rounded-sm
                                grayscale-20 contrast-105
                                transition-all duration-500
                              "
                whileHover={{
                  filter: "grayscale(0%) contrast(110%)",
                }}
                transition={{ duration: 0.5 }}
              />
              <div className="absolute top-6 left-0 bg-red-600 text-white text-xs font-bold tracking-widest px-6 py-2 clip-path-custom">
                HEAD COACH
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <div className="uppercase tracking-[0.25em] text-xs font-bold text-gray-500">
                Head Coach · Founder
              </div>
              <h3 className="font-['Bebas_Neue'] text-6xl leading-none mt-2">
                Ehab <span className="text-red-600">Ashraf</span>
              </h3>
            </div>

            <p className="text-gray-400 leading-relaxed text-lg">
              With <strong>15 years of elite boxing experience</strong> and
              multiple Arab, African, and international titles, Ehab built
              MR.Boxing into one of Cairo’s leading boxing academies, helping
              shape the next generation of champions through discipline,
              passion, and world-class training.
            </p>

            <div className="space-y-4">
              {[
                "3× International Military Championship Gold Medalist (2021, 2022, 2024)",
                "African Championship Gold Medalist (2019, 2021 Military)",
                "Arab Professional Champion (2022)",
                "Continental Title Holder (2023)",
                "2× Arab Championship Gold Medalist (2017, 2018)",
                "Arab Union Championship Gold Medalist (2023)",
                "Mediterranean Games Silver Medalist (2019)",
                "Golden Belt Championship Silver Medalist (2017)",
                "Arab Championship Silver Medalist (2015)",
                "8× Consecutive National Champion",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-gray-400">
                  <div className="w-1.5 h-1.5 bg-red-600 flex-shrink-0" />
                  <span className="uppercase tracking-wider text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              <a href="https://wa.me/201147720527?text=I'm%20coming%20from%20MR.Boxing%20website%20and%20i%20need%20to%20subscribe%20with%20you">
                <button className="px-8 py-4 bg-red-600 hover:bg-red-700 transition-all active:scale-95 uppercase tracking-widest text-sm font-bold">
                  Train With Us →
                </button>
              </a>
              <a href="#packages">
                <button className="px-8 py-4 border border-gray-700 hover:border-red-600 text-gray-400 hover:text-white transition-all uppercase tracking-widest text-sm font-bold">
                  Our Programs
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
