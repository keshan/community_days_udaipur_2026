import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { Check, Code2, Copy, Maximize2, Play, Sparkles, Terminal } from 'lucide-react';
import { AI_STUDIO_LAB_1, AI_STUDIO_LAB_2 } from '../data/indianDataset';
import { COLAB_NB_1_URL } from '../components/WorkshopKitPage';
import { QrSpotlightOverlay } from '../components/QrSpotlightOverlay';

interface SceneLabProps {
  labNumber: 1 | 2;
  beat: number;
  onOpenKit: () => void;
}

const COLAB_SNIPPETS = {
  1: `from google import genai
from google.genai import types
from pydantic import BaseModel

class Transaction(BaseModel):
    merchant: str
    amount_inr: float
    bucket: Literal["Need", "Want", "Leak", "Wealth"]

res = client.models.generate_content(
    model="gemini-2.5-flash",
    contents=DEV_RAW_UPI_LOG,
    config=types.GenerateContentConfig(
        response_mime_type="application/json",
        response_schema=MonthlyAudit,
        temperature=0.0,
    ),
)`,
  2: `res = client.models.generate_content(
    model="gemini-2.5-flash",
    contents=f"Cite [Clause] IDs for all hidden EMI fees:\\n{APEXBANK_KFS}",
    config=types.GenerateContentConfig(
        system_instruction="ONLY cite facts inside the document.",
        tools=[{"google_search": {}}],  # Live RBI + Tax Search!
        temperature=0.0,
    ),
)`,
};

const LIVE_OUTPUTS = {
  1: `{
  "transactions": [
    { "merchant": "StreamFlix 4K (Unused)", "amount_inr": 649,  "bucket": "Leak" },
    { "merchant": "CloudPro Free Trial",    "amount_inr": 899,  "bucket": "Leak" },
    { "merchant": "Gym Auto-Debit (41d)",   "amount_inr": 1299, "bucket": "Leak" },
    { "merchant": "Weekend Dinner Split",   "amount_inr": 2180, "bucket": "Want" }
  ]
}
// Python sum(leaks) => ₹2,847/mo = ₹34,164/year saved ✓`,
  2: `🚨 Hidden "No-Cost EMI" Charges Caught:
• 18% monthly GST on 16% p.a. interest [Clause 11.2]
• ₹1,499 + 18% GST (₹1,769) upfront processing fee [Clause 14.3(b)]
• 1 day late => 3.6%/mo late interest cascade + ₹1,300 fee [Clause 18.1]

🌐 [Google Search Grounding] Verified live RBI Repo Rate & Union Budget New Tax Regime slabs.`,
};

