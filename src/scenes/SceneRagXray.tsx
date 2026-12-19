import { motion, AnimatePresence } from 'framer-motion';
import { BookOpenCheck, FileSearch, Globe, ShieldCheck, Sparkles } from 'lucide-react';

interface SceneProps {
  beat: number;
}

const CLAUSES = [
  {
    id: '11.2',
    sim: '0.94',
    title: 'Clause 11.2 · "No-Cost" EMI GST Trap',
    text: '18% GST is levied monthly on the underlying 16% p.a. interest component and is NEVER waived.',
    severity: 'warning',
  },
  {
    id: '14.3(b)',
    sim: '0.91',
    title: 'Clause 14.3(b) · Processing & Foreclosure',
    text: 'Non-refundable ₹1,499 + 18% GST (₹1,769) fee upfront; 3% principal penalty on foreclosure.',
    severity: 'warning',
  },
  {
    id: '18.1',
    sim: '0.89',
    title: 'Clause 18.1 · 1-Day Late & CIBIL Hit',
    text: '1 day late cancels ALL interest-free periods, triggers 3.6%/mo late interest + hurts CIBIL.',
    severity: 'danger',
  },
];

const NOISE_STARS = [
  { x: 110, y: 55, label: 'Lounge Access' },
  { x: 165, y: 125, label: 'Airport Perks' },
  { x: 120, y: 205, label: 'Fuel Surcharge' },
  { x: 255, y: 230, label: 'Reward Points' },
  { x: 430, y: 235, label: 'Card Replacement' },
];

const TARGET_STARS = [
  { x: 645, y: 62, label: 'Clause 11.2 · 18% GST', score: '0.94', color: '#f5b942' },
  { x: 695, y: 136, label: 'Clause 14.3(b) · ₹1,769 Fee', score: '0.91', color: '#f5b942' },
  { x: 638, y: 204, label: 'Clause 18.1 · 3.6%/mo Late', score: '0.89', color: '#fb7185' },
];

