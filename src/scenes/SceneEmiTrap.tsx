import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calculator, Clock, Cpu, Gamepad2, Sparkles, TrendingUp } from 'lucide-react';

interface SceneProps {
  beat: number;
}

export function SceneEmiTrap({ beat }: SceneProps) {
  const [price, setPrice] = useState(85000);
  const [tenureMonths, setTenureMonths] = useState(12);
  const [sipRate, setSipRate] = useState(12);
  const [yearsHorizon, setYearsHorizon] = useState(5);
  const [mode, setMode] = useState<'emi' | 'timemachine'>('emi');

  const metrics = useMemo(() => {
    const annualBankRate = 0.16;
    const r = annualBankRate / 12;
    const baseEmi = price / tenureMonths;
    const discountedPrincipal = (baseEmi * (1 - Math.pow(1 + r, -tenureMonths))) / r;
    const hiddenInterest = Math.max(0, price - discountedPrincipal);
    const gstOnInterest = Math.round(hiddenInterest * 0.18);
    const processingFeeWithGst = Math.round(1499 * 1.18);
    const hiddenExtraCost = gstOnInterest + processingFeeWithGst;
    const trueEmiOutflow = price + hiddenExtraCost;

    const monthlySipRate = sipRate / 100 / 12;
    const totalMonths = yearsHorizon * 12;

    const sipCurve: number[] = [];
    const emiDepreciatedValue: number[] = [];
    let portfolio = 0;

    for (let m = 0; m <= totalMonths; m++) {
      if (m > 0) {
        portfolio = portfolio * (1 + monthlySipRate);
        if (m <= tenureMonths) {
          portfolio += baseEmi;
        }
      }
      if (m % 6 === 0) {
        sipCurve.push(Math.round(portfolio));
        const yrs = m / 12;
        emiDepreciatedValue.push(Math.round(price * Math.pow(0.72, yrs)));
      }
    }

    const finalSipWealth = Math.round(portfolio);
    const finalLaptopValue = emiDepreciatedValue[emiDepreciatedValue.length - 1] ?? 0;
    const wealthGap = finalSipWealth - finalLaptopValue;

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
      hiddenExtraCost,
      trueEmiOutflow,
      finalSipWealth,
      finalLaptopValue,
      wealthGap,
      sipCurve,
      emiDepreciatedValue,
      startAt24Direct,
      startAt24Regular,
      startAt34Direct,
      regularFeeLoss: startAt24Direct - startAt24Regular,
    };
  }, [price, tenureMonths, sipRate, yearsHorizon]);

  const maxVal = Math.max(...metrics.sipCurve, price, 100000);
  const toPath = (values: number[]) =>
    values
      .map((v, i) => {
        const x = 32 + (i / Math.max(1, values.length - 1)) * 400;
        const y = 158 - (v / maxVal) * 130;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  const formatCrore = (val: number) => `₹${(val / 10000000).toFixed(2)} Cr`;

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
          /* SHOT 2 & 3: Live Function Calling Simulator + Age 24 vs. 34 Compounding Time Machine! */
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
                    ? 'The "No-Cost EMI" Trap: Live Wealth Diverger'
                    : 'Compounding Time Machine: Age 24 vs. Age 34'}
                </h2>
              </div>

              {/* Mode Switcher: EMI Diverger vs. Age 24/34 Time Machine */}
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
                  <Gamepad2 className="w-4 h-4" /> EMI vs. SIP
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
                  ? `compare_emi_vs_sip(price=${price}, months=${tenureMonths}, sip=${sipRate}%)`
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
                {/* Left Sliders */}
                <div className="md:col-span-5 glass-panel rounded-3xl p-5 flex flex-col justify-between gap-3">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-mono-code uppercase tracking-wider text-[var(--text-secondary)] font-bold">
                        Live Stage Sliders
                      </span>
                      <span className="text-xs font-mono-code font-bold text-[var(--accent-emerald)]">
                        Exact Math
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-base">
                        <span className="text-[var(--text-secondary)]">PS5 + GTA 6 Price</span>
                        <strong className="font-mono-code whitespace-nowrap">
                          ₹{price.toLocaleString('en-IN')}
                        </strong>
                      </div>
                      <input type="range" min={30000} max={150000} step={5000} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-base">
                        <span className="text-[var(--text-secondary)]">EMI Tenure</span>
                        <strong className="font-mono-code whitespace-nowrap">
                          {tenureMonths}m (₹{metrics.baseEmi.toLocaleString('en-IN')}/mo)
                        </strong>
                      </div>
                      <input type="range" min={6} max={24} step={3} value={tenureMonths} onChange={(e) => setTenureMonths(Number(e.target.value))} className="w-full" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-[var(--text-secondary)]">SIP Return</span>
                          <strong className="font-mono-code text-[var(--accent-emerald)]">{sipRate}%</strong>
                        </div>
                        <input type="range" min={8} max={16} step={1} value={sipRate} onChange={(e) => setSipRate(Number(e.target.value))} className="w-full" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-[var(--text-secondary)]">Horizon</span>
                          <strong className="font-mono-code text-[var(--accent-primary)]">{yearsHorizon} yrs</strong>
                        </div>
                        <input type="range" min={3} max={10} step={1} value={yearsHorizon} onChange={(e) => setYearsHorizon(Number(e.target.value))} className="w-full" />
                      </div>
                    </div>
                  </div>

                  <div
                    className="p-4 rounded-2xl border space-y-1 text-sm"
                    style={{
                      backgroundColor: 'var(--surface-danger)',
                      borderColor: 'color-mix(in srgb, var(--accent-danger) 40%, transparent)',
                    }}
                  >
                    <div className="font-bold text-[var(--accent-danger)]">
                      Hidden &ldquo;No-Cost&rdquo; EMI Fees:
                    </div>
                    <div className="flex justify-between text-[var(--text-secondary)]">
                      <span>18% GST on interest + Processing Fee</span>
                      <span className="font-mono-code font-bold text-[var(--accent-danger)] whitespace-nowrap">
                        +₹{metrics.hiddenExtraCost.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-[var(--text-primary)]">
                      <span>Actual Outflow</span>
                      <span className="font-mono-code whitespace-nowrap">
                        ₹{metrics.trueEmiOutflow.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Wealth Diverger SVG */}
                <div className="md:col-span-7 glass-panel rounded-3xl p-5 flex flex-col justify-between accent-ring">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-2xl md:text-3xl font-bold flex items-center gap-2">
                      <TrendingUp className="w-6 h-6 text-[var(--accent-emerald)]" />
                      {yearsHorizon}y Wealth Gap:{' '}
                      <span className="font-mono-code text-[var(--accent-primary)] whitespace-nowrap">
                        ₹{metrics.wealthGap.toLocaleString('en-IN')}
                      </span>
                    </h3>
                    <div className="flex items-center gap-4 text-sm font-medium">
                      <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-[var(--accent-emerald)]" /> Nifty SIP
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-[var(--accent-danger)]" /> PS5 Resale Value
                      </span>
                    </div>
                  </div>

                  <div className="relative my-1 flex-1 flex items-center min-h-[145px]">
                    <svg viewBox="0 0 500 185" className="w-full h-full max-h-[210px] overflow-visible">
                      {[0.25, 0.5, 0.75, 1].map((g) => (
                        <line key={g} x1="32" x2="432" y1={158 - g * 130} y2={158 - g * 130} stroke="var(--border-subtle)" strokeDasharray="4 4" />
                      ))}
                      <motion.path d={toPath(metrics.sipCurve)} fill="none" stroke="var(--accent-emerald)" strokeWidth="4.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: beat >= 2 ? 1 : 0.45 }} transition={{ duration: 0.9 }} />
                      <motion.path d={toPath(metrics.emiDepreciatedValue)} fill="none" stroke="var(--accent-danger)" strokeWidth="4" strokeDasharray="7 5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: beat >= 2 ? 1 : 0.45 }} transition={{ duration: 0.9 }} />
                      <text x="438" y={158 - (metrics.finalSipWealth / maxVal) * 130 + 5} fill="var(--accent-emerald)" fontSize="14" fontFamily="JetBrains Mono" fontWeight="700">
                        ₹{(metrics.finalSipWealth / 1000).toFixed(0)}k
                      </text>
                      <text x="438" y={158 - (metrics.finalLaptopValue / maxVal) * 130 + 5} fill="var(--accent-danger)" fontSize="14" fontFamily="JetBrains Mono" fontWeight="700">
                        ₹{(metrics.finalLaptopValue / 1000).toFixed(0)}k
                      </text>
                      <text x="32" y="180" fill="var(--text-muted)" fontSize="13" fontFamily="JetBrains Mono">Today</text>
                      <text x="380" y="180" fill="var(--text-muted)" fontSize="13" fontFamily="JetBrains Mono">Year {yearsHorizon}</text>
                    </svg>
                  </div>

                  <div className="grid grid-cols-2 gap-3 shrink-0">
                    <div className="p-3.5 rounded-2xl border" style={{ backgroundColor: 'var(--surface-emerald)', borderColor: 'color-mix(in srgb, var(--accent-emerald) 38%, transparent)' }}>
                      <div className="text-sm text-[var(--text-secondary)]">Index SIP ({yearsHorizon}y)</div>
                      <div className="font-mono-code text-2xl md:text-3xl font-bold text-[var(--accent-emerald)] whitespace-nowrap">
                        ₹{metrics.finalSipWealth.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl border" style={{ backgroundColor: 'var(--surface-danger)', borderColor: 'color-mix(in srgb, var(--accent-danger) 38%, transparent)' }}>
                      <div className="text-sm text-[var(--text-secondary)]">PS5 Value After {yearsHorizon}y</div>
                      <div className="font-mono-code text-2xl md:text-3xl font-bold text-[var(--accent-danger)] whitespace-nowrap">
                        ~₹{metrics.finalLaptopValue.toLocaleString('en-IN')}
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
