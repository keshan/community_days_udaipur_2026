import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Calculator, Cpu, Dices, RotateCw, ShieldAlert } from 'lucide-react';

interface SceneProps {
  beat: number;
}

const TOKENS = [
  { text: 'Dev', id: 8412, color: '#94a3b8' },
  { text: 'spent', id: 4019, color: '#94a3b8' },
  { text: '₹140', id: 641, color: '#f5b942' },
  { text: 'Chai', id: 9204, color: '#38bdf8' },
  { text: '+', id: 10, color: '#64748b' },
  { text: '₹540', id: 782, color: '#f5b942' },
  { text: 'Swiggy', id: 5518, color: '#38bdf8' },
  { text: '+', id: 10, color: '#64748b' },
  { text: '₹2,180', id: 3109, color: '#f5b942' },
  { text: 'Dinner', id: 2290, color: '#38bdf8' },
];

const REEL_OUTCOMES = [
  { val: '₹4,820', prob: '38%', status: 'WRONG (-₹1,420)', ok: false },
  { val: '₹5,450', prob: '27%', status: 'WRONG (-₹790)', ok: false },
  { val: '₹3,990', prob: '16%', status: 'HALLUCINATED', ok: false },
  { val: '₹6,240', prob: '19%', status: 'LUCKY ROLL', ok: true },
];

