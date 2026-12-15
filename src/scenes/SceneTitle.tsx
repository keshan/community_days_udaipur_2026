import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Building2, Globe2, MapPin, Calendar, ShieldAlert, Sparkles } from 'lucide-react';

interface SceneProps {
  beat: number;
}

export function SceneTitle({ beat }: SceneProps) {
  return (
    <div className="relative w-full h-full flex items-center overflow-hidden px-8 md:px-14 lg:px-20">
      {/* Full-bleed movie poster art: Dev & PaisaBot */}
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: beat === 1 ? 0.28 : 1, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 pointer-events-none select-none"
      >
        <img
          src="/assets/hero-duo.jpg"
          alt="Dev and PaisaBot"
          className="w-full h-full object-cover object-right opacity-95"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 36%, black 66%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 36%, black 66%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, var(--bg-canvas) 0%, color-mix(in srgb, var(--bg-canvas) 88%, transparent) 44%, transparent 78%)',
          }}
        />
      </motion.div>

      <AnimatePresence mode="wait">
        {beat === 1 ? (
          /* BEAT 1: CHARISMATIC SPEAKER INTRO — KESHAN SODIMANA */
          <motion.div
            key="speaker-intro"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-5xl mx-auto glass-panel accent-ring rounded-[2rem] p-7 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            {/* Stylized Nano Banana Portrait of Keshan */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-[2rem] overflow-hidden border-2 border-[var(--accent-primary)] shadow-2xl bg-[#070b14]">
                <img
                  src="/assets/keshan-stylized.jpg"
                  alt="Keshan Sodimana — Google Developer Expert in AI"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 inset-x-3 px-3 py-1.5 rounded-xl bg-[#070b14]/85 backdrop-blur-md border border-white/15 flex items-center justify-center gap-2 text-xs font-mono-code font-bold text-amber-300">
                  <span>🇱🇰</span> Colombo → Udaipur
                </div>
              </div>
            </div>

            {/* Speaker Bio & Credentials */}
            <div className="md:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono-code text-xs md:text-sm font-bold uppercase tracking-widest"
                style={{ backgroundColor: 'var(--surface-amber)', color: 'var(--accent-primary)' }}
              >
                <Sparkles className="w-4 h-4" /> Your Guide Today
              </div>

              <div>
                <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)]">
                  Keshan Sodimana
                </h2>
                <p className="text-lg md:text-xl text-[var(--text-secondary)] mt-2">
                  Building production AI systems for global finance — and sharing the playbook with you today.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-[var(--border-subtle)]" style={{ backgroundColor: 'var(--surface-inset)' }}>
                  <div className="px-2.5 py-1.5 rounded-xl bg-white shrink-0">
                    <img src="/assets/logos/gde-official.png" alt="Google Developer Experts" className="h-5 w-auto" />
                  </div>
                  <div className="text-base md:text-lg font-bold text-[var(--text-primary)]">
                    Google Developer Expert <span className="text-[var(--accent-secondary)]">(GDE) in AI</span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-[var(--border-subtle)]" style={{ backgroundColor: 'var(--surface-inset)' }}>
                  <div className="p-2.5 rounded-xl shrink-0" style={{ backgroundColor: 'var(--surface-sky)', color: 'var(--accent-secondary)' }}>
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="text-base md:text-lg font-bold text-[var(--text-primary)]">
                    AI Architect at <span className="text-[var(--accent-primary)]">LSEG</span>{' '}
                    <span className="text-sm font-normal text-[var(--text-secondary)]">(London Stock Exchange Group)</span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-[var(--border-subtle)]" style={{ backgroundColor: 'var(--surface-inset)' }}>
                  <div className="p-2.5 rounded-xl shrink-0" style={{ backgroundColor: 'var(--surface-emerald)', color: 'var(--accent-emerald)' }}>
                    <Globe2 className="w-5 h-5" />
                  </div>
                  <div className="text-base md:text-lg font-bold text-[var(--text-primary)]">
                    All the way from <span className="text-[var(--accent-emerald)]">Sri Lanka 🇱🇰</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Employer & Non-Financial-Advice Disclaimer */}
            <div
              className="md:col-span-12 pt-4 mt-1 border-t border-[var(--border-subtle)] flex items-start gap-3 text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed"
            >
              <ShieldAlert className="w-4 h-4 md:w-5 md:h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
              <p>
                <strong className="text-[var(--text-primary)]">Disclaimer:</strong> All views and examples shared today are strictly my own personal opinions and do not represent my employer (LSEG) or Google. Everything shown is for educational &amp; engineering demonstration only — <strong className="text-[var(--text-primary)]">not financial, investment, tax, or legal advice.</strong>
              </p>
            </div>
          </motion.div>
        ) : (
          /* BEATS 0, 2, 3: CATCHY MOVIE POSTER → CORE THESIS → STARRING DEV */
          <motion.div
            key="movie-poster"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 max-w-3xl space-y-5"
          >
            {/* Official CCD Udaipur 2026 Event Banner Strip */}
            <div className="inline-flex flex-wrap items-center gap-3 px-4 py-2 rounded-2xl glass-panel border-[var(--border-strong)]">
              <img
                src="/assets/logos/ccd-udaipur.png"
                alt="Google Cloud Community Days Udaipur 2026"
                className="h-9 md:h-11 w-auto rounded-lg object-cover shadow-md"
              />
              <div className="text-left pr-1">
                <div className="text-xs md:text-sm font-mono-code font-bold text-[var(--accent-primary)] uppercase tracking-wider">
                  Cloud Community Days · Udaipur 2026
                </div>
                <div className="text-xs md:text-sm text-[var(--text-secondary)] flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> Udaipur, India
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> December 2026
                  </span>
                </div>
              </div>
            </div>

            {/* Catchy, Intriguing Non-Specific Movie Poster Title */}
            <h1 className="font-heading text-5xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.03] tracking-tight">
              Can You Trust{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(110deg, var(--accent-primary), var(--accent-secondary))',
                }}
              >
                AI With Your Money?
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              A story of <strong className="text-[var(--text-primary)]">rupees, hallucinations</strong>, and engineering an AI that{' '}
              <strong className="text-[var(--text-primary)]">never guesses a number</strong>.
            </p>

            {/* Beat >= 2: Reveal Core Thesis ONLY */}
            <motion.div
              initial={false}
              animate={{
                opacity: beat >= 2 ? 1 : 0,
                y: beat >= 2 ? 0 : 24,
                pointerEvents: beat >= 2 ? 'auto' : 'none',
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 pt-1"
            >
              <div className="glass-panel accent-ring rounded-3xl p-6 max-w-2xl">
                <div className="text-xs md:text-sm font-mono-code uppercase tracking-[0.22em] font-bold text-[var(--accent-primary)] mb-2">
                  Core Thesis
                </div>
                <p className="font-heading text-2xl md:text-4xl font-bold leading-snug text-[var(--text-primary)]">
                  &ldquo;LLMs are brilliant poets,{' '}
                  <span className="text-[var(--accent-danger)]">terrible accountants.</span>&rdquo;
                </p>
                <p className="text-base md:text-lg text-[var(--text-secondary)] mt-2 leading-snug">
                  A 5% hallucination in a poem is imagination. In finance, it&apos;s a wiped-out savings account or a regulatory failure.
                </p>
              </div>

              {/* Beat >= 3: Separate Arrow-Press Reveal for Starring Dev! */}
              <motion.div
                initial={false}
                animate={{
                  opacity: beat >= 3 ? 1 : 0,
                  y: beat >= 3 ? 0 : 18,
                  scale: beat >= 3 ? 1 : 0.97,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-3 text-sm md:text-base font-medium text-[var(--text-secondary)]"
              >
                <span className="px-4 py-2.5 rounded-2xl glass-panel border-[var(--border-strong)]">
                  Starring <strong className="text-[var(--accent-primary)]">Dev — who is a dev</strong> — great at debugging code, terrible at debugging his bank account
                </span>
                <span className="px-4 py-2.5 rounded-2xl glass-panel">
                  &amp; <strong className="text-[var(--accent-secondary)]">PaisaBot</strong> (Lv 0)
                </span>
              </motion.div>
            </motion.div>

            {beat === 0 && (
              <div className="inline-flex items-center gap-2.5 text-sm md:text-base font-mono-code text-[var(--text-muted)] pt-2">
                <span>Press</span>
                <kbd className="px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] bg-white/10 text-[var(--text-primary)] font-bold">
                  →
                </kbd>
                <span>to meet your speaker</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
