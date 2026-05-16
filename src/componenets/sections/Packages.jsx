import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const BOXING_PLANS = [
  {
    id: "kids",
    name: "Kids Class",
    tagline: "Build confidence & discipline",
    price: 350,
    frequency: "/ month",
    highlight: false,
    features: [
      "Fun beginner boxing sessions",
      "Fitness & coordination training",
      "Basic boxing techniques",
      "Safe group environment",
      "Professional coach supervision",
    ],
    cta: "Join Kids Class",
  },
  {
    id: "adults",
    name: "Adults Class",
    tagline: "Train harder, get stronger",
    price: 450,
    frequency: "/ month",
    highlight: true,
    badge: "Most Popular",
    features: [
      "Group boxing sessions",
      "Technique & combo training",
      "Conditioning & endurance workouts",
      "Bag work & partner drills",
      "Suitable for all levels",
    ],
    cta: "Join Adults Class",
  },
  {
    id: "private",
    name: "Private Group",
    tagline: "Personalized small-group training",
    price: 700,
    frequency: "/ month",
    highlight: false,
    features: [
      "Private training for 3–4 people",
      "Personalized coaching sessions",
      "Advanced technique improvement",
      "Focused fitness & conditioning",
      "Flexible training schedule",
    ],
    cta: "Book Private Group",
  },
];

const FITNESS_PLANS = [
  {
    id: "standard",
    name: "Standard Training",
    tagline: "Train consistently and improve your fitness",
    price: 700,
    frequency: "/ month",
    highlight: true,
    badge: "Most Popular",

    features: [
      "3 group training sessions/week",
      "Boxing fitness & cardio drills",
      "Strength and conditioning workouts",
      "Basic technique training",
      "Access to academy equipment",
      "Coach follow-up during sessions",
    ],
    cta: "Join Standard",
  },

  {
    id: "private",
    name: "Private Training",
    tagline: "Personal coaching focused on your goals",
    price: 1500,
    frequency: "/ month",
    highlight: false,
    features: [
      "Private one-on-one sessions",
      "Customized training program",
      "Advanced boxing techniques",
      "Personal fitness assessment",
      "Direct coach supervision",
      "Flexible training schedule",
      "Nutrition & recovery guidance",
    ],
    cta: "Start Private Training",
  },
];

