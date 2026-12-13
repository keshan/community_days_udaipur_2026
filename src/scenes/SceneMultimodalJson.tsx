import { motion } from 'framer-motion';
import { CheckCircle2, Eye, Flame, Lock, ShieldCheck, X } from 'lucide-react';
import { TRUE_FOOD_TOTAL, TRUE_LEAK_TOTAL } from '../data/indianDataset';

interface SceneProps {
  beat: number;
}

const BLOCKED_TOKENS = [
  '"Hey Dev! Sure, here is..."',
  '"Looks like roughly ₹600?"',
  '"Maybe cancel Netflix lol"',
];

const PASSED_JSON = [
  { merchant: 'StreamFlix 4K (Unused)', amount: 649, tag: 'Leak' },
  { merchant: 'CloudPro Trial Trap', amount: 899, tag: 'Leak' },
  { merchant: 'Gym Auto-Debit (41d idle)', amount: 1299, tag: 'Leak' },
  { merchant: 'Weekend Dinner Split', amount: 2180, tag: 'Want' },
];

export function SceneMultimodalJson({ beat }: SceneProps) {
  return (
    <div className="w-full h-full flex flex-col justify-start xl:justify-center px-6 md:px-10 lg:px-14 py-3 gap-4 overflow-y-auto">
      <div className="flex flex-wrap items-end justify-between gap-3 shrink-0">
        <div>
          <span className="text-xs md:text-sm font-mono-code uppercase tracking-[0.22em] text-[var(--accent-primary)] font-bold">
            Act II · AI Fundamental Explained: Image Patches + Constrained Decoding
          </span>
          <h2 className="font-heading text-2xl md:text-4xl font-bold mt-0.5">
            How Gemini &ldquo;Sees&rdquo; Receipts &amp; Locks Into Strict JSON
          </h2>
        </div>

        <div className="flex items-center gap-2 text-xs md:text-sm font-mono-code font-bold px-4 py-2 rounded-full glass-panel">
          <Eye className="w-4 h-4 text-[var(--accent-secondary)]" />
          <span>PaisaBot Lv 1 · Native Multimodality</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
        {/* 1. Native Multimodal Image Patch Grid */}
        <div className="md:col-span-4 glass-panel rounded-3xl p-5 flex flex-col justify-between gap-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-sm font-mono-code font-bold uppercase text-[var(--accent-secondary)]">
              1. Visual Patch Tokens
            </span>
            <span className="text-xs font-mono-code px-2.5 py-0.5 rounded-full font-bold" style={{ backgroundColor: 'var(--surface-sky)', color: 'var(--accent-secondary)' }}>
              Zero OCR
            </span>
          </div>

          <div className="relative rounded-2xl bg-[#fbf8f1] text-slate-900 p-4 font-mono-code text-sm shadow-xl overflow-hidden border border-slate-300">
            <div className="text-center border-b border-dashed border-slate-400 pb-2 mb-2">
              <div className="font-bold text-base">UPI &amp; AUTOPAY RECEIPT</div>
              <div className="text-xs text-slate-500">REF #4307192 · NOV</div>
            </div>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between"><span>Chai &amp; Samosa</span><b>₹140</b></div>
              <div className="flex justify-between"><span>Weekend Dinner</span><b>₹2,180</b></div>
              <div className="flex justify-between text-rose-700 font-bold"><span>StreamFlix 4K</span><span>₹649</span></div>
              <div className="flex justify-between text-rose-700 font-bold"><span>CloudPro Trial</span><span>₹899</span></div>
              <div className="flex justify-between text-rose-700 font-bold"><span>Gym AutoPay</span><span>₹1,299</span></div>
            </div>

            {/* Subtle pulsing 4x4 Vision Patch Grid + sleek laser sweep */}
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 pointer-events-none">
              {Array.from({ length: 16 }).map((_, idx) => (
                <div key={idx} className="border border-sky-400/35 bg-sky-400/[0.04]" />
              ))}
            </div>
            {beat >= 1 && (
              <div
                className="scan-beam absolute inset-x-0 top-0 h-14 pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, transparent, rgba(56,189,248,0.45), rgba(245,185,66,0.6), transparent)',
                  borderBottom: '2px solid #38bdf8',
                }}
              />
            )}
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-snug">
            <strong className="text-[var(--text-primary)]">How it works:</strong> Pixels are sliced into <em>image patch tokens</em> and enter the exact same Transformer as text!
          </p>
        </div>

        {/* 2. Clean Editorial SVG Constrained Decoding Gate */}
        <div className="md:col-span-5 glass-panel accent-ring rounded-3xl p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-mono-code font-bold uppercase text-[var(--accent-primary)] flex items-center gap-1.5">
              <Lock className="w-4 h-4" /> 2. Constrained Decoding Gate
            </span>
            <span className="text-xs font-mono-code px-2.5 py-0.5 rounded-full font-bold" style={{ backgroundColor: 'var(--surface-amber)', color: 'var(--accent-primary)' }}>
              JSON Schema Lock
            </span>
          </div>

          <div className="space-y-3 flex-1 flex flex-col justify-center">
            <div className="space-y-1.5">
              <div className="text-xs font-mono-code uppercase font-bold text-[var(--accent-danger)]">
                ✕ Blocked by Schema Grammar (Probability → 0%)
              </div>
              <div className="flex flex-wrap gap-2">
                {BLOCKED_TOKENS.map((tok, i) => (
                  <motion.span
                    key={tok}
                    initial={{ opacity: 0.9 }}
                    animate={{ opacity: beat >= 1 ? 0.5 : 0.9 }}
                    transition={{ delay: i * 0.08 }}
                    className="px-2.5 py-1 rounded-xl border font-mono-code text-xs line-through inline-flex items-center gap-1"
                    style={{
                      backgroundColor: 'var(--surface-danger)',
                      borderColor: 'color-mix(in srgb, var(--accent-danger) 40%, transparent)',
                      color: 'var(--accent-danger)',
                    }}
                  >
                    <X className="w-3.5 h-3.5" /> {tok}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="h-px bg-[var(--border-subtle)]" />

            <div className="space-y-2">
              <div className="text-xs font-mono-code uppercase font-bold text-[var(--accent-emerald)] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> ✓ Only Valid Typed JSON Passes Through
              </div>
              <div
                className="rounded-2xl border border-[var(--border-subtle)] p-3.5 font-mono-code text-sm space-y-2"
                style={{ backgroundColor: 'var(--surface-inset)' }}
              >
                {PASSED_JSON.map((row, idx) => (
                  <motion.div
                    key={row.merchant}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: beat >= 1 ? 1 : 0.28, x: beat >= 1 ? 0 : -8 }}
                    transition={{ delay: idx * 0.08 }}
                    className="pl-3 py-1.5 rounded-lg border-l-4 flex items-center justify-between gap-2"
                    style={{
                      backgroundColor: row.tag === 'Leak' ? 'var(--surface-danger)' : 'transparent',
                      borderLeftColor: row.tag === 'Leak' ? 'var(--accent-danger)' : 'var(--accent-emerald)',
                    }}
                  >
                    <span className="truncate font-semibold text-[var(--text-primary)]">{row.merchant}</span>
                    <span className="shrink-0 whitespace-nowrap">
                      <strong className="text-[var(--accent-primary)]">₹{row.amount}</strong>{' '}
                      <span style={{ color: row.tag === 'Leak' ? 'var(--accent-danger)' : 'var(--accent-emerald)' }} className="font-bold">
                        [{row.tag}]
                      </span>
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Exact Deterministic Audit */}
        <div className="md:col-span-3 glass-panel rounded-3xl p-5 flex flex-col justify-between gap-3">
          <div className="space-y-3.5">
            <span className="text-sm font-mono-code uppercase tracking-wider text-[var(--text-secondary)] font-bold block">
              3. Exact Python Sum
            </span>

            <motion.div
              initial={false}
              animate={{ opacity: beat >= 2 ? 1 : 0.25, y: beat >= 2 ? 0 : 10 }}
              className="space-y-3"
            >
              <div className="p-4 rounded-2xl border" style={{ backgroundColor: 'var(--surface-danger)', borderColor: 'color-mix(in srgb, var(--accent-danger) 40%, transparent)' }}>
                <div className="flex items-center gap-1.5 text-sm font-bold text-[var(--accent-danger)]">
                  <Flame className="w-5 h-5" /> Silent Leaks
                </div>
                <div className="font-mono-code text-3xl font-bold mt-1 text-[var(--text-primary)] whitespace-nowrap">
                  ₹{TRUE_LEAK_TOTAL.toLocaleString('en-IN')}/mo
                </div>
                <div className="text-sm text-[var(--text-secondary)] mt-1">
                  = <strong className="text-[var(--accent-danger)]">₹34,164/year</strong> saved!
                </div>
              </div>

              <div className="p-4 rounded-2xl border" style={{ backgroundColor: 'var(--surface-emerald)', borderColor: 'color-mix(in srgb, var(--accent-emerald) 40%, transparent)' }}>
                <div className="flex items-center gap-1.5 text-sm font-bold text-[var(--accent-emerald)]">
                  <CheckCircle2 className="w-5 h-5" /> Food Total
                </div>
                <div className="font-mono-code text-3xl font-bold mt-1 text-[var(--text-primary)] whitespace-nowrap">
                  ₹{TRUE_FOOD_TOTAL.toLocaleString('en-IN')}
                </div>
                <div className="text-sm text-[var(--text-secondary)] mt-0.5">
                  Computed from JSON.
                </div>
              </div>
            </motion.div>
          </div>

          <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] text-sm text-[var(--text-secondary)] leading-snug" style={{ backgroundColor: 'var(--surface-inset)' }}>
            <strong className="text-[var(--accent-primary)] block mb-0.5">Enterprise:</strong>
            KYC, GST invoice ingestion &amp; bank statement parsing.
          </div>
        </div>
      </div>
    </div>
  );
}
