import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Clock,
  Cpu,
  Gamepad2,
  Percent,
  Receipt,
  Sparkles,
} from 'lucide-react';

interface SceneProps {
  beat: number;
}

export function SceneEmiTrap({ beat }: SceneProps) {
  const [price, setPrice] = useState(85000);
  const [tenureMonths, setTenureMonths] = useState(12);
  const [bankRate, setBankRate] = useState(16);
  const [sipRate] = useState(12);
  const [mode, setMode] = useState<'emi' | 'timemachine'>('emi');

  const metrics = useMemo(() => {
    const r = bankRate / 100 / 12;
    const baseEmi = price / tenureMonths;
    const discountedPrincipal = (baseEmi * (1 - Math.pow(1 + r, -tenureMonths))) / r;
    const hiddenInterest = Math.max(0, Math.round(price - discountedPrincipal));
    const gstOnInterest = Math.round(hiddenInterest * 0.18);
    const processingFeeBase = 1499;
    const processingFeeWithGst = Math.round(processingFeeBase * 1.18);
    const hiddenExtraCost = gstOnInterest + processingFeeWithGst;
    const trueEmiOutflow = price + hiddenExtraCost;
    const extraPct = ((hiddenExtraCost / price) * 100).toFixed(1);
    const annualizedEffectivePct = ((hiddenExtraCost / price) * (12 / tenureMonths) * 2 * 100).toFixed(1);

    // Compounding Time Machine: ₹10,000/mo SIP until age 55 (12% Direct vs 11% Regular MF 1% drag)
    const calcSipFV = (monthly: number, ratePct: number, years: number) => {
      const rm = ratePct / 100 / 12;
      const n = years * 12;
      return Math.round(monthly * ((Math.pow(1 + rm, n) - 1) / rm) * (1 + rm));
    };

    const startAt24Direct = calcSipFV(10000, sipRate, 31);
    const startAt24Regular = calcSipFV(10000, sipRate - 1, 31);
    const startAt34Direct = calcSipFV(10000, sipRate, 21);

    return {
      baseEmi: Math.round(baseEmi),
      discountedPrincipal: Math.round(discountedPrincipal),
      hiddenInterest,
      gstOnInterest,
      processingFeeWithGst,
      hiddenExtraCost,
      trueEmiOutflow,
      extraPct,
      annualizedEffectivePct,
      startAt24Direct,
      startAt24Regular,
      startAt34Direct,
      regularFeeLoss: startAt24Direct - startAt24Regular,
    };
  }, [price, tenureMonths, bankRate, sipRate]);

  const formatCrore = (val: number) => `₹${(val / 10000000).toFixed(2)} Cr`;

  const costLayers = [
    {
      step: '01 · THE ILLUSION',
      title: `Underlying ${bankRate}% p.a. Bank Interest`,
      detail: `Principal is silently discounted to ₹${metrics.discountedPrincipal.toLocaleString('en-IN')}, then ₹${metrics.hiddenInterest.toLocaleString('en-IN')} bank interest is charged back — and you lose any instant cash/card discount.`,
      badge: `₹${metrics.hiddenInterest.toLocaleString('en-IN')} taxed base`,
      color: 'var(--accent-primary)',
      bg: 'var(--surface-amber)',
      icon: Percent,
    },
    {
      step: '02 · HIDDEN TAX',
      title: '18% GST on Every Monthly Interest Component',
      detail: `Because the bank still charges ₹${metrics.hiddenInterest.toLocaleString('en-IN')} interest behind the scenes, 18% GST is billed every single month — never waived by the merchant.`,
      badge: `+₹${metrics.gstOnInterest.toLocaleString('en-IN')}`,
      color: 'var(--accent-danger)',
      bg: 'var(--surface-danger)',
      icon: Receipt,
    },
    {
      step: '03 · UPFRONT FEE',
      title: 'EMI Conversion Processing Fee + 18% GST',
      detail: 'Non-refundable ₹1,499 bank conversion fee + ₹270 GST quietly hits Statement #1 the moment you swipe.',
      badge: `+₹${metrics.processingFeeWithGst.toLocaleString('en-IN')}`,
      color: 'var(--accent-danger)',
      bg: 'var(--surface-danger)',
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-center px-6 md:px-12 lg:px-16 py-3 gap-3.5 overflow-y-auto">
      <AnimatePresence mode="wait">
        {beat === 0 ? (
          /* SHOT 1: Full-Screen Pixar Temptation Cutscene! */
          <motion.div
            key="temptation-shot"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -36 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center h-full"
          >
            <div className="md:col-span-6 rounded-3xl overflow-hidden border border-[var(--border-strong)] bg-[#070b14] shadow-2xl">
              <img
                src="/assets/temptation.jpg"
                alt="Dev tempted by a floating PS5 and GTA 6 bundle while PaisaBot warns him"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-6 space-y-5">
              <span
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-mono-code text-sm font-bold uppercase tracking-widest"
                style={{ backgroundColor: 'var(--surface-danger)', color: 'var(--accent-danger)' }}
              >
                ACT III · THE GTA 6 TEMPTATION
              </span>

              <h2 className="font-heading text-4xl md:text-5xl font-bold leading-[1.06]">
                &ldquo;Just ₹7,083/Month! 0% No-Cost EMI!&rdquo;
              </h2>

              <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
                GTA 6 hype hits — Dev spots an <strong className="text-[var(--text-primary)]">₹85,000 PS5 Pro + GTA 6 bundle</strong>.
                Marketing says <em>&ldquo;Zero Interest&rdquo;</em> — but PaisaBot Lv 2 is about to plug into a{' '}
                <strong className="text-[var(--accent-primary)]">deterministic math tool</strong>.
              </p>

              <div className="glass-panel accent-ring rounded-2xl p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono-code uppercase font-bold text-[var(--accent-primary)]">
                    Raise Hands!
                  </div>
                  <div className="text-lg md:text-xl font-bold text-[var(--text-primary)] mt-0.5">
                    Is a &ldquo;No-Cost EMI&rdquo; in India actually ₹0 extra?
                  </div>
                </div>
                <span className="font-mono-code text-sm font-bold text-[var(--accent-secondary)] shrink-0">
                  Press → to calculate
                </span>
              </div>
            </div>
          </motion.div>
        ) : (
          /* SHOT 2 & 3: Live Function Calling Hidden-Cost X-Ray + Optional Age 24 vs. 34 Time Machine */
          <motion.div
            key="simulator-shot"
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center gap-3.5 h-full"
          >
            <div className="flex flex-wrap items-end justify-between gap-3 shrink-0">
              <div>
                <span className="text-sm font-mono-code uppercase tracking-[0.22em] text-[var(--accent-primary)] font-bold">
                  Act III · PaisaBot Lv 2 · Function Calling (Deterministic Tools)
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold mt-0.5">
                  {mode === 'emi'
                    ? 'The "0% No-Cost EMI" Trap: Hidden Cost X-Ray'
                    : 'Compounding Time Machine: Age 24 vs. Age 34'}
                </h2>
              </div>

              {/* Mode Switcher: Hidden Cost X-Ray vs. Age 24/34 Time Machine */}
              <div className="flex items-center gap-2 glass-panel p-1.5 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setMode('emi')}
                  className="px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 cursor-pointer transition-all"
                  style={
                    mode === 'emi'
                      ? { backgroundColor: 'var(--accent-primary)', color: '#070b14' }
                      : { color: 'var(--text-secondary)' }
                  }
                >
                  <Gamepad2 className="w-4 h-4" /> Hidden EMI Cost
                </button>
                <button
                  type="button"
                  onClick={() => setMode('timemachine')}
                  className="px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 cursor-pointer transition-all"
                  style={
                    mode === 'timemachine'
                      ? { backgroundColor: 'var(--accent-emerald)', color: '#070b14' }
                      : { color: 'var(--text-secondary)' }
                  }
                >
                  <Clock className="w-4 h-4" /> Age 24 vs. 34 + Direct MF
                </button>
              </div>
            </div>

            {/* Function Calling Pipeline Ribbon */}
            <div className="glass-panel rounded-2xl px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm font-mono-code shrink-0">
              <div className="flex items-center gap-2 font-bold">
                <Cpu className="w-5 h-5 text-[var(--accent-secondary)]" />
                <span>Gemini Router</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--text-muted)]" />
              <div
                className="px-3.5 py-1 rounded-xl border border-[var(--border-subtle)] text-[var(--accent-primary)] font-bold"
                style={{ backgroundColor: 'var(--surface-inset)' }}
              >
                {mode === 'emi'
                  ? `audit_nocost_emi(price=${price}, months=${tenureMonths}, bank_rate=${bankRate}%)`
                  : `simulate_compounding(sip=10000, rate=${sipRate}%, start_ages=[24, 34])`}
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--text-muted)]" />
              <div className="flex items-center gap-2 text-[var(--accent-emerald)] font-bold">
                <Calculator className="w-5 h-5" />
                <span>Exact Code Engine</span>
              </div>
            </div>

            {mode === 'emi' ? (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 flex-1 min-h-0">
                {/* Left: Live Stage Sliders + Verdict */}
                <div className="md:col-span-5 glass-panel rounded-3xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-mono-code uppercase tracking-wider text-[var(--text-secondary)] font-bold">
                        Live Stage Sliders
                      </span>
                      <span className="text-xs font-mono-code font-bold text-[var(--accent-emerald)]">
                        Deterministic Python
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-base">
                        <span className="text-[var(--text-secondary)]">PS5 + GTA 6 Price</span>
                        <strong className="font-mono-code whitespace-nowrap">
                          ₹{price.toLocaleString('en-IN')}
                        </strong>
                      </div>
                      <input
                        type="range"
                        min={30000}
                        max={150000}
                        step={5000}
                        value={price}
                        onChange={(e) => setPrice(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-base">
                        <span className="text-[var(--text-secondary)]">EMI Tenure</span>
                        <strong className="font-mono-code whitespace-nowrap">
                          {tenureMonths}m (₹{metrics.baseEmi.toLocaleString('en-IN')}/mo)
                        </strong>
                      </div>
                      <input
                        type="range"
                        min={6}
                        max={24}
                        step={3}
                        value={tenureMonths}
                        onChange={(e) => setTenureMonths(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-base">
                        <span className="text-[var(--text-secondary)]">Hidden Bank Rate</span>
                        <strong className="font-mono-code text-[var(--accent-primary)] whitespace-nowrap">
                          {bankRate}% p.a.
                        </strong>
                      </div>
                      <input
                        type="range"
                        min={13}
                        max={18}
                        step={1}
                        value={bankRate}
                        onChange={(e) => setBankRate(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>
                  </div>

                  {/* Bottom Summary Box */}
                  <div
                    className="p-4 rounded-2xl border space-y-2"
                    style={{
                      backgroundColor: 'var(--surface-danger)',
                      borderColor: 'color-mix(in srgb, var(--accent-danger) 42%, transparent)',
                    }}
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold text-[var(--accent-danger)]">Hidden Extra Cost</span>
                      <span className="font-mono-code text-xl font-bold text-[var(--accent-danger)] whitespace-nowrap">
                        +₹{metrics.hiddenExtraCost.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono-code text-[var(--text-secondary)]">
                      <span>Effective Extra Burden</span>
                      <strong className="text-[var(--text-primary)]">
                        ~{metrics.annualizedEffectivePct}% p.a. (NOT 0%!)
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Right: Forensic Hidden-Cost X-Ray Breakdown (Zero unnatural charts!) */}
                <div className="md:col-span-7 glass-panel accent-ring rounded-3xl p-5 flex flex-col justify-between gap-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-2xl md:text-3xl font-bold">
                      Where Does{' '}
                      <span className="font-mono-code text-[var(--accent-danger)] whitespace-nowrap">
                        +₹{metrics.hiddenExtraCost.toLocaleString('en-IN')}
                      </span>{' '}
                      Hide?
                    </h3>
                    <span
                      className="px-3 py-1 rounded-full font-mono-code text-xs font-bold"
                      style={{ backgroundColor: 'var(--surface-danger)', color: 'var(--accent-danger)' }}
                    >
                      +{metrics.extraPct}% OVER STICKER PRICE
                    </span>
                  </div>

                  <div className="space-y-3 flex-1 flex flex-col justify-center">
                    {costLayers.map((layer, idx) => {
                      const Icon = layer.icon;
                      const unlocked = beat >= 2 || idx === 0;
                      return (
                        <motion.div
                          key={layer.step}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: unlocked ? 1 : 0.35, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="p-3.5 rounded-2xl border flex items-start justify-between gap-3"
                          style={{
                            backgroundColor: layer.bg,
                            borderColor: `color-mix(in srgb, ${layer.color} 40%, transparent)`,
                          }}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                              style={{ backgroundColor: 'var(--bg-card-solid)', color: layer.color }}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="text-[11px] font-mono-code font-bold uppercase tracking-wider" style={{ color: layer.color }}>
                                {layer.step}
                              </div>
                              <div className="font-heading text-base md:text-lg font-bold text-[var(--text-primary)] leading-snug">
                                {layer.title}
                              </div>
                              <p className="text-xs md:text-sm text-[var(--text-secondary)] mt-0.5 leading-snug">
                                {layer.detail}
                              </p>
                            </div>
                          </div>
                          <span
                            className="px-3 py-1 rounded-xl font-mono-code text-xs md:text-sm font-bold whitespace-nowrap shrink-0"
                            style={{ backgroundColor: 'var(--bg-card-solid)', color: layer.color }}
                          >
                            {layer.badge}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Advertised vs. True Outflow Comparison Strip */}
                  <div className="grid grid-cols-2 gap-3 shrink-0">
                    <div
                      className="p-3.5 rounded-2xl border border-[var(--border-subtle)]"
                      style={{ backgroundColor: 'var(--surface-inset)' }}
                    >
                      <div className="text-xs font-mono-code uppercase text-[var(--text-muted)] font-bold">
                        Marketing Poster Says
                      </div>
                      <div className="font-mono-code text-2xl md:text-3xl font-bold text-[var(--text-primary)] whitespace-nowrap mt-0.5">
                        ₹{price.toLocaleString('en-IN')}{' '}
                        <span className="text-sm font-normal text-[var(--text-muted)]">(0%)</span>
                      </div>
                    </div>
                    <div
                      className="p-3.5 rounded-2xl border"
                      style={{
                        backgroundColor: 'var(--surface-danger)',
                        borderColor: 'color-mix(in srgb, var(--accent-danger) 42%, transparent)',
                      }}
                    >
                      <div className="text-xs font-mono-code uppercase text-[var(--accent-danger)] font-bold">
                        Dev Actually Pays (Tool Verified)
                      </div>
                      <div className="font-mono-code text-2xl md:text-3xl font-bold text-[var(--accent-danger)] whitespace-nowrap mt-0.5">
                        ₹{metrics.trueEmiOutflow.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* COMPOUNDING TIME MACHINE: Age 24 vs. Age 34 + Direct vs. Regular MF 1% Fee Drag! */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 flex-1 min-h-0">
                <div className="glass-panel accent-ring rounded-3xl p-6 flex flex-col justify-between border-t-4" style={{ borderTopColor: 'var(--accent-emerald)' }}>
                  <div>
                    <div className="text-sm font-mono-code font-bold text-[var(--accent-emerald)] uppercase">
                      Start at Age 24 (Direct SIP)
                    </div>
                    <div className="font-mono-code text-4xl md:text-5xl font-bold text-[var(--accent-emerald)] mt-3">
                      {formatCrore(metrics.startAt24Direct)}
                    </div>
                    <p className="text-base text-[var(--text-secondary)] mt-3 leading-snug">
                      ₹10,000/mo @ {sipRate}% until age 55. Total invested: <strong>₹37.2L</strong>.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl font-mono-code text-sm font-bold text-[var(--accent-emerald)]" style={{ backgroundColor: 'var(--surface-emerald)' }}>
                    Time does 90% of the heavy lifting!
                  </div>
                </div>

                <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between border-t-4" style={{ borderTopColor: 'var(--accent-primary)' }}>
                  <div>
                    <div className="text-sm font-mono-code font-bold text-[var(--accent-primary)] uppercase">
                      Wait Until Age 34 (10y Delay)
                    </div>
                    <div className="font-mono-code text-4xl md:text-5xl font-bold text-[var(--accent-primary)] mt-3">
                      {formatCrore(metrics.startAt34Direct)}
                    </div>
                    <p className="text-base text-[var(--text-secondary)] mt-3 leading-snug">
                      Same ₹10,000/mo @ {sipRate}% until age 55. Waiting 10 years costs{' '}
                      <strong className="text-[var(--accent-danger)]">
                        {formatCrore(metrics.startAt24Direct - metrics.startAt34Direct)}!
                      </strong>
                    </p>
                  </div>
                  <div className="p-3 rounded-xl font-mono-code text-sm font-bold text-[var(--accent-primary)]" style={{ backgroundColor: 'var(--surface-amber)' }}>
                    Cost of waiting = 3.5× smaller wealth
                  </div>
                </div>

                <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between border-t-4" style={{ borderTopColor: 'var(--accent-danger)' }}>
                  <div>
                    <div className="text-sm font-mono-code font-bold text-[var(--accent-danger)] uppercase flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Direct vs. Regular MF (1% Drag)
                    </div>
                    <div className="font-mono-code text-4xl md:text-5xl font-bold text-[var(--accent-danger)] mt-3">
                      -{formatCrore(metrics.regularFeeLoss)}
                    </div>
                    <p className="text-base text-[var(--text-secondary)] mt-3 leading-snug">
                      A silent <strong>1% annual Regular-plan commission</strong> eats{' '}
                      <strong className="text-[var(--accent-danger)]">
                        ₹{Math.round(metrics.regularFeeLoss / 100000)} Lakhs
                      </strong>{' '}
                      over 31 years!
                    </p>
                  </div>
                  <div className="p-3 rounded-xl font-mono-code text-sm font-bold text-[var(--accent-danger)]" style={{ backgroundColor: 'var(--surface-danger)' }}>
                    AI Tools spot invisible 1% fee leaks!
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