function PlanCard({ plan, index, currency = "EGP" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
      className={`relative flex flex-col group ${
        plan.highlight
          ? "border border-red-600 bg-gradient-to-b from-red-950/30 to-zinc-950"
          : "border border-white/10 bg-white/[0.03] hover:border-white/20"
      } transition-all duration-300`}
    >
      {/* Top accent bar */}
      {plan.highlight && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
      )}

      {/* Badge */}
      {plan.badge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="bg-red-600 text-white text-[0.6rem] font-bold tracking-[0.25em] uppercase px-4 py-1">
            {plan.badge}
          </span>
        </div>
      )}

      <div className="p-8 flex flex-col flex-1">
        {/* Header */}
        <div className="mb-8">
          <p className="font-['Barlow_Condensed'] text-xs tracking-[0.3em] uppercase text-gray-500 mb-1">
            {plan.tagline}
          </p>
          <h3 className="font-['Bebas_Neue'] text-4xl text-white">
            {plan.name}
          </h3>
        </div>

        {/* Price */}
        <div className="flex items-end gap-1 mb-8 pb-8 border-b border-white/10">
          <span className="font-['Barlow_Condensed'] text-sm text-gray-500 mb-1">
            {currency}
          </span>
          <span className="font-['Bebas_Neue'] text-6xl leading-none text-white">
            {plan.price.toLocaleString()}
          </span>
          <span className="font-['Barlow_Condensed'] text-sm text-gray-500 mb-1">
            {plan.frequency}
          </span>
        </div>

        {/* Features */}
        <ul className="space-y-3 flex-1 mb-8">
          {plan.features.map((f, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className={`mt-0.5 w-4 h-4 flex-shrink-0 flex items-center justify-center border ${
                  plan.highlight
                    ? "border-red-600 text-red-600"
                    : "border-gray-700 text-gray-500"
                }`}
              >
                <svg
                  viewBox="0 0 12 12"
                  className="w-2.5 h-2.5 fill-current"
                  aria-hidden
                >
                  <path
                    d="M1 6l3.5 3.5L11 2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="square"
                  />
                </svg>
              </span>
              <span className="text-gray-400 text-sm leading-tight">{f}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href={`https://wa.me/201147720527?text=I'm%20coming%20from%20MR.Boxing%20website%20and%20I%20need%20to%20know%20more%20about%20${plan.id}%20plan`}
        >
          <button
            className={`w-full py-3.5 font-['Barlow_Condensed'] text-sm font-bold tracking-[0.2em] uppercase transition-all duration-300 active:scale-95 ${
              plan.highlight
                ? "bg-red-600 text-white hover:bg-red-700 hover:shadow-[0_8px_24px_rgba(220,38,38,0.35)]"
                : "border border-gray-700 text-gray-300 hover:border-red-600 hover:text-white"
            }`}
          >
            {plan.cta} →
          </button>
        </a>
      </div>
    </motion.div>
  );
}

export default function Packages() {
  const [activeTab, setActiveTab] = useState("boxing");
  const plans = activeTab === "boxing" ? BOXING_PLANS : FITNESS_PLANS;

  return (
    <section
      className="relative bg-[#0a0a0a] py-32 px-6 w-full overflow-hidden"
      id="packages"
    >
      {/* Background noise texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Watermark */}
      <div className="absolute bottom-0 right-0 select-none pointer-events-none overflow-hidden">
        <span className="block text-[20vw] font-black text-white/[0.025] tracking-tighter font-['Bebas_Neue'] leading-none">
          TRAIN
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-10 h-0.5 bg-red-600" />
          <span className="uppercase tracking-[0.35em] text-sm font-bold text-red-600 font-['Barlow_Condensed']">
            Training Systems
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <h2 className="font-['Bebas_Neue'] text-6xl md:text-7xl leading-none tracking-tight">
            <span className="block text-white">CHOOSE YOUR</span>
            <span className="block bg-gradient-to-r from-red-600 via-red-500 to-red-700 bg-clip-text text-transparent">
              SYSTEM
            </span>
          </h2>

          {/* Tab switcher */}
          <div className="flex items-center border border-white/10 self-start lg:self-auto">
            {["boxing", "fitness"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-8 py-3 font-['Barlow_Condensed'] text-sm font-bold tracking-[0.2em] uppercase transition-all duration-300 ${
                  activeTab === tab
                    ? "text-white"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="tab-bg"
                    className="absolute inset-0 bg-red-600"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {tab === "boxing" ? "🥊" : "🔥"} {tab}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* System descriptor */}
        <motion.p
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-gray-500 text-sm max-w-xl mb-12 font-['Barlow'] leading-relaxed"
        >
          {activeTab === "boxing"
            ? "Our boxing programs are built around technical mastery, competitive development, and real ring experience — guided by AIBA-certified coaches with proven national results."
            : "Our fitness system uses boxing methodology to forge athletic bodies — functional strength, explosive conditioning, and the mental discipline of a fighter without the competition pressure."}
        </motion.p>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-px bg-white/5">
          {plans.map((plan, i) => (
            <PlanCard key={`${activeTab}-${plan.id}`} plan={plan} index={i} />
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-8 flex items-center gap-3">
          <div className="w-5 h-px bg-gray-700" />
          <p className="text-gray-600 text-xs font-['Barlow'] tracking-wide">
            All plans include facility access · No joining fee · Cancel anytime
            · Prices in EGP
          </p>
        </div>
      </div>
    </section>
  );
}
