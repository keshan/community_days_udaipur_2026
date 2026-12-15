import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Sparkles } from 'lucide-react';
import { AI_STUDIO_LAB_1, AI_STUDIO_LAB_2 } from '../data/indianDataset';

export const COLAB_NB_1_URL =
  'https://colab.research.google.com/github/keshan/community_days_udaipur_2026/blob/main/notebooks/01_Dev_PaisaBot_AI_in_Finance_Workshop.ipynb';
export const COLAB_NB_2_URL =
  'https://colab.research.google.com/github/keshan/community_days_udaipur_2026/blob/main/notebooks/02_PaisaBot_MultiAgent_ADK_and_Local_Gemma.ipynb';
export const GITHUB_REPO_URL = 'https://github.com/keshan/community_days_udaipur_2026';

export function WorkshopKitPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {}
  };

  const blocks = [
    { id: 'l1-sys', label: 'Lab #1 · System Instruction (Structured JSON)', text: AI_STUDIO_LAB_1.systemInstruction },
    { id: 'l1-schema', label: 'Lab #1 · JSON Response Schema', text: AI_STUDIO_LAB_1.jsonSchema },
    { id: 'l1-user', label: 'Lab #1 · Dev’s Monthly UPI & AutoPay Log', text: AI_STUDIO_LAB_1.userPrompt },
    { id: 'l2-sys', label: 'Lab #2 · Compliance Auditor System Instruction', text: AI_STUDIO_LAB_2.systemInstruction },
    { id: 'l2-user', label: 'Lab #2 · ApexBank Key Fact Statement + Prompt', text: AI_STUDIO_LAB_2.userPrompt },
  ];

  return (
    <div className="min-h-screen w-full overflow-y-auto bg-[#070b14] text-slate-100 px-5 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-widest text-amber-400 font-bold">
              <Sparkles className="w-4 h-4" /> Dev &amp; PaisaBot · Follow-Along Kit
            </div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold">
              AI in Finance — Google AI Studio &amp; Colab Hub
            </h1>
            <p className="text-sm text-slate-400">
              By Keshan Sodimana (GDE in AI · AI Architect, LSEG) · Cloud Community Days Udaipur 2026
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-xl border border-slate-700 text-xs font-semibold hover:bg-slate-800 inline-flex items-center gap-1.5"
            >
              GitHub Repo <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="/"
              className="px-3.5 py-2 rounded-xl border border-slate-700 text-xs font-semibold hover:bg-slate-800"
            >
              ← Slides
            </a>
          </div>
        </div>

        {/* Quick Launch Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href="https://aistudio.google.com"
            target="_blank"
            rel="noreferrer"
            className="p-5 rounded-2xl bg-slate-900 border border-amber-400/40 hover:border-amber-400 transition-colors flex flex-col justify-between gap-3"
          >
            <div>
              <div className="text-xs font-mono-code font-bold text-amber-400 uppercase">No-Code Track</div>
              <div className="font-heading text-xl font-bold mt-1">Open Google AI Studio</div>
              <p className="text-xs text-slate-400 mt-1">Free browser workspace for Labs #1 &amp; #2 — zero installs.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono-code font-bold text-amber-300">
              aistudio.google.com <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>

          <div className="p-5 rounded-2xl bg-slate-900 border border-sky-400/40 flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-mono-code font-bold text-sky-400 uppercase">1-Click Google Colab Track</div>
              <div className="font-heading text-xl font-bold mt-1">Open Directly in Colab</div>
              <p className="text-xs text-slate-400 mt-1">
                Launches straight from GitHub into Google Colab — zero downloads needed.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={COLAB_NB_1_URL}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-200 text-xs font-mono-code font-bold inline-flex items-center justify-between gap-1.5"
              >
                <span>Notebook #1 · Gemini Structured JSON, Tools &amp; RAG</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={COLAB_NB_2_URL}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-200 text-xs font-mono-code font-bold inline-flex items-center justify-between gap-1.5"
              >
                <span>Notebook #2 · Google ADK 3-Agent CFO + Local Gemma</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <div className="flex gap-3 pt-1 text-[11px] text-slate-400">
                <a href="/notebooks/01_Dev_PaisaBot_AI_in_Finance_Workshop.ipynb" download className="hover:text-slate-200 inline-flex items-center gap-1">
                  <Download className="w-3 h-3" /> Raw .ipynb #1
                </a>
                <a href="/notebooks/02_PaisaBot_MultiAgent_ADK_and_Local_Gemma.ipynb" download className="hover:text-slate-200 inline-flex items-center gap-1">
                  <Download className="w-3 h-3" /> Raw .ipynb #2
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 1-Click Copy Prompts */}
        <div className="space-y-4">
          <h2 className="font-heading text-lg font-bold text-slate-200">
            1-Click Copy Prompts &amp; Datasets
          </h2>
          {blocks.map((b) => (
            <div key={b.id} className="rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-800/70 flex items-center justify-between gap-2">
                <span className="font-mono-code text-xs font-bold text-amber-300">{b.label}</span>
                <button
                  type="button"
                  onClick={() => copyText(b.id, b.text)}
                  className="px-3 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-xs font-mono-code font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === b.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 text-xs font-mono-code text-slate-200 whitespace-pre-wrap overflow-x-auto leading-relaxed">
                {b.text}
              </pre>
            </div>
          ))}
        </div>

        <footer className="pt-4 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
          <strong className="text-slate-200">Disclaimer:</strong> All views, prompts, and notebooks shared here are strictly the speaker&apos;s personal opinions and do not represent LSEG (London Stock Exchange Group) or Google. Provided for educational purposes only — not financial, investment, tax, or legal advice.
        </footer>
      </div>
    </div>
  );
}
