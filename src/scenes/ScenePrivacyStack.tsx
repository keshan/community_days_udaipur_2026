import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cloud,
  Database,
  Laptop,
  Lock,
  Play,
  Server,
  Shield,
  Sparkles,
  Wifi,
  WifiOff,
} from 'lucide-react';

interface SceneProps {
  beat: number;
  liveMode: boolean;
  geminiApiKey: string;
}

const SAMPLE_QUESTIONS = [
  'Old vs. New Tax Regime for ₹12L salary?',
  'How much do I save in 5 years by cancelling 3 AutoPay leaks?',
  'ELSS tax-saver vs. 6-month Emergency Fund first?',
];

const SIMULATED_RESPONSES: Record<string, string> = {
  'Old vs. New Tax Regime for ₹12L salary?':
    '[Search Grounding] Latest Union Budget New Tax Regime slabs + ₹75,000 standard deduction fetched.\n[Calculator Tool] Without ₹3.75L+ in HRA/80C/80D deductions, New Regime saves Dev more take-home cash with zero forced lock-ins.\n[Guardrail] Verify with Form-16 / CA before filing.',
  'How much do I save in 5 years by cancelling 3 AutoPay leaks?':
    '[Calculator Tool] (649 + 899 + 1,299) × 12 = ₹34,164/yr exact cash saved.\n[Strategist] Invested into a 12% Direct Nifty 50 SIP for 5 years → ~₹2.34 Lakhs wealth created!',
  'ELSS tax-saver vs. 6-month Emergency Fund first?':
    '[Guardrail Policy #1] Emergency Fund is ₹72,000 (2.1m vs 6m floor ₹2.04L).\n[Strategist] Build a Liquid Fund / Sweep FD first so emergencies never force 3.6%/mo late credit card debt.',
};