export function SceneTokenMath({ beat }: SceneProps) {
  const [spinCount, setSpinCount] = useState(0);
  const [spinning, setSpinning] = useState(false);

  const triggerSpin = () => {
    setSpinning(true);
    window.setTimeout(() => {
      setSpinCount((c) => c + 1);
      setSpinning(false);
    }, 600);
  };

  useEffect(() => {
    if (beat >= 1 && spinCount === 0) {
      triggerSpin();
    }
  }, [beat, spinCount]);

  const currentRoll =
    spinCount === 0
      ? REEL_OUTCOMES[0]
      : REEL_OUTCOMES[(spinCount - 1) % REEL_OUTCOMES.length];

  return (
    <div className="w-full h-full flex flex-col justify-start xl:justify-center px-6 md:px-12 lg:px-16 py-3 gap-4 overflow-y-auto">
      <AnimatePresence mode="wait">
        {beat === 0 ? (
          /* Clean 3Blue1Brown-Style Choreographed SVG Token Slicing & Glowing Self-Attention Arcs */
          <motion.div
            key="explainer-tokens"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -36 }}
            transition={{ duration: 0.45 }}
            className="max-w-6xl w-full mx-auto space-y-5"
          >
            <div className="text-center space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs md:text-sm font-mono-code uppercase tracking-[0.24em] text-[var(--accent-secondary)] font-bold">
                <Cpu className="w-4 h-4" /> AI Fundamentals Explained · Inside The Transformer
              </div>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold">
                How an LLM Actually &ldquo;Reads&rdquo; Your Money
              </h2>
              <p className="text-base md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
                An LLM doesn&apos;t see rupees in a spreadsheet. It chops text into{' '}
                <strong className="text-[var(--accent-primary)]">Tokens</strong>, links meaning via{' '}
                <strong className="text-[var(--accent-secondary)]">Self-Attention</strong>, and predicts the next word.
              </p>
            </div>

            <div className="relative rounded-3xl p-6 md:p-8 glass-panel accent-ring overflow-hidden">
              {/* Crisp Glowing Self-Attention SVG Arcs with traveling light pulses */}
              <svg viewBox="0 0 960 120" className="w-full h-24 md:h-28 overflow-visible">
                <defs>
                  <linearGradient id="attnGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="50%" stopColor="#f5b942" />
                    <stop offset="100%" stopColor="#34d399" />
                  </linearGradient>
                </defs>
                {[
                  'M 325 110 Q 475 10 620 110',
                  'M 325 110 Q 615 -14 895 110',
                  'M 620 110 Q 760 22 895 110',
                  'M 235 110 Q 375 32 525 110',
                  'M 525 110 Q 670 28 805 110',
                ].map((d, i) => (
                  <g key={d}>
                    <motion.path
                      d={d}
                      fill="none"
                      stroke="url(#attnGrad)"
                      strokeWidth={i < 3 ? 3 : 2}
                      strokeOpacity={0.3}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, delay: 0.25 + i * 0.12 }}
                    />
                    <motion.path
                      d={d}
                      fill="none"
                      stroke="url(#attnGrad)"
                      strokeWidth={i < 3 ? 3 : 2}
                      strokeDasharray="16 28"
                      initial={{ strokeDashoffset: 180 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'linear', delay: i * 0.2 }}
                    />
                  </g>
                ))}
                <text x="480" y="20" textAnchor="middle" fill="#38bdf8" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">
                  SELF-ATTENTION: LINKS &ldquo;CHAI&rdquo; ↔ &ldquo;SWIGGY&rdquo; ↔ &ldquo;DINNER&rdquo; = FOOD CONTEXT
                </text>
              </svg>

              <div className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3 pt-1">
                {TOKENS.map((t, idx) => (
                  <motion.div
                    key={`${t.text}-${idx}`}
                    initial={{ opacity: 0, y: 18, scale: 0.88 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: idx * 0.05, type: 'spring', stiffness: 280, damping: 20 }}
                    className="px-3.5 py-2.5 rounded-2xl border flex flex-col items-center min-w-[74px]"
                    style={{
                      backgroundColor: 'var(--surface-inset)',
                      borderColor: `color-mix(in srgb, ${t.color} 55%, transparent)`,
                    }}
                  >
                    <span className="font-mono-code text-lg md:text-xl font-bold" style={{ color: t.color }}>
                      {t.text}
                    </span>
                    <span className="font-mono-code text-[11px] text-[var(--text-muted)] mt-0.5">
                      id:{t.id}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4 text-base md:text-lg">
                <span className="text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">Movie Analogy:</strong> Like a brilliant improv actor who read every finance book—speaks fluently, but guesses mental arithmetic!
                </span>
                <span className="font-mono-code text-sm font-bold text-[var(--accent-primary)] shrink-0">
                  Press → to watch it guess rupees!
                </span>
              </div>
            </div>
          </motion.div>
        ) : (
          /* SHOT 2 & 3: Token Slot Machine vs. Deterministic Calculator */
          <motion.div
            key="explainer-slot"
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center gap-5 h-full"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-sm font-mono-code uppercase tracking-[0.22em] text-[var(--accent-secondary)] font-bold">
                  Subtle AI Concept #1 · Probabilistic vs. Deterministic
                </span>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-1">
                  Why Did a Genius AI Fail 3rd-Grade Addition?
                </h2>
              </div>

              <button
                type="button"
                onClick={triggerSpin}
                className="px-4 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 cursor-pointer transition-transform active:scale-95"
                style={{
                  backgroundColor: 'var(--surface-danger)',
                  color: 'var(--accent-danger)',
                  border: '1px solid var(--accent-danger)',
                }}
              >
                <RotateCw className={`w-4 h-4 ${spinning ? 'animate-spin' : ''}`} />
                Spin LLM Token Dice Live!
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between gap-5">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl" style={{ backgroundColor: 'var(--surface-danger)', color: 'var(--accent-danger)' }}>
                    <Dices className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold">LLM = Token Slot Machine</h3>
                    <p className="text-sm md:text-base text-[var(--text-secondary)]">
                      Samples the most <em>probable</em> next token
                    </p>
                  </div>
                </div>

                <div
                  className="rounded-3xl p-6 border-2 text-center relative overflow-hidden"
                  style={{
                    backgroundColor: 'var(--surface-inset)',
                    borderColor: currentRoll.ok ? 'var(--accent-emerald)' : 'var(--accent-danger)',
                  }}
                >
                  <div className="text-xs font-mono-code uppercase tracking-widest text-[var(--text-muted)] mb-2">
                    Prompt: &ldquo;Dev&apos;s Total Food Spend = &rdquo;
                  </div>

                  <motion.div
                    key={`${spinCount}-${spinning}`}
                    initial={{ y: spinning ? -30 : 20, opacity: 0.2, filter: spinning ? 'blur(6px)' : 'blur(0px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 0.35 }}
                    className="font-mono-code text-5xl md:text-6xl font-bold tracking-tight"
                    style={{ color: currentRoll.ok ? 'var(--accent-emerald)' : 'var(--accent-danger)' }}
                  >
                    {spinning ? '₹?,???' : currentRoll.val}
                  </motion.div>

                  <div className="mt-3 flex items-center justify-center gap-3 text-sm font-mono-code">
                    <span className="px-3 py-1 rounded-full bg-white/10 text-[var(--text-primary)] font-bold">
                      Probability: {currentRoll.prob}
                    </span>
                    <span
                      className="px-3 py-1 rounded-full font-bold"
                      style={{
                        backgroundColor: currentRoll.ok ? 'var(--surface-emerald)' : 'var(--surface-danger)',
                        color: currentRoll.ok ? 'var(--accent-emerald)' : 'var(--accent-danger)',
                      }}
                    >
                      {currentRoll.status}
                    </span>
                  </div>
                </div>

                <p className="text-base text-[var(--text-secondary)] leading-snug">
                  <strong className="text-[var(--text-primary)]">Great for poetry &amp; emails.</strong> Disastrous when every rupee must be 100.00% exact.
                </p>
              </div>

              <div className="glass-panel accent-ring rounded-3xl p-6 flex flex-col justify-between gap-5">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl" style={{ backgroundColor: 'var(--surface-emerald)', color: 'var(--accent-emerald)' }}>
                    <Calculator className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold">Deterministic Code Engine</h3>
                    <p className="text-sm md:text-base text-[var(--text-secondary)]">
                      Same inputs → exact same answer forever
                    </p>
                  </div>
                </div>

                <div
                  className="rounded-3xl p-6 border-2 text-center space-y-2"
                  style={{ backgroundColor: 'var(--surface-emerald)', borderColor: 'var(--accent-emerald)' }}
                >
                  <div className="font-mono-code text-sm text-[var(--text-secondary)]">
                    sum([140, 540, 2180, 1460, 1920])
                  </div>
                  <div className="font-mono-code text-5xl md:text-6xl font-bold text-[var(--accent-emerald)]">
                    ₹6,240.00
                  </div>
                  <div className="text-sm font-mono-code font-bold text-[var(--accent-emerald)]">
                    100.00% REPEATABLE · ZERO HALLUCINATION ✓
                  </div>
                </div>

                <p className="text-base text-[var(--text-secondary)] leading-snug">
                  <strong className="text-[var(--text-primary)]">Golden Rule of Financial AI:</strong>{' '}
                  Let the LLM understand messy language &amp; PDFs —{' '}
                  <strong className="text-[var(--accent-primary)]">delegate all math to code!</strong>
                </p>
              </div>
            </div>

            <motion.div
              initial={false}
              animate={{ opacity: beat >= 2 ? 1 : 0, y: beat >= 2 ? 0 : 16 }}
              transition={{ duration: 0.45 }}
              className="glass-panel rounded-2xl px-6 py-3.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-l-4"
              style={{ borderLeftColor: 'var(--accent-primary)' }}
            >
              <div className="flex items-center gap-4">
                <Building2 className="w-7 h-7 text-[var(--accent-primary)] shrink-0" />
                <p className="text-base md:text-lg text-[var(--text-primary)]">
                  <strong>Enterprise Parallel:</strong> This exact split powers Indian loan underwriting, UPI fraud scoring &amp; RBI/SEBI wealth platforms.
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm font-mono-code font-bold text-[var(--accent-secondary)] shrink-0">
                <ShieldAlert className="w-5 h-5" /> Probabilistic Brain + Exact Code
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
