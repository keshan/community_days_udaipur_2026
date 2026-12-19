import { useState } from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { CheckCircle2, HeartHandshake, Maximize2 } from 'lucide-react';
import { QrSpotlightOverlay } from '../components/QrSpotlightOverlay';

interface SceneProps {
  beat: number;
  onOpenKit: () => void;
}

const KIT_URL = 'https://dev-paisabot-ai-finance-891121067050.asia-south1.run.app/?mode=kit';

export function SceneFinale({ beat, onOpenKit }: SceneProps) {
  const [manualQrOpen, setManualQrOpen] = useState(false);
  const qrSpotlightOpen = beat >= 2 || manualQrOpen;

  return (
    <div className="w-full h-full flex flex-col justify-start xl:justify-center px-6 md:px-10 lg:px-14 py-3 gap-4 overflow-y-auto">
      <div className="flex flex-wrap items-end justify-between gap-3 shrink-0">
        <div>
          <span className="text-xs md:text-sm font-mono-code uppercase tracking-[0.22em] text-[var(--accent-emerald)] font-bold">
            Finale · Dev &amp; PaisaBot (Lv 4)
          </span>
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mt-0.5">
            AI = Decision Clarity Engine, Never a Stock-Tip Bot
          </h2>
        </div>

        <img
          src="/assets/logos/ccd-udaipur.png"
          alt="Cloud Community Days Udaipur 2026"
          className="h-10 lg:h-12 w-auto rounded-xl shadow-lg border border-white/20 hidden sm:block"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {/* Left: Brand-new Finale Triumph 3D Artwork */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="md:col-span-5 rounded-3xl overflow-hidden glass-panel border border-[var(--border-strong)] flex flex-col bg-[#070b14]"
        >
          <div className="flex-1 min-h-[210px] overflow-hidden">
            <img
              src="/assets/triumph.jpg"
              alt="Dev smiling calmly beside upgraded PaisaBot projecting wealth charts and shield"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4 border-t border-[var(--border-subtle)] bg-[var(--bg-card-solid)] flex items-center justify-between text-sm font-mono-code">
            <div>
              <span className="text-[var(--accent-danger)] line-through mr-2">₹1,420 Panic</span>
              <strong className="text-[var(--accent-emerald)]">→ ₹14,500/mo Automated Wealth</strong>
            </div>
          </div>
        </motion.div>

        {/* Right: Complete 4-Upgrade Summary + Q&A QR */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-7 glass-panel accent-ring rounded-3xl p-6 flex flex-col justify-between border-t-4"
          style={{ borderTopColor: 'var(--accent-emerald)' }}
        >
          <div>
            <div className="text-sm font-mono-code uppercase tracking-wider text-[var(--accent-emerald)] font-bold mb-3">
              What You Built Today (PaisaBot Lv 0 → Lv 4)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { lv: 'Lv 1 · Multimodal + JSON', win: 'Plugged ₹34,164/yr in silent AutoPay leaks' },
                { lv: 'Lv 2 · Function Calling', win: 'Exposed hidden EMI GST & Direct MF 1% drag' },
                { lv: 'Lv 3 · RAG + Grounding', win: 'Cited 3.6%/mo late interest traps & live RBI policy' },
                { lv: 'Lv 4 · Agents + Gemma', win: 'Enforced 6-month Emergency Shield privately' },
              ].map((item) => (
                <div
                  key={item.lv}
                  className="p-3.5 rounded-2xl border flex items-start gap-2.5"
                  style={{
                    backgroundColor: 'var(--surface-emerald)',
                    borderColor: 'color-mix(in srgb, var(--accent-emerald) 35%, transparent)',
                  }}
                >
                  <CheckCircle2 className="w-5 h-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-mono-code text-xs md:text-sm font-bold text-[var(--accent-primary)]">
                      {item.lv}
                    </div>
                    <div className="text-sm md:text-base font-medium text-[var(--text-primary)] mt-0.5 leading-snug">
                      {item.win}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={false}
            animate={{ opacity: beat >= 1 ? 1 : 0.25, y: beat >= 1 ? 0 : 12 }}
            className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setManualQrOpen(true)}
                title="Click (or press →) to zoom QR for the auditorium"
                className="relative p-2.5 bg-white rounded-2xl shrink-0 shadow-lg cursor-pointer transition-transform hover:scale-105"
              >
                <QRCodeSVG value={KIT_URL} size={96} level="M" />
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[var(--accent-emerald)] text-slate-950 flex items-center justify-center shadow">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </button>
              <div>
                <div className="font-heading text-2xl font-bold flex items-center gap-2">
                  <HeartHandshake className="w-6 h-6 text-[var(--accent-primary)]" />
                  Thank You! Open Q&amp;A
                </div>
                <p className="text-sm md:text-base text-[var(--text-secondary)] max-w-md mt-1 leading-snug">
                  Scan for all <strong>Google AI Studio prompts + both Colab notebooks</strong> — build AI that illuminates your math, never gambles your future.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenKit}
              className="px-5 py-3 rounded-2xl font-bold text-sm cursor-pointer transition-transform active:scale-95"
              style={{ backgroundColor: 'var(--accent-primary)', color: '#070b14' }}
            >
              Open Full Prompt Kit
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Centered Auditorium QR Zoom Overlay (Beat 2 via → arrow, or click the QR card anytime) */}
      <QrSpotlightOverlay
        open={qrSpotlightOpen}
        onClose={manualQrOpen ? () => setManualQrOpen(false) : undefined}
        eyebrow="Thank You, Udaipur! · Open Q&A"
        title="Scan for Prompts & Both Colab Notebooks"
        subtitle="Take home the full Dev & PaisaBot workshop kit: AI Studio prompts, Indian UPI dataset, Google ADK multi-agent code & local Gemma setup."
        url={KIT_URL}
        urlLabel="dev-paisabot-ai-finance ... .run.app/?mode=kit"
        accentColor="var(--accent-emerald)"
        footerHint="Press ← to return to Finale slide"
      />
    </div>
  );
}
