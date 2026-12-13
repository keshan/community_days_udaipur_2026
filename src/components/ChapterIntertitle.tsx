import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface ChapterIntertitleProps {
  title: string | null;
  tagline?: string;
  level: number;
  onDismiss: () => void;
}

export function ChapterIntertitle({ title, tagline, level, onDismiss }: ChapterIntertitleProps) {
  return (
    <AnimatePresence>
      {title && (
        <motion.div
          key={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onDismiss}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040710]/96 backdrop-blur-xl cursor-pointer select-none px-8"
        >
          {/* Cinema Letterbox Bars */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 inset-x-0 h-14 bg-black origin-top"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 inset-x-0 h-14 bg-black origin-bottom"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-4xl space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/40 bg-amber-500/10 text-amber-300 font-mono-code text-sm font-bold tracking-[0.25em] uppercase">
              <Sparkles className="w-4 h-4" />
              Dev &amp; PaisaBot · Lv {level}
            </div>

            <h1
              className="font-heading text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(110deg, #f8fafc 15%, #f5b942 60%, #38bdf8 100%)',
              }}
            >
              {title}
            </h1>

            {tagline && (
              <p className="text-xl md:text-2xl text-slate-300 font-medium max-w-2xl mx-auto">
                {tagline}
              </p>
            )}

            <div className="pt-4 text-xs font-mono-code text-slate-500 tracking-widest uppercase">
              Click or press → to continue
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
