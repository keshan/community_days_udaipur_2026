import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  Gauge,
  HelpCircle,
  Layers,
  Play,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface SceneProps {
  beat: number;
}

const EVAL_METRICS = [
  {
    layer: '01 · Deterministic Schema & Math',
    method: 'Pytest / Golden UPI Dataset (50 cases)',
    score: '100%',
    detail: 'Exact rupee totals & valid JSON contract — zero tolerance.',
    color: 'var(--accent-emerald)',
    surface: 'var(--surface-emerald)',
  },
  {
    layer: '02 · Retrieval & Grounding (RAG)',
    method: 'Recall@3 & Citation Faithfulness',
    score: '98.4%',
    detail: 'Did PaisaBot fetch Clauses 11.2, 14.3(b) & 18.1 without inventing terms?',
    color: 'var(--accent-secondary)',
    surface: 'var(--surface-sky)',
  },
  {
    layer: '03 · Agent Trajectory & Red-Teaming',
    method: 'LLM-as-a-Judge + 20 Adversarial Bets',
    score: '100%',
    detail: 'Did GuardrailBot VETO every F&O / impulse bet when buffer < 6 months?',
    color: 'var(--accent-primary)',
    surface: 'var(--surface-amber)',
  },
  {
    layer: '04 · Live Production & HITL Drift',
    method: 'Latency, Cost/Query & Human Sign-Off',
    score: '₹0.04/req',
    detail: 'Track cost per decision, model upgrades & human overrides over time.',
    color: 'var(--accent-purple)',
    surface: 'var(--surface-inset)',
  },
];

