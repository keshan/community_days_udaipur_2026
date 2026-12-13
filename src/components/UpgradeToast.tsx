import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface UpgradeToastProps {
  message: string | null;
}

export function UpgradeToast({ message }: UpgradeToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: -32, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -24, scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-40 pointer-events-none"
        >
          <div
            className="px-6 py-3 rounded-2xl shadow-2xl border flex items-center gap-3 backdrop-blur-xl"
            style={{
              background: 'linear-gradient(90deg, rgba(16,24,43,0.95), rgba(24,35,62,0.95))',
              borderColor: 'var(--accent-primary)',
              boxShadow: '0 0 40px var(--glow-primary)',
            }}
          >
            <div className="w-8 h-8 rounded-xl bg-amber-400/20 flex items-center justify-center text-amber-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono-code uppercase tracking-[0.22em] text-amber-300 font-bold">
                PaisaBot Upgrade Unlocked
              </div>
              <div className="font-mono-code text-sm md:text-base font-bold text-white">
                {message}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
