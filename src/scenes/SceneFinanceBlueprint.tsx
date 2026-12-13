import { motion, AnimatePresence } from 'framer-motion';
import { BookOpenCheck, Calculator, Eye, ShieldCheck, Sparkles } from 'lucide-react';

interface SceneProps {
  beat: number;
}

const MILESTONES = [
  {
    lv: 1,
    verb: 'SEE',
    icon: Eye,
    color: '#38bdf8',
    personal: '50/30/20 Cashflow & AutoPay Leaks',
    aiConcept: 'Multimodal Vision + Constrained JSON',
    metaphor: 'Giving PaisaBot glasses & a strict spreadsheet template so blurry bills never become chatty guesses.',
    enterprise: 'Automated KYC & GST Invoice Ingestion',
  },
  {
    lv: 2,
    verb: 'CALCULATE',
    icon: Calculator,
    color: '#f5b942',
    personal: 'EMI GST, Nifty SIP & Direct MF Drag',
    aiConcept: 'Function Calling (Deterministic Tools)',
    metaphor: 'Splitting the pilot (LLM) from the flight computer (Python) so every rupee is 100.00% exact.',
    enterprise: 'Loan Pricing & Portfolio Risk Engines',
  },
  {
    lv: 3,
    verb: 'VERIFY',
    icon: BookOpenCheck,
    color: '#34d399',
    personal: '40-Page Bank T&Cs, CIBIL & RBI Policy',
    aiConcept: 'RAG Embeddings + Google Search Grounding',
    metaphor: 'Turning a closed-book memory test into an open-book exam with glowing sticky tabs on every clause.',
    enterprise: 'SEBI / RBI Compliance & Legal Audits',
  },
  {
    lv: 4,
    verb: 'PROTECT',
    icon: ShieldCheck,
    color: '#a78bfa',
    personal: '6-Month Emergency Shield & Local Privacy',
    aiConcept: 'Multi-Agent ADK + Local Open-Weights Gemma',
    metaphor: 'Separating the Analyst, Strategist & Compliance Officer so emotions can never blow up your savings.',
    enterprise: 'Fraud Ops, Wealth Advisory & HITL',
  },
];

export function SceneFinanceBlueprint({ beat }: SceneProps) {
  const activeIdx = Math.min(MILESTONES.length - 1, beat);
  const active = MILESTONES[activeIdx];
  const progressPct = (activeIdx / (MILESTONES.length - 1)) * 100;

  return (
    <div className="w-full h-full flex flex-col justify-center px-6 md:px-12 lg:px-20 py-4 gap-8 overflow-y-auto">
      {/* Cinema Header */}
      <div className="text-center max-w-4xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 text-xs md:text-sm font-mono-code uppercase tracking-[0.26em] text-[var(--accent-primary)] font-bold">
          <Sparkles className="w-4 h-4" />
          The Engineering Arc · From Poet to AI CFO
        </div>
        <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
          How We Level Up PaisaBot: Lv 1 → Lv 4
        </h2>
      </div>

      {/* CINEMATIC HORIZONTAL GLOWING JOURNEY TRACK (Zero Hollow Cards!) */}
      <div className="relative max-w-6xl w-full mx-auto pt-10 pb-4">
        {/* Background Rail */}
        <div className="absolute top-[5.25rem] left-[8%] right-[8%] h-1.5 rounded-full bg-white/10" />

        {/* Animated Glowing Progress Beam */}
        <motion.div
          className="absolute top-[5.25rem] left-[8%] h-1.5 rounded-full"
          animate={{ width: `${progressPct * 0.84}%` }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: 'linear-gradient(90deg, #38bdf8, #f5b942, #34d399, #a78bfa)',
            boxShadow: '0 0 24px rgba(245, 185, 66, 0.65)',
          }}
        />

        {/* Floating PaisaBot Gliding Above the Active Milestone! */}
        <motion.div
          className="hidden md:block absolute top-0 -translate-x-1/2 pointer-events-none z-20"
          animate={{ left: `${12.5 + activeIdx * 25}%` }}
          transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        >
          <div className="relative">
            <img
              src="/assets/paisabot.jpg"
              alt="PaisaBot leveling up"
              className="w-14 h-14 rounded-2xl object-cover border-2 shadow-2xl ambient-float"
              style={{
                borderColor: active.color,
                boxShadow: `0 0 28px ${active.color}88`,
              }}
            />
          </div>
        </motion.div>

        {/* 4 Glowing Milestone Nodes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10 pt-10">
          {MILESTONES.map((m, idx) => {
            const Icon = m.icon;
            const isActive = idx === activeIdx;
            const isUnlocked = idx <= activeIdx;
            return (
              <div
                key={m.lv}
                className="flex flex-col items-center text-center transition-all duration-300"
                style={{ opacity: isUnlocked ? 1 : 0.32 }}
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.18 : 0.96,
                    boxShadow: isActive ? `0 0 38px ${m.color}66` : 'none',
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-16 h-16 rounded-full flex items-center justify-center border-2 bg-[var(--bg-canvas)]"
                  style={{
                    borderColor: isUnlocked ? m.color : 'var(--border-subtle)',
                    color: m.color,
                  }}
                >
                  <Icon className="w-7 h-7" />
                </motion.div>

                <div
                  className="font-mono-code text-xs font-bold tracking-[0.2em] uppercase mt-3"
                  style={{ color: m.color }}
                >
                  LV {m.lv} · {m.verb}
                </div>
                <div className="font-heading text-lg md:text-xl font-bold text-[var(--text-primary)] mt-1 leading-tight">
                  {m.aiConcept.split('+')[0].trim()}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SINGLE CINEMATIC SPOTLIGHT STAGE FOR THE ACTIVE MILESTONE (Full Focus, Zero Empty Space!) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.lv}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl w-full mx-auto rounded-3xl p-6 md:p-8 border relative overflow-hidden"
          style={{
            background: `linear-gradient(125deg, color-mix(in srgb, ${active.color} 14%, var(--bg-card-solid)), var(--bg-card-solid) 65%)`,
            borderColor: `color-mix(in srgb, ${active.color} 55%, transparent)`,
            boxShadow: `0 24px 64px -18px ${active.color}44`,
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="px-3 py-1 rounded-full font-mono-code text-xs md:text-sm font-bold uppercase tracking-wider text-slate-950"
                  style={{ backgroundColor: active.color }}
                >
                  Level {active.lv} · {active.verb}
                </span>
                <span className="font-mono-code text-sm md:text-base font-bold text-[var(--text-primary)]">
                  {active.aiConcept}
                </span>
              </div>

              <p className="font-heading text-2xl md:text-3xl font-bold leading-snug text-[var(--text-primary)]">
                {active.metaphor}
              </p>
            </div>

            <div className="md:col-span-4 space-y-3 md:border-l md:border-[var(--border-subtle)] md:pl-6">
              <div>
                <div className="text-xs font-mono-code uppercase tracking-wider text-[var(--text-muted)] font-bold">
                  Your Personal Finance Win
                </div>
                <div className="text-base md:text-lg font-bold text-[var(--text-primary)] mt-0.5">
                  {active.personal}
                </div>
              </div>
              <div>
                <div className="text-xs font-mono-code uppercase tracking-wider text-[var(--text-muted)] font-bold">
                  Enterprise Banking Parallel
                </div>
                <div className="text-base md:text-lg font-bold mt-0.5" style={{ color: active.color }}>
                  {active.enterprise}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
