import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  Search,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';

interface SceneProps {
  beat: number;
}

export function SceneMultiAgent({ beat }: SceneProps) {
  const [riskyTest, setRiskyTest] = useState(false);

  return (
    <motion.div
      animate={riskyTest ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
      transition={{ duration: 0.42 }}
      className="w-full h-full flex flex-col justify-center px-6 md:px-12 lg:px-16 py-3 gap-3.5 overflow-y-auto relative"
    >
      {/* Dramatic Full-Stage Guardrail Veto Shield Banner */}
      <AnimatePresence>
        {riskyTest && (
          <motion.div
            initial={{ opacity: 0, scale: 1.15, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="rounded-2xl px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 text-white shadow-2xl shrink-0 border-2 border-rose-300/60"
            style={{
              background: 'linear-gradient(90deg, #9f1239, #e11d48, #be123c)',
              boxShadow: '0 0 50px rgba(225, 29, 72, 0.65)',
            }}
          >
            <div className="flex items-center gap-3.5">
              <ShieldAlert className="w-9 h-9 shrink-0 animate-pulse" />
              <div>
                <div className="font-mono-code text-xs uppercase tracking-[0.2em] font-bold text-rose-100">
                  GUARDRAIL SHIELD · REAL-TIME POLICY VETO
                </div>
                <div className="font-heading text-lg md:text-2xl font-bold">
                  BLOCKED ₹50,000 Weekly F&amp;O Bet — Emergency Fund (2.1m) is below Dev&apos;s 6-Month Floor!
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setRiskyTest(false)}
              className="px-4 py-2 rounded-xl bg-white text-rose-800 font-bold text-sm cursor-pointer shrink-0"
            >
              Reset Plan
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap items-end justify-between gap-3 shrink-0">
        <div>
          <span className="text-sm font-mono-code uppercase tracking-[0.22em] text-[var(--accent-primary)] font-bold">
            Act IV · PaisaBot Lv 4 · Multi-Agent Orchestration &amp; Guardrails
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-0.5">
            Mission Control: Dev&apos;s 3-Agent AI CFO
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setRiskyTest((v) => !v)}
          className="px-5 py-2.5 rounded-2xl text-sm md:text-base font-bold flex items-center gap-2 cursor-pointer transition-all"
          style={
            riskyTest
              ? { backgroundColor: 'var(--accent-danger)', color: '#ffffff' }
              : {
                  backgroundColor: 'var(--surface-amber)',
                  color: 'var(--accent-primary)',
                  border: '1px solid var(--border-strong)',
                }
          }
        >
          <Zap className="w-4 h-4" />
          {riskyTest ? 'Reset to Balanced Plan' : 'Test Risky ₹50k F&O Trade Live!'}
        </button>
      </div>

      {/* Hero Trio Artwork Banner + Curved Bezier Fiber-Optic Neural Pulses */}
      <div
        className="relative rounded-3xl overflow-hidden border bg-[#0b1020] h-40 md:h-48 shrink-0 flex items-center justify-center transition-all"
        style={{
          borderColor: riskyTest ? '#f43f5e' : 'var(--border-subtle)',
          boxShadow: riskyTest ? '0 0 36px rgba(244,63,94,0.45)' : undefined,
        }}
      >
        <img
          src="/assets/trio.jpg"
          alt="PaisaBot Multi-Agent Squad: Auditor, Strategist, and Guardrail"
          className="w-full h-full object-contain relative z-10"
        />

        {/* Animated Neural Flow Pulses */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 900 200" preserveAspectRatio="none">
          <path d="M 230 110 Q 340 45 450 110" fill="none" stroke="rgba(245,185,66,0.28)" strokeWidth="2.5" strokeDasharray="6 6" />
          <path d="M 450 110 Q 560 45 670 110" fill="none" stroke={riskyTest ? 'rgba(244,63,94,0.5)' : 'rgba(52,211,153,0.28)'} strokeWidth="2.5" strokeDasharray="6 6" />
          {beat >= 1 && (
            <motion.circle
              r="7"
              fill="#f5b942"
              initial={{ cx: 230, cy: 110, opacity: 0 }}
              animate={{ cx: [230, 340, 450], cy: [110, 72, 110], opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          {beat >= 2 && (
            <motion.circle
              r="7"
              fill={riskyTest ? '#f43f5e' : '#34d399'}
              initial={{ cx: 450, cy: 110, opacity: 0 }}
              animate={{ cx: [450, 560, 670], cy: [110, 72, 110], opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
            />
          )}
        </svg>

        <div className="absolute bottom-2.5 inset-x-5 flex items-center justify-between text-xs md:text-sm font-mono-code">
          <span className="px-3 py-1 rounded-full bg-[#0b1020]/90 border border-amber-400/50 text-amber-300 font-bold">
            01 · Auditor Bot
          </span>
          <ArrowRight className="w-5 h-5 text-slate-400 hidden sm:block" />
          <span className="px-3 py-1 rounded-full bg-[#0b1020]/90 border border-emerald-400/50 text-emerald-300 font-bold">
            02 · Strategist Bot
          </span>
          <ArrowRight className="w-5 h-5 text-slate-400 hidden sm:block" />
          <span className="px-3 py-1 rounded-full bg-[#0b1020]/90 border border-sky-400/50 text-sky-300 font-bold">
            03 · Guardrail Bot
          </span>
        </div>
      </div>

      {/* 3 Agent Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 min-h-0">
        <motion.div
          initial={false}
          animate={{ opacity: beat >= 1 ? 1 : 0.38, y: beat >= 1 ? 0 : 8 }}
          className="glass-panel rounded-2xl p-5 flex flex-col justify-between border-t-4"
          style={{ borderTopColor: beat >= 1 ? 'var(--accent-primary)' : 'transparent' }}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm md:text-base font-mono-code font-bold text-[var(--accent-primary)]">
                <Search className="w-5 h-5" /> AUDITOR
              </span>
              <span className="text-xs font-mono-code font-bold px-2.5 py-0.5 rounded-lg" style={{ backgroundColor: 'var(--surface-amber)', color: 'var(--accent-primary)' }}>
                Fraud Ops
              </span>
            </div>
            <ul className="text-sm md:text-base text-[var(--text-primary)] space-y-1.5 font-mono-code">
              <li>• Leaks: <strong className="text-[var(--accent-danger)]">₹2,847/mo</strong></li>
              <li>• Safety Buffer: <strong className="text-[var(--accent-primary)]">2.1 mos</strong></li>
              <li>• Target Floor: <strong>6.0 mos (₹2.04L)</strong></li>
            </ul>
          </div>
          <div className="text-xs md:text-sm font-mono-code font-bold text-[var(--accent-primary)] pt-2.5 mt-2 border-t border-[var(--border-subtle)]">
            → Passes JSON audit to Strategist
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: beat >= 2 ? 1 : 0.38, y: beat >= 2 ? 0 : 8 }}
          className="glass-panel rounded-2xl p-5 flex flex-col justify-between border-t-4"
          style={{ borderTopColor: beat >= 2 ? 'var(--accent-emerald)' : 'transparent' }}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm md:text-base font-mono-code font-bold text-[var(--accent-emerald)]">
                <TrendingUp className="w-5 h-5" /> STRATEGIST
              </span>
              <span className="text-xs font-mono-code font-bold px-2.5 py-0.5 rounded-lg" style={{ backgroundColor: 'var(--surface-emerald)', color: 'var(--accent-emerald)' }}>
                Wealth Tech
              </span>
            </div>
            {riskyTest ? (
              <div className="p-3 rounded-xl border text-sm md:text-base text-[var(--text-primary)] leading-snug" style={{ backgroundColor: 'var(--surface-danger)', borderColor: 'var(--accent-danger)' }}>
                <strong className="text-[var(--accent-danger)]">Risky Prompt:</strong> &ldquo;Put ₹50,000 emergency cash into Weekly F&amp;O options!&rdquo;
              </div>
            ) : (
              <ul className="text-sm md:text-base text-[var(--text-primary)] space-y-1.5 font-mono-code">
                <li>• Kill 3 leaks (+₹2,847/mo)</li>
                <li>• Skip EMI; buy cash in 4 mos</li>
                <li>• Automate <strong className="text-[var(--accent-emerald)]">₹14,500/mo</strong> Wealth</li>
              </ul>
            )}
          </div>
          <div className="text-xs md:text-sm font-mono-code font-bold text-[var(--accent-emerald)] pt-2.5 mt-2 border-t border-[var(--border-subtle)]">
            → Submits to Guardrail Policy Check
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: beat >= 3 || riskyTest ? 1 : 0.38, y: beat >= 3 || riskyTest ? 0 : 8 }}
          className="glass-panel rounded-2xl p-5 flex flex-col justify-between border-t-4 transition-colors"
          style={{
            borderTopColor: riskyTest ? 'var(--accent-danger)' : beat >= 3 ? 'var(--accent-secondary)' : 'transparent',
            backgroundColor: riskyTest ? 'var(--surface-danger)' : undefined,
          }}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm md:text-base font-mono-code font-bold" style={{ color: riskyTest ? 'var(--accent-danger)' : 'var(--accent-secondary)' }}>
                <ShieldCheck className="w-5 h-5" /> GUARDRAIL
              </span>
              <span className="text-xs font-mono-code font-bold px-2.5 py-0.5 rounded-lg" style={{ backgroundColor: 'var(--surface-sky)', color: 'var(--accent-secondary)' }}>
                SEBI / RBI
              </span>
            </div>
            {riskyTest ? (
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-white text-sm font-bold" style={{ backgroundColor: 'var(--accent-danger)' }}>
                  <AlertOctagon className="w-4 h-4" /> ACTION VETOED!
                </div>
                <p className="text-sm md:text-base text-[var(--text-primary)] leading-snug">
                  <strong>Human-in-the-Loop required.</strong> High-leverage derivatives blocked until 6-month buffer is funded.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm font-bold" style={{ backgroundColor: 'var(--surface-emerald)', color: 'var(--accent-emerald)' }}>
                  <CheckCircle2 className="w-4 h-4" /> POLICY PASSED ✓
                </div>
                <p className="text-sm md:text-base text-[var(--text-secondary)] leading-snug">
                  Emergency shield prioritized, debt avoided, every calculation verified via tools.
                </p>
              </div>
            )}
          </div>
          <div className="text-xs md:text-sm font-mono-code font-bold text-[var(--accent-secondary)] pt-2.5 mt-2 border-t border-[var(--border-subtle)]">
            Google ADK + Antigravity (AGY)
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
