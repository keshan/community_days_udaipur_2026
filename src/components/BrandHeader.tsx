export function BrandHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className="w-full px-6 md:px-10 pt-3 pb-1 flex items-center justify-between gap-4 shrink-0 z-20">
      {/* Left: Official GDG Cloud Udaipur + CCD 2026 Lockup */}
      <div className="flex items-center gap-2.5 bg-white/95 text-slate-900 px-3.5 py-1.5 rounded-2xl shadow-lg border border-black/10">
        <img
          src="/assets/logos/ccd-2026-icon.svg"
          alt="Cloud Community Days Udaipur 2026"
          className={compact ? 'h-6 w-6 rounded-md' : 'h-7 w-7 rounded-md'}
        />
        <div className="h-5 w-px bg-slate-300" />
        <img
          src="/assets/logos/gdg-udaipur.png"
          alt="Google Developer Groups Cloud Udaipur"
          className={compact ? 'h-6 w-auto object-contain' : 'h-7 w-auto object-contain'}
        />
      </div>

      {/* Right: Official Google Developer Experts (AI) Lockup */}
      <div className="flex items-center gap-2.5 bg-white/95 text-slate-900 px-3.5 py-1.5 rounded-2xl shadow-lg border border-black/10">
        <img
          src="/assets/logos/gde-official.png"
          alt="Google Developer Experts"
          className={compact ? 'h-5 w-auto object-contain' : 'h-6 w-auto object-contain'}
        />
        <span className="px-2.5 py-0.5 rounded-lg bg-gradient-to-r from-[#4285F4] to-[#1A73E8] text-white font-mono-code text-xs font-bold tracking-wider">
          AI
        </span>
      </div>
    </header>
  );
}