export function ScenePrivacyStack({ beat, liveMode, geminiApiKey }: SceneProps) {
  const [selectedQ, setSelectedQ] = useState(SAMPLE_QUESTIONS[0]);
  const [output, setOutput] = useState(SIMULATED_RESPONSES[SAMPLE_QUESTIONS[0]]);
  const [loading, setLoading] = useState(false);

  const runPaisaBot = async (question: string) => {
    setSelectedQ(question);
    if (!liveMode || !geminiApiKey.trim()) {
      setLoading(true);
      setOutput('');
      window.setTimeout(() => {
        setOutput(SIMULATED_RESPONSES[question] ?? SIMULATED_RESPONSES[SAMPLE_QUESTIONS[0]]);
        setLoading(false);
      }, 300);
      return;
    }

    setLoading(true);
    setOutput('Calling Gemini 2.5 Flash live…');
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiApiKey.trim()
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are PaisaBot (Auditor + Strategist + Guardrail). Dev earns ₹65,000/mo in India, has ₹72,000 emergency fund (2.1 months), ₹2,847/mo unused subscriptions, and ₹5,000/mo Nifty SIP. Answer concisely in 3 short tagged lines ([Auditor], [Strategist], [Guardrail]): ${question}`,
                  },
                ],
              },
            ],
          }),
        }
      );
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? SIMULATED_RESPONSES[question];
      setOutput(text);
    } catch {
      setOutput(`[Stage Fallback] ${SIMULATED_RESPONSES[question]}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-center px-6 md:px-12 lg:px-16 py-4 gap-4 overflow-y-auto">
      <div className="flex flex-wrap items-end justify-between gap-3 shrink-0">
        <div>
          <span className="text-sm font-mono-code uppercase tracking-[0.22em] text-[var(--accent-secondary)] font-bold">
            Act IV · Privacy &amp; The Google AI Builder Stack
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-0.5">
            &ldquo;Wait — Should I Upload My Real Bank PDF?&rdquo;
          </h2>
        </div>

        <span className="inline-flex items-center gap-2 text-sm font-mono-code font-bold px-4 py-2 rounded-full glass-panel">
          <Lock className="w-4 h-4 text-[var(--accent-emerald)]" />
          Privacy-First Architecture
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel rounded-3xl p-5 space-y-3 border-l-4"
          style={{ borderLeftColor: 'var(--accent-emerald)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl" style={{ backgroundColor: 'var(--surface-emerald)', color: 'var(--accent-emerald)' }}>
                <Laptop className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-xl md:text-2xl font-bold">Private Personal Path</h3>
                <p className="text-sm text-[var(--text-secondary)]">Zero PDFs leave your laptop</p>
              </div>
            </div>
            <span className="font-mono-code text-xs md:text-sm px-3 py-1 rounded-full font-bold shrink-0" style={{ backgroundColor: 'var(--surface-emerald)', color: 'var(--accent-emerald)' }}>
              Local Gemma
            </span>
          </div>

          <p className="text-base text-[var(--text-secondary)] leading-snug">
            Prototype in <strong className="text-[var(--text-primary)]">Google AI Studio</strong> with synthetic data, then run Google&apos;s open-weights{' '}
            <strong className="text-[var(--accent-emerald)]">Gemma</strong> locally for your real HDFC/SBI/ICICI statements.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.08 }}
          className="glass-panel rounded-3xl p-5 space-y-3 border-l-4"
          style={{ borderLeftColor: 'var(--accent-primary)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl" style={{ backgroundColor: 'var(--surface-amber)', color: 'var(--accent-primary)' }}>
                <Cloud className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-xl md:text-2xl font-bold">Enterprise Fintech Path</h3>
                <p className="text-sm text-[var(--text-secondary)]">Zero-retention cloud governance</p>
              </div>
            </div>
            <span className="font-mono-code text-xs md:text-sm px-3 py-1 rounded-full font-bold shrink-0" style={{ backgroundColor: 'var(--surface-amber)', color: 'var(--accent-primary)' }}>
              Google Cloud
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs md:text-sm font-mono-code font-semibold">
            <div className="p-2.5 rounded-xl border border-[var(--border-subtle)] flex items-center gap-1.5" style={{ backgroundColor: 'var(--surface-inset)' }}>
              <Sparkles className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>Antigravity</span>
            </div>
            <div className="p-2.5 rounded-xl border border-[var(--border-subtle)] flex items-center gap-1.5" style={{ backgroundColor: 'var(--surface-inset)' }}>
              <Shield className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
              <span>Google ADK</span>
            </div>
            <div className="p-2.5 rounded-xl border border-[var(--border-subtle)] flex items-center gap-1.5" style={{ backgroundColor: 'var(--surface-inset)' }}>
              <Server className="w-4 h-4 text-[var(--accent-emerald)] shrink-0" />
              <span>Cloud Run</span>
            </div>
            <div className="p-2.5 rounded-xl border border-[var(--border-subtle)] flex items-center gap-1.5" style={{ backgroundColor: 'var(--surface-inset)' }}>
              <Database className="w-4 h-4 text-[var(--accent-purple)] shrink-0" />
              <span>BigQuery</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Console */}
      <motion.div
        initial={false}
        animate={{ opacity: beat >= 1 ? 1 : 0.35, y: beat >= 1 ? 0 : 12 }}
        className="glass-panel accent-ring rounded-3xl p-5 flex flex-col gap-3 flex-1 min-h-0"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-mono-code font-bold text-[var(--accent-primary)]">
            <Play className="w-4 h-4" />
            LIVE PAISABOT CONSOLE (CLICK ANY SCENARIO ON STAGE)
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs md:text-sm font-mono-code font-semibold px-3 py-1 rounded-full border border-[var(--border-subtle)]">
            {liveMode && geminiApiKey ? (
              <>
                <Wifi className="w-4 h-4 text-[var(--accent-emerald)]" /> Live Gemini 2.5 Flash
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-[var(--accent-primary)]" /> Wi-Fi-Safe Stage Mode (L)
              </>
            )}
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {SAMPLE_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => runPaisaBot(q)}
              className="px-4 py-2 rounded-xl text-sm md:text-base transition-all cursor-pointer border font-medium"
              style={
                selectedQ === q
                  ? { borderColor: 'var(--accent-primary)', backgroundColor: 'var(--surface-amber)', color: 'var(--text-primary)' }
                  : { borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface-inset)', color: 'var(--text-secondary)' }
              }
            >
              {q}
            </button>
          ))}
        </div>

        <div
          className="flex-1 rounded-2xl border border-[var(--border-subtle)] p-4 font-mono-code text-base md:text-lg leading-relaxed whitespace-pre-wrap text-[var(--text-primary)] overflow-y-auto"
          style={{ backgroundColor: 'var(--surface-inset)' }}
        >
          {loading ? (
            <span className="text-[var(--accent-secondary)]">
              PaisaBot Squad reasoning (Auditor → Calculator → Guardrail)…
            </span>
          ) : (
            output
          )}
        </div>
      </motion.div>
    </div>
  );
}