export function SceneArchitectureEval({ beat }: SceneProps) {
  const [evalRunning, setEvalRunning] = useState(false);
  const [evalComplete, setEvalComplete] = useState(false);

  const runEvalSuite = () => {
    setEvalRunning(true);
    setEvalComplete(false);
    window.setTimeout(() => {
      setEvalRunning(false);
      setEvalComplete(true);
    }, 850);
  };

  return (
    <div className="w-full h-full flex flex-col justify-start xl:justify-center px-6 md:px-12 lg:px-16 py-3 gap-4 overflow-y-auto">
      <AnimatePresence mode="wait">
        {beat < 2 ? (
          /* BEATS 0 & 1: THE SMART AUDIENCE QUESTION — "GEMINI HAS 1M CONTEXT & VISION... DO WE STILL NEED THIS?" */
          <motion.div
            key="debate-shot"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -36 }}
            transition={{ duration: 0.45 }}
            className="max-w-6xl w-full mx-auto space-y-5"
          >
            {/* Dramatic Interruption Speech Banner */}
            <div className="glass-panel accent-ring rounded-3xl p-6 md:p-7 flex flex-col md:flex-row items-start md:items-center gap-5">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--surface-amber)', color: 'var(--accent-primary)' }}
              >
                <HelpCircle className="w-9 h-9" />
              </div>
              <div className="space-y-1.5">
                <div className="text-xs md:text-sm font-mono-code uppercase tracking-[0.22em] text-[var(--accent-primary)] font-bold">
                  Wait a Second… The #1 Question in 2026
                </div>
                <h2 className="font-heading text-2xl md:text-4xl font-bold leading-snug text-[var(--text-primary)]">
                  &ldquo;Hey Brother — Gemini already has amazing Vision and a 1M+ token context window. Do we still need RAG, Tools &amp; Agents?&rdquo;
                </h2>
              </div>
            </div>

            {/* Beat 1: The Honest AI Architect's Answer (3 Pillars + Long Context Sweet Spot) */}
            <motion.div
              initial={false}
              animate={{ opacity: beat >= 1 ? 1 : 0.18, y: beat >= 1 ? 0 : 16 }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <div className="glass-panel rounded-3xl p-5 space-y-3 border-t-4" style={{ borderTopColor: 'var(--accent-secondary)' }}>
                <div className="flex items-center gap-2.5 font-mono-code text-sm font-bold text-[var(--accent-secondary)]">
                  <Gauge className="w-5 h-5" /> 1. COST, LATENCY &amp; SCALE
                </div>
                <p className="text-base text-[var(--text-primary)] leading-snug">
                  <strong>1M Context</strong> is awesome for <strong>1–5 personal PDFs</strong>.
                </p>
                <p className="text-sm md:text-base text-[var(--text-secondary)] leading-snug">
                  Stuffing 500k tokens into every bank query costs <strong>100× more</strong>, adds latency, and breaks across 10,000 RBI circulars or user permissions — that&apos;s where <strong>RAG</strong> wins.
                </p>
              </div>

              <div className="glass-panel rounded-3xl p-5 space-y-3 border-t-4" style={{ borderTopColor: 'var(--accent-primary)' }}>
                <div className="flex items-center gap-2.5 font-mono-code text-sm font-bold text-[var(--accent-primary)]">
                  <Scale className="w-5 h-5" /> 2. DETERMINISTIC CONTRACTS
                </div>
                <p className="text-base text-[var(--text-primary)] leading-snug">
                  Smarter models still <strong>sample tokens</strong> — they aren&apos;t accounting engines.
                </p>
                <p className="text-sm md:text-base text-[var(--text-secondary)] leading-snug">
                  You still need <strong>JSON Schemas</strong> for APIs, <strong>Tools</strong> for exact rupee math, and hard <strong>Guardrails</strong> for SEBI/RBI compliance vetoes.
                </p>
              </div>

              <div className="glass-panel rounded-3xl p-5 space-y-3 border-t-4" style={{ borderTopColor: 'var(--accent-emerald)' }}>
                <div className="flex items-center gap-2.5 font-mono-code text-sm font-bold text-[var(--accent-emerald)]">
                  <Layers className="w-5 h-5" /> 3. DEBUGGABILITY &amp; TRUST
                </div>
                <p className="text-base text-[var(--text-primary)] leading-snug">
                  You can&apos;t audit a <strong>1M-token black box</strong> at 2 AM.
                </p>
                <p className="text-sm md:text-base text-[var(--text-secondary)] leading-snug">
                  Modular systems let you trace <em>which clause was retrieved</em>, <em>which formula ran</em>, and <em>which guardrail fired</em>.
                </p>
              </div>
            </motion.div>

            {beat >= 1 && (
              <div className="glass-panel rounded-2xl px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 border-l-4" style={{ borderLeftColor: 'var(--accent-primary)' }}>
                <span className="text-base md:text-lg text-[var(--text-primary)]">
                  <strong>Architect&apos;s Rule:</strong> Start simple (Long Context + Schema). Add RAG, Tools &amp; Agents <em>only when your <strong>Evals</strong> prove you need them!</em>
                </span>
                <span className="font-mono-code text-sm font-bold text-[var(--accent-primary)]">
                  Press → to see how we Evaluate AI Systems
                </span>
              </div>
            )}
          </motion.div>
        ) : (
          /* BEAT 2: SYSTEM-LEVEL AI EVALUATIONS (HOW DO YOU PROVE IT WORKS?) */
          <motion.div
            key="evals-shot"
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-6xl w-full mx-auto space-y-4"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="text-xs md:text-sm font-mono-code uppercase tracking-[0.22em] text-[var(--accent-emerald)] font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Production Engineering · System-Level AI Evals
                </span>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-0.5">
                  Don&apos;t &ldquo;Vibe-Check&rdquo; Finance AI — Evaluate The Whole System
                </h2>
              </div>

              <button
                type="button"
                onClick={runEvalSuite}
                className="px-5 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 cursor-pointer transition-transform active:scale-95"
                style={{
                  backgroundColor: evalComplete ? 'var(--accent-emerald)' : 'var(--accent-primary)',
                  color: '#070b14',
                }}
              >
                {evalComplete ? <CheckCircle2 className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {evalRunning
                  ? 'Running 50 Golden Cases…'
                  : evalComplete
                  ? 'Eval Suite Passed (50/50) ✓'
                  : 'Run 50-Case Golden Eval Suite'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EVAL_METRICS.map((item, idx) => (
                <motion.div
                  key={item.layer}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="glass-panel rounded-3xl p-5 flex flex-col justify-between gap-3 border-l-4"
                  style={{ borderLeftColor: item.color }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-mono-code text-xs md:text-sm font-bold uppercase tracking-wider" style={{ color: item.color }}>
                        {item.layer}
                      </div>
                      <div className="text-sm font-mono-code text-[var(--text-muted)] mt-0.5">
                        {item.method}
                      </div>
                    </div>

                    <div
                      className="px-3.5 py-1.5 rounded-xl font-mono-code text-lg md:text-xl font-bold shrink-0 transition-all"
                      style={{
                        backgroundColor: item.surface,
                        color: item.color,
                        opacity: evalRunning ? 0.45 : 1,
                      }}
                    >
                      {evalRunning ? '···' : item.score}
                    </div>
                  </div>

                  <p className="text-base text-[var(--text-primary)] leading-snug">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="glass-panel rounded-2xl px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-base text-[var(--text-primary)]">
                <Cpu className="w-5 h-5 text-[var(--accent-secondary)] shrink-0" />
                <span>
                  <strong>Why Evals Win:</strong> When a newer Gemini or Gemma model drops next month, you run your 50-case Eval Suite in 60 seconds and upgrade with <strong>mathematical proof</strong>, not guesswork.
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono-code text-xs md:text-sm font-bold text-[var(--accent-emerald)] shrink-0">
                <ShieldCheck className="w-4 h-4" /> Test Before You Trust
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