export function SceneLab({ labNumber, beat, onOpenKit }: SceneLabProps) {
  const [viewMode, setViewMode] = useState<'studio' | 'colab'>('studio');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [manualQrOpen, setManualQrOpen] = useState(false);
  const lab = labNumber === 1 ? AI_STUDIO_LAB_1 : AI_STUDIO_LAB_2;
  const qrUrl =
    viewMode === 'colab'
      ? COLAB_NB_1_URL
      : 'https://dev-paisabot-ai-finance-891121067050.asia-south1.run.app/?mode=kit';
  const qrSpotlightOpen = beat >= 4 || manualQrOpen;

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {}
  };

  const steps =
    labNumber === 1
      ? [
          { title: '1. Paste System Role', desc: 'Set PaisaBot as a strict extractor that never invents numbers.' },
          { title: '2. Lock JSON Schema', desc: 'Toggle Structured Output ON (or response_schema in Colab).' },
          { title: '3. Feed Dev’s UPI Chaos', desc: 'Drop raw Indian UPI/AutoPay lines into the prompt.' },
          { title: '4. Hit Run Together!', desc: 'Watch exact JSON stream out & expose ₹34,164/yr in leaks!' },
        ]
      : [
          { title: '1. Enable Search Grounding', desc: 'Switch ON "Grounding with Google Search" in Tools.' },
          { title: '2. Mandate [Clause] Citations', desc: 'Tell PaisaBot: never invent policy terms outside the PDF.' },
          { title: '3. Paste ApexBank Fine Print', desc: 'Feed the Key Fact Statement clauses right into context.' },
          { title: '4. Audit Live Together!', desc: 'Catch the 18% GST, ₹1,769 fee, 3.6%/mo late interest & live RBI rate!' },
        ];

  const activeStep = Math.min(3, beat);

  return (
    <div className="w-full h-full flex flex-col justify-center px-6 md:px-12 lg:px-16 py-4 gap-4 overflow-y-auto">
      {/* Header with Studio / Colab Live Toggle */}
      <div className="flex flex-wrap items-end justify-between gap-3 shrink-0">
        <div>
          <span className="text-sm font-mono-code uppercase tracking-[0.22em] text-[var(--accent-emerald)] font-bold">
            Follow Along Live With Me · Checkpoint #{labNumber} (No Silent Waiting!)
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mt-0.5">{lab.title}</h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 glass-panel p-1 rounded-2xl">
            <button
              type="button"
              onClick={() => setViewMode('studio')}
              className="px-3.5 py-1.5 rounded-xl text-xs md:text-sm font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              style={
                viewMode === 'studio'
                  ? { backgroundColor: 'var(--accent-primary)', color: '#070b14' }
                  : { color: 'var(--text-secondary)' }
              }
            >
              <Sparkles className="w-4 h-4" /> AI Studio (No-Code)
            </button>
            <button
              type="button"
              onClick={() => setViewMode('colab')}
              className="px-3.5 py-1.5 rounded-xl text-xs md:text-sm font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              style={
                viewMode === 'colab'
                  ? { backgroundColor: 'var(--accent-secondary)', color: '#070b14' }
                  : { color: 'var(--text-secondary)' }
              }
            >
              <Code2 className="w-4 h-4" /> Colab Notebook
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenKit}
            className="px-3.5 py-2 rounded-2xl glass-panel hover:border-[var(--accent-primary)] text-xs md:text-sm font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-[var(--accent-primary)]" /> Kit (W)
          </button>
        </div>
      </div>

      {/* Main Split: Click-By-Click Follow-Along Guide + Live Simulated AI Studio / Colab Screen */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
        {/* Left: 4 Synchronized Click-Along Steps + Compact QR */}
        <div className="md:col-span-5 flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            {steps.map((s, idx) => {
              const isCurrent = idx === activeStep;
              const isDone = idx < activeStep;
              return (
                <motion.div
                  key={s.title}
                  animate={{
                    scale: isCurrent ? 1.02 : 0.99,
                    opacity: idx <= activeStep ? 1 : 0.42,
                  }}
                  className="glass-panel rounded-2xl p-3.5 md:p-4 border-l-4 transition-all"
                  style={{
                    borderLeftColor: isCurrent
                      ? 'var(--accent-primary)'
                      : isDone
                      ? 'var(--accent-emerald)'
                      : 'transparent',
                    backgroundColor: isCurrent ? 'var(--surface-amber)' : undefined,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-lg text-[var(--text-primary)]">
                      {s.title}
                    </h3>
                    {isDone && <Check className="w-5 h-5 text-[var(--accent-emerald)]" />}
                    {isCurrent && (
                      <span className="text-[11px] font-mono-code font-bold px-2 py-0.5 rounded-full bg-[var(--accent-primary)] text-slate-950">
                        DO THIS NOW
                      </span>
                    )}
                  </div>
                  <p className="text-sm md:text-base text-[var(--text-secondary)] mt-0.5 leading-snug">
                    {s.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Dynamic QR: AI Studio Hub in studio mode, direct 1-click Google Colab in colab mode! */}
          <div className="glass-panel rounded-2xl p-3.5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setManualQrOpen(true)}
              title="Click (or press → after Step 4) to zoom QR for the auditorium"
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <div className="relative p-1.5 bg-white rounded-xl shrink-0 transition-transform group-hover:scale-105">
                <QRCodeSVG value={qrUrl} size={74} level="M" />
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[var(--accent-primary)] text-slate-950 flex items-center justify-center shadow">
                  <Maximize2 className="w-3 h-3" />
                </span>
              </div>
              <div className="text-xs md:text-sm">
                <div className="font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                  {viewMode === 'colab'
                    ? 'Scan to Open Directly in Colab'
                    : 'Scan for AI Studio + Colab Kit'}
                </div>
                <div className="font-mono-code text-xs text-[var(--text-muted)]">
                  {viewMode === 'colab'
                    ? '01_Dev_PaisaBot_AI_in_Finance_Workshop.ipynb'
                    : 'Prompts + 1-Click Colab Notebooks'}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => copyText('prompt', lab.userPrompt)}
              className="px-3 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-mono-code font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
              style={{ backgroundColor: 'var(--surface-amber)', color: 'var(--accent-primary)' }}
            >
              {copiedKey === 'prompt' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy Prompt
            </button>
          </div>
        </div>

        {/* Right: LIVE INTERACTIVE MOCK SCREEN (Shows exact AI Studio UI or Colab Cell as you click →!) */}
        <div className="md:col-span-7 glass-panel accent-ring rounded-3xl p-5 flex flex-col justify-between gap-3 overflow-hidden">
          {/* Fake Browser / Colab Window Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="ml-2 font-mono-code text-xs md:text-sm font-bold text-[var(--text-secondary)] truncate">
                {viewMode === 'studio'
                  ? 'aistudio.google.com · Gemini 2.5 Flash'
                  : 'Google Colab · 01_Dev_PaisaBot.ipynb'}
              </span>
            </div>
            <span
              className="px-3 py-1 rounded-full font-mono-code text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: activeStep >= 3 ? 'var(--surface-emerald)' : 'var(--surface-sky)',
                color: activeStep >= 3 ? 'var(--accent-emerald)' : 'var(--accent-secondary)',
              }}
            >
              <Play className="w-3.5 h-3.5" />
              {activeStep >= 3 ? 'OUTPUT VERIFIED ✓' : `STEP ${activeStep + 1} / 4`}
            </span>
          </div>

          {/* Dynamic Workspace Body */}
          <div className="flex-1 flex flex-col gap-3 min-h-0 overflow-y-auto">
            {viewMode === 'studio' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 flex-1">
                <div className="lg:col-span-8 space-y-2.5 flex flex-col">
                  <div
                    className="p-3 rounded-xl border transition-all"
                    style={{
                      backgroundColor: 'var(--surface-inset)',
                      borderColor: activeStep === 0 ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    }}
                  >
                    <div className="text-[11px] font-mono-code uppercase font-bold text-[var(--accent-primary)] mb-1">
                      System Instructions
                    </div>
                    <p className="font-mono-code text-xs md:text-sm text-[var(--text-primary)] line-clamp-3">
                      {lab.systemInstruction}
                    </p>
                  </div>

                  <div
                    className="p-3 rounded-xl border transition-all"
                    style={{
                      backgroundColor: 'var(--surface-inset)',
                      borderColor: activeStep === 2 ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    }}
                  >
                    <div className="text-[11px] font-mono-code uppercase font-bold text-[var(--accent-secondary)] mb-1">
                      User Input
                    </div>
                    <pre className="font-mono-code text-xs text-[var(--text-secondary)] whitespace-pre-wrap line-clamp-4">
                      {lab.userPrompt}
                    </pre>
                  </div>
                </div>

                {/* Right Sidebar Toggles */}
                <div
                  className="lg:col-span-4 p-3 rounded-xl border space-y-2.5"
                  style={{
                    backgroundColor: 'var(--surface-inset)',
                    borderColor: activeStep === 1 ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="text-[11px] font-mono-code uppercase font-bold text-[var(--text-muted)]">
                    Run Settings
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono-code">
                    <span>Temperature</span>
                    <strong className="text-[var(--accent-emerald)]">0.0</strong>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono-code">
                    <span>{labNumber === 1 ? 'Structured JSON' : 'Google Search'}</span>
                    <span
                      className="px-2 py-0.5 rounded-full font-bold text-[10px]"
                      style={{
                        backgroundColor: activeStep >= 1 ? 'var(--accent-emerald)' : 'var(--border-subtle)',
                        color: activeStep >= 1 ? '#070b14' : 'var(--text-muted)',
                      }}
                    >
                      {activeStep >= 1 ? 'ON ✓' : 'OFF'}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <pre
                className="p-4 rounded-2xl border border-[var(--border-subtle)] font-mono-code text-xs md:text-sm leading-relaxed overflow-x-auto text-[var(--text-primary)]"
                style={{ backgroundColor: 'var(--surface-inset)' }}
              >
                {COLAB_SNIPPETS[labNumber]}
              </pre>
            )}

            {/* Animated Live Result Drawer on Beat 3 */}
            <AnimatePresence>
              {activeStep >= 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl border-2 font-mono-code text-xs md:text-sm leading-relaxed whitespace-pre-wrap text-[var(--text-primary)]"
                  style={{
                    backgroundColor: 'var(--surface-emerald)',
                    borderColor: 'var(--accent-emerald)',
                  }}
                >
                  {LIVE_OUTPUTS[labNumber]}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Centered Auditorium QR Zoom Overlay (Beat 4 via → arrow, or click the QR card anytime) */}
      <QrSpotlightOverlay
        open={qrSpotlightOpen}
        onClose={manualQrOpen ? () => setManualQrOpen(false) : undefined}
        eyebrow={`Scan To Follow Along · Checkpoint #${labNumber}`}
        title={viewMode === 'colab' ? 'Open Lab Notebook in Google Colab' : 'Open AI Studio + Colab Kit'}
        subtitle={
          viewMode === 'colab'
            ? 'Launches 01_Dev_PaisaBot_AI_in_Finance_Workshop.ipynb directly in your browser — zero local setup.'
            : 'Copy all prompts, Indian UPI datasets, and 1-click Google Colab notebooks on your phone or laptop.'
        }
        url={qrUrl}
        urlLabel={
          viewMode === 'colab'
            ? 'colab.research.google.com/github/keshan/community_days_udaipur_2026'
            : 'dev-paisabot-ai-finance ... .run.app/?mode=kit'
        }
        accentColor={viewMode === 'colab' ? 'var(--accent-secondary)' : 'var(--accent-primary)'}
        headerExtra={
          <div className="flex items-center gap-1 glass-panel p-1 rounded-2xl">
            <button
              type="button"
              onClick={() => setViewMode('studio')}
              className="px-3.5 py-1.5 rounded-xl text-xs md:text-sm font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              style={
                viewMode === 'studio'
                  ? { backgroundColor: 'var(--accent-primary)', color: '#070b14' }
                  : { color: 'var(--text-secondary)' }
              }
            >
              <Sparkles className="w-4 h-4" /> AI Studio + Kit
            </button>
            <button
              type="button"
              onClick={() => setViewMode('colab')}
              className="px-3.5 py-1.5 rounded-xl text-xs md:text-sm font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              style={
                viewMode === 'colab'
                  ? { backgroundColor: 'var(--accent-secondary)', color: '#070b14' }
                  : { color: 'var(--text-secondary)' }
              }
            >
              <Code2 className="w-4 h-4" /> Direct Colab NB
            </button>
          </div>
        }
      />
    </div>
  );
}