export function SceneRagXray({ beat }: SceneProps) {
  return (
    <div className="w-full h-full flex flex-col justify-start xl:justify-center px-6 md:px-12 lg:px-16 py-3 gap-4 overflow-y-auto">
      <AnimatePresence mode="wait">
        {beat === 0 ? (
          /* Crisp 3Blue1Brown-Style Animated SVG Vector Embedding Constellation (Open-Book Exam!) */
          <motion.div
            key="rag-constellation"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -36 }}
            transition={{ duration: 0.45 }}
            className="max-w-6xl w-full mx-auto space-y-4"
          >
            <div className="text-center space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs md:text-sm font-mono-code uppercase tracking-[0.24em] text-[var(--accent-secondary)] font-bold">
                <Sparkles className="w-4 h-4" /> AI Fundamental Explained · Embeddings &amp; RAG
              </div>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold">
                RAG = Giving AI an Open-Book Exam With Laser Tabs
              </h2>
              <p className="text-base md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
                A 42-page Credit Card PDF is split into chunks and mapped into{' '}
                <strong className="text-[var(--accent-primary)]">Embedding Vector Space</strong> — similar meanings live near each other!
              </p>
            </div>

            <div className="rounded-3xl p-5 md:p-6 glass-panel accent-ring relative overflow-hidden">
              <svg viewBox="0 0 900 275" className="w-full h-60 md:h-72 overflow-visible">
                {/* Coordinate grid + radial semantic rings */}
                <line x1="40" y1="255" x2="860" y2="255" stroke="var(--border-subtle)" strokeWidth="1.5" />
                <line x1="40" y1="15" x2="40" y2="255" stroke="var(--border-subtle)" strokeWidth="1.5" />
                <circle cx="380" cy="135" r="78" fill="none" stroke="rgba(56,189,248,0.12)" strokeDasharray="4 6" />
                <circle cx="380" cy="135" r="155" fill="none" stroke="rgba(56,189,248,0.08)" strokeDasharray="4 6" />
                <text x="52" y="30" fill="var(--text-muted)" fontSize="11" fontFamily="JetBrains Mono">
                  EMBEDDING VECTOR SPACE (SEMANTIC MEANING MAP)
                </text>

                {NOISE_STARS.map((s) => (
                  <g key={s.label}>
                    <circle cx={s.x} cy={s.y} r="6" fill="#64748b" opacity="0.55" />
                    <text x={s.x + 12} y={s.y + 4} fill="var(--text-muted)" fontSize="12" fontFamily="JetBrains Mono">
                      {s.label}
                    </text>
                  </g>
                ))}

                {/* Pulsing radar ring around Dev's Query Vector */}
                <motion.circle
                  cx="380"
                  cy="135"
                  r="18"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  initial={{ r: 12, opacity: 0.85 }}
                  animate={{ r: 58, opacity: 0 }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                />
                <circle cx="380" cy="135" r="22" fill="rgba(56,189,248,0.18)" />
                <circle cx="380" cy="135" r="10" fill="#38bdf8" />
                <text x="380" y="98" textAnchor="middle" fill="#38bdf8" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">
                  DEV&apos;S QUERY VECTOR
                </text>
                <text x="380" y="175" textAnchor="middle" fill="var(--text-secondary)" fontSize="12" fontFamily="Inter">
                  &ldquo;Hidden No-Cost EMI fees &amp; penalties?&rdquo;
                </text>

                {TARGET_STARS.map((t, idx) => (
                  <g key={t.label}>
                    <motion.line
                      x1="390"
                      y1="135"
                      x2={t.x}
                      y2={t.y}
                      stroke={t.color}
                      strokeWidth="3"
                      strokeDasharray="6 4"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.95 }}
                      transition={{ duration: 0.85, delay: 0.3 + idx * 0.2 }}
                    />
                    <motion.circle
                      cx={t.x}
                      cy={t.y}
                      r="11"
                      fill={t.color}
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.28, 1] }}
                      transition={{ duration: 0.5, delay: 0.6 + idx * 0.2 }}
                    />
                    <text x={t.x + 18} y={t.y - 2} fill={t.color} fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">
                      {t.label}
                    </text>
                    <text x={t.x + 18} y={t.y + 15} fill="var(--text-secondary)" fontSize="11" fontFamily="JetBrains Mono">
                      similarity: {t.score} ✓
                    </text>
                  </g>
                ))}
              </svg>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-base">
                <span className="text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">Why RAG beats guessing:</strong> Only the 3 highest-matching legal clauses are handed to Gemini before it writes a single word.
                </span>
                <span className="font-mono-code text-sm font-bold text-[var(--accent-primary)]">
                  Press → to inspect the retrieved clauses
                </span>
              </div>
            </div>
          </motion.div>
        ) : (
          /* SHOT 2 & 3: Retrieved Clauses + Grounded Verdict */
          <motion.div
            key="rag-verdict"
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center gap-4 h-full"
          >
            <div className="flex flex-wrap items-end justify-between gap-3 shrink-0">
              <div>
                <span className="text-sm font-mono-code uppercase tracking-[0.22em] text-[var(--accent-secondary)] font-bold">
                  Act III · PaisaBot Lv 3 · Retrieved Evidence + Live Search
                </span>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-0.5">
                  Every Claim Anchored to a Verifiable Clause
                </h2>
              </div>

              <div className="flex items-center gap-2 text-sm font-mono-code font-bold px-4 py-2 rounded-full glass-panel">
                <FileSearch className="w-4 h-4 text-[var(--accent-primary)]" />
                <span>Zero Memorization</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
              <div className="md:col-span-7 glass-panel rounded-3xl p-5 flex flex-col justify-center gap-3">
                {CLAUSES.map((c, idx) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-4 rounded-2xl border"
                    style={{
                      backgroundColor: c.severity === 'danger' ? 'var(--surface-danger)' : 'var(--surface-amber)',
                      borderColor: c.severity === 'danger' ? 'var(--accent-danger)' : 'var(--accent-primary)',
                    }}
                  >
                    <div className="flex items-center justify-between text-sm font-mono-code font-bold mb-1">
                      <span style={{ color: c.severity === 'danger' ? 'var(--accent-danger)' : 'var(--accent-primary)' }}>
                        {c.title}
                      </span>
                      <span className="text-xs text-[var(--accent-emerald)] font-bold">
                        Match {c.sim} ✓
                      </span>
                    </div>
                    <p className="text-base md:text-lg text-[var(--text-primary)] leading-snug">{c.text}</p>
                  </motion.div>
                ))}
              </div>

              <div className="md:col-span-5 glass-panel rounded-3xl p-5 flex flex-col justify-between gap-3 accent-ring">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3.5">
                    <img src="/assets/paisabot.jpg" alt="PaisaBot Lv 3" className="w-14 h-14 rounded-2xl object-cover border border-[var(--border-strong)]" />
                    <div>
                      <h3 className="font-heading font-bold text-2xl">Grounded Verdict</h3>
                      <p className="text-sm text-[var(--text-secondary)]">100% auditable citations</p>
                    </div>
                  </div>

                  <motion.div
                    initial={false}
                    animate={{ opacity: beat >= 2 ? 1 : 0.3, y: beat >= 2 ? 0 : 12 }}
                    className="space-y-3"
                  >
                    <div className="p-4 rounded-2xl border border-[var(--border-subtle)] space-y-1.5" style={{ backgroundColor: 'var(--surface-inset)' }}>
                      <div className="flex items-center gap-2 text-sm font-mono-code text-[var(--accent-emerald)] font-bold">
                        <BookOpenCheck className="w-5 h-5" /> Cited Answer (RAG)
                      </div>
                      <p className="text-base leading-snug text-[var(--text-primary)]">
                        &ldquo;Costs <strong>₹1,769 upfront</strong>{' '}
                        <span className="font-mono-code font-bold text-[var(--accent-primary)]">[14.3(b)]</span> +{' '}
                        <strong>18% GST</strong>{' '}
                        <span className="font-mono-code font-bold text-[var(--accent-primary)]">[11.2]</span>. 1 day late ={' '}
                        <strong>3.6%/mo late interest</strong>{' '}
                        <span className="font-mono-code font-bold text-[var(--accent-danger)]">[18.1]</span>.&rdquo;
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl border space-y-1.5" style={{ backgroundColor: 'var(--surface-sky)', borderColor: 'color-mix(in srgb, var(--accent-secondary) 40%, transparent)' }}>
                      <div className="flex items-center gap-2 text-sm font-mono-code text-[var(--accent-secondary)] font-bold">
                        <Globe className="w-5 h-5" /> + Google Search Grounding
                      </div>
                      <p className="text-sm md:text-base text-[var(--text-primary)] leading-snug">
                        Live <strong>RBI Repo Rates</strong>, <strong>Old vs. New Tax slabs</strong> &amp; SEBI circulars.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] flex items-center gap-2.5 text-sm text-[var(--text-secondary)]" style={{ backgroundColor: 'var(--surface-inset)' }}>
                      <ShieldCheck className="w-5 h-5 text-[var(--accent-emerald)] shrink-0" />
                      <span>
                        <strong className="text-[var(--text-primary)]">CIBIL Rule:</strong> Keep card usage &lt;<strong>30%</strong> &amp; auto-pay Total Due!
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
