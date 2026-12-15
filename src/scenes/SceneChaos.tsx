import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle2, HelpCircle, Smartphone, Sparkles, TrendingDown, XCircle } from 'lucide-react';
import { INDIAN_TRANSACTIONS, TRUE_FOOD_TOTAL, TRUE_LEAK_TOTAL } from '../data/indianDataset';
import { CountUpNumber } from '../components/CountUpNumber';

interface SceneProps {
  beat: number;
}

const POLL_OPTIONS = [
  { id: 'A', label: '₹12,000 / year', correct: false, detail: 'Way too low—three ₹649–₹1,299 AutoPays compound quietly!' },
  { id: 'B', label: '₹24,000 / year', correct: false, detail: 'Close, but still misses the gym + forgotten cloud trial.' },
  { id: 'C', label: '₹34,164 / year', correct: true, detail: 'BINGO! ₹2,847/mo × 12 — equal to 6 months of Nifty 50 SIP!' },
];

export function SceneChaos({ beat }: SceneProps) {
  const [revealedPoll, setRevealedPoll] = useState(false);
  const [selectedVote, setSelectedVote] = useState<string | null>(null);
  const phonePings = INDIAN_TRANSACTIONS.slice(0, 5);

  return (
    <div className="w-full h-full flex flex-col justify-center px-6 md:px-12 lg:px-16 py-4 gap-4 overflow-y-auto">
      <AnimatePresence mode="wait">
        {beat === 0 ? (
          /* SHOT 1: 3D Smartphone UPI Storm + Kinetic ₹65,000 → ₹1,420 Crash */
          <motion.div
            key="shot-phone"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center h-full"
          >
            {/* Left: Dev Shocked Portrait + Live Balance Crash */}
            <div className="md:col-span-7 space-y-5">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-mono-code text-sm font-bold uppercase tracking-widest"
                style={{ backgroundColor: 'var(--surface-amber)', color: 'var(--accent-primary)' }}
              >
                ACT I · NOVEMBER 29TH · MONTH-END SHOCK
              </div>

              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05]">
                The ₹65,000 Vanishing Act
              </h2>

              <div className="glass-panel accent-ring rounded-3xl p-6 flex flex-wrap items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <img
                    src="/assets/chaos.jpg"
                    alt="Dev shocked at his vanishing balance"
                    className="w-24 h-24 md:w-28 md:h-28 rounded-2xl object-contain bg-[#0b1020] border border-[var(--border-strong)] shrink-0"
                  />
                  <div>
                    <div className="text-xs md:text-sm font-mono-code uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                      1 Nov · Salary In
                    </div>
                    <div className="font-mono-code text-2xl md:text-3xl font-bold text-[var(--accent-emerald)] whitespace-nowrap">
                      +₹65,000
                    </div>
                  </div>
                </div>

                <TrendingDown className="w-9 h-9 text-[var(--accent-danger)] shrink-0 hidden sm:block" />

                <div>
                  <div className="text-xs md:text-sm font-mono-code uppercase tracking-wider text-[var(--accent-danger)] font-bold">
                    29 Nov · Balance Left
                  </div>
                  <div className="font-mono-code text-4xl md:text-6xl font-bold text-[var(--accent-danger)]">
                    <CountUpNumber from={65000} to={1420} durationMs={1600} trigger={true} />
                  </div>
                </div>
              </div>

              <p className="text-xl md:text-2xl text-[var(--text-secondary)] leading-relaxed">
                &ldquo;PaisaBot… <strong className="text-[var(--text-primary)]">47 UPI pings</strong> later, where did my salary go—and can I afford an ₹85,000 <strong className="text-[var(--accent-primary)]">PS5 + GTA 6 bundle</strong>?&rdquo;
              </p>
            </div>

            {/* Right: 3D-Tilted Smartphone Live UPI Notification Storm */}
            <div className="md:col-span-5 flex justify-center">
              <motion.div
                initial={{ rotateY: -12, rotateX: 4, opacity: 0 }}
                animate={{ rotateY: -6, rotateX: 2, opacity: 1 }}
                transition={{ duration: 0.7 }}
                className="w-full max-w-[380px] rounded-[2.4rem] p-4 border-2 border-[var(--border-strong)] shadow-2xl relative overflow-hidden"
                style={{
                  background: 'linear-gradient(160deg, #10192d 0%, #070b14 100%)',
                  boxShadow: '0 30px 70px rgba(0,0,0,0.6), 0 0 40px var(--glow-secondary)',
                }}
              >
                {/* Phone notch */}
                <div className="w-24 h-5 rounded-full bg-black mx-auto mb-3 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-sky-400/60" />
                </div>

                <div className="flex items-center justify-between px-2 mb-3 text-xs font-mono-code text-slate-400">
                  <span className="flex items-center gap-1.5 text-sky-300 font-bold">
                    <Smartphone className="w-4 h-4" /> LIVE BANK &amp; UPI ALERTS
                  </span>
                  <span>29 NOV</span>
                </div>

                <div className="space-y-2.5">
                  {phonePings.map((tx, idx) => (
                    <motion.div
                      key={tx.id}
                      initial={{ opacity: 0, y: -18, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        delay: 0.25 + idx * 0.22,
                        type: 'spring',
                        stiffness: 280,
                        damping: 22,
                      }}
                      className="p-3 rounded-2xl bg-slate-900/95 border border-slate-700/80 flex items-center justify-between gap-2 shadow-lg"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-mono-code px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold">
                            {tx.channel}
                          </span>
                          <span className="text-sm font-bold text-white truncate">
                            {tx.merchant}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono-code text-slate-400 truncate mt-0.5">
                          {tx.date} · Debited instantly
                        </div>
                      </div>
                      <span className="font-mono-code text-base font-bold text-rose-400 whitespace-nowrap shrink-0">
                        -₹{tx.amount.toLocaleString('en-IN')}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : beat === 1 ? (
          /* SHOT 2: Animated 50/30/20 Salary Waterfall + Interactive Crowd Vote Poll */
          <motion.div
            key="shot-waterfall"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-center gap-5 h-full"
          >
            <div>
              <span className="text-sm font-mono-code uppercase tracking-[0.22em] text-[var(--accent-primary)] font-bold">
                Personal Finance Reality Check · The 50 / 30 / 20 Rule
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold mt-1">
                Where Should ₹65,000 Go vs. Dev&apos;s Reality?
              </h2>
            </div>

            {/* Johnny Harris / NYT-Style Animated SVG Sankey Cashflow River */}
            <div className="glass-panel rounded-3xl p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-base font-bold">
                  Golden 50/30/20 Rule vs. Dev&apos;s Actual ₹65,000 Cashflow River
                </span>
                <span className="font-mono-code text-sm font-bold text-[var(--accent-danger)]">
                  Only 8% Wealth · 16% Silent Leaks!
                </span>
              </div>

              <svg viewBox="0 0 920 190" className="w-full h-40 md:h-44 overflow-visible">
                {/* Source Node: ₹65,000 Salary */}
                <rect x="8" y="25" width="128" height="140" rx="18" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="2" />
                <text x="72" y="82" textAnchor="middle" fill="#38bdf8" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">1 NOV SALARY</text>
                <text x="72" y="112" textAnchor="middle" fill="var(--text-primary)" fontSize="22" fontFamily="JetBrains Mono" fontWeight="700">₹65,000</text>

                {/* Flowing Cubic Bezier Sankey Streams */}
                {[
                  { d: 'M 136 52 C 340 52, 420 26, 650 26', w: 22, color: '#38bdf8', label: 'Needs (Rent & Bills)', pct: '32% · ₹20,800', y: 26 },
                  { d: 'M 136 86 C 340 86, 420 74, 650 74', w: 30, color: '#f5b942', label: 'Impulse Wants (Food/Shop)', pct: '44% · ₹28,600', y: 74 },
                  { d: 'M 136 122 C 340 122, 420 124, 650 124', w: 15, color: '#f43f5e', label: 'Silent AutoPay Leaks', pct: '16% · ₹2,847+/mo', y: 124 },
                  { d: 'M 136 150 C 340 150, 420 166, 650 166', w: 8, color: '#34d399', label: 'Nifty 50 SIP (Target: 20%)', pct: '8% · ₹5,000', y: 166 },
                ].map((stream, i) => (
                  <g key={stream.label}>
                    <motion.path
                      d={stream.d}
                      fill="none"
                      stroke={stream.color}
                      strokeWidth={stream.w}
                      strokeOpacity={0.28}
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, delay: i * 0.12 }}
                    />
                    <motion.path
                      d={stream.d}
                      fill="none"
                      stroke={stream.color}
                      strokeWidth={3}
                      strokeDasharray="10 14"
                      initial={{ strokeDashoffset: 120 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                    />
                    <circle cx="655" cy={stream.y} r="7" fill={stream.color} />
                    <text x="674" y={stream.y - 2} fill="var(--text-primary)" fontSize="14" fontFamily="Inter" fontWeight="700">
                      {stream.label}
                    </text>
                    <text x="674" y={stream.y + 15} fill={stream.color} fontSize="12" fontFamily="JetBrains Mono" fontWeight="700">
                      {stream.pct}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Interactive "Beat the AI" Audience Prediction Game! */}
            <div className="glass-panel accent-ring rounded-3xl p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-base md:text-lg font-bold text-[var(--accent-primary)]">
                  <HelpCircle className="w-5 h-5" />
                  AUDIENCE POLL: How much per year hides in Dev&apos;s 3 forgotten AutoPays?
                </div>
                <button
                  type="button"
                  onClick={() => setRevealedPoll((v) => !v)}
                  className="px-4 py-1.5 rounded-xl font-bold text-xs md:text-sm cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-primary)', color: '#070b14' }}
                >
                  {revealedPoll ? 'Hide Answer' : 'Reveal Answer'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {POLL_OPTIONS.map((opt) => {
                  const isWinner = revealedPoll && opt.correct;
                  const isPicked = selectedVote === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSelectedVote(opt.id);
                        setRevealedPoll(true);
                      }}
                      className="p-4 rounded-2xl border text-left transition-all cursor-pointer"
                      style={{
                        backgroundColor: isWinner
                          ? 'var(--surface-emerald)'
                          : isPicked && revealedPoll
                          ? 'var(--surface-danger)'
                          : 'var(--surface-inset)',
                        borderColor: isWinner
                          ? 'var(--accent-emerald)'
                          : isPicked
                          ? 'var(--accent-primary)'
                          : 'var(--border-subtle)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-code text-xs font-bold px-2 py-0.5 rounded bg-white/10">
                          Option {opt.id}
                        </span>
                        {isWinner && <CheckCircle2 className="w-5 h-5 text-[var(--accent-emerald)]" />}
                      </div>
                      <div className="font-mono-code text-2xl font-bold mt-2 text-[var(--text-primary)]">
                        {opt.label}
                      </div>
                      {revealedPoll && (
                        <p className="text-xs md:text-sm text-[var(--text-secondary)] mt-1.5 leading-snug">
                          {opt.detail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          /* SHOT 3: Naive AI Hallucination Showdown */
          <motion.div
            key="shot-hallucination"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-center gap-5 h-full"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/paisabot.jpg"
                  alt="Naive PaisaBot Lv 0"
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-[var(--accent-danger)]"
                />
                <div>
                  <span className="text-sm font-mono-code uppercase tracking-[0.2em] text-[var(--accent-danger)] font-bold flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> PaisaBot Lv 0 · Raw Prompt Output
                  </span>
                  <h2 className="font-heading text-3xl md:text-5xl font-bold mt-0.5">
                    Polite. Confident. Completely Wrong.
                  </h2>
                </div>
              </div>
              <span
                className="px-4 py-2 rounded-2xl font-mono-code text-sm font-bold flex items-center gap-2"
                style={{ backgroundColor: 'var(--surface-danger)', color: 'var(--accent-danger)' }}
              >
                <Sparkles className="w-4 h-4" /> 3 Fatal Hallucinations
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel rounded-3xl p-6 flex flex-col justify-between gap-4 border-t-4"
                style={{ borderTopColor: 'var(--accent-danger)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-base font-bold text-[var(--accent-danger)]">
                    <XCircle className="w-5 h-5" /> Wrong Addition
                  </span>
                  <span className="font-mono-code text-sm font-bold text-[var(--accent-danger)]">
                    -₹1,420 error
                  </span>
                </div>
                <p className="text-lg md:text-xl text-[var(--text-primary)] leading-snug">
                  &ldquo;You spent <strong className="line-through text-[var(--accent-danger)]">₹4,820</strong> on food.&rdquo;
                </p>
                <div className="p-4 rounded-2xl font-mono-code" style={{ backgroundColor: 'var(--surface-emerald)' }}>
                  <div className="text-xs uppercase font-bold text-[var(--accent-emerald)]">Exact Ground Truth</div>
                  <div className="text-3xl font-bold text-[var(--accent-emerald)] mt-0.5">
                    ₹{TRUE_FOOD_TOTAL.toLocaleString('en-IN')}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-panel rounded-3xl p-6 flex flex-col justify-between gap-4 border-t-4"
                style={{ borderTopColor: 'var(--accent-danger)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-base font-bold text-[var(--accent-danger)]">
                    <XCircle className="w-5 h-5" /> Blind to Leaks
                  </span>
                  <span className="font-mono-code text-sm font-bold text-[var(--accent-danger)]">
                    Missed 3 Apps
                  </span>
                </div>
                <p className="text-lg md:text-xl text-[var(--text-primary)] leading-snug">
                  &ldquo;Your recurring bills look completely normal!&rdquo;
                </p>
                <div className="p-4 rounded-2xl font-mono-code" style={{ backgroundColor: 'var(--surface-emerald)' }}>
                  <div className="text-xs uppercase font-bold text-[var(--accent-emerald)]">Hidden Dead AutoPays</div>
                  <div className="text-3xl font-bold text-[var(--accent-emerald)] mt-0.5">
                    ₹{TRUE_LEAK_TOTAL.toLocaleString('en-IN')}/mo
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-panel rounded-3xl p-6 flex flex-col justify-between gap-4 border-t-4"
                style={{ borderTopColor: 'var(--accent-primary)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-base font-bold text-[var(--accent-primary)]">
                    <AlertTriangle className="w-5 h-5" /> Blind Approval
                  </span>
                </div>
                <p className="text-lg md:text-xl text-[var(--text-primary)] leading-snug">
                  &ldquo;0% No-Cost EMI is free! Go buy the ₹85,000 PS5 + GTA 6 bundle today!&rdquo;
                </p>
                <div className="p-4 rounded-2xl font-mono-code" style={{ backgroundColor: 'var(--surface-danger)' }}>
                  <div className="text-xs uppercase font-bold text-[var(--accent-danger)]">Hidden Reality</div>
                  <div className="text-xl font-bold text-[var(--accent-danger)] mt-0.5">
                    18% GST + ₹1,769 Fee + 43% APR Trap
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
