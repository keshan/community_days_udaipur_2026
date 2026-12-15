import { AnimatePresence, motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowLeft, ArrowRight, ExternalLink, QrCode, X } from 'lucide-react';
import type { ReactNode } from 'react';

interface QrSpotlightOverlayProps {
  open: boolean;
  onClose?: () => void;
  eyebrow: string;
  title: string;
  subtitle: string;
  url: string;
  urlLabel: string;
  accentColor?: string;
  footerHint?: string;
  headerExtra?: ReactNode;
}

export function QrSpotlightOverlay({
  open,
  onClose,
  eyebrow,
  title,
  subtitle,
  url,
  urlLabel,
  accentColor = 'var(--accent-primary)',
  footerHint = 'Press ← to return to slide · Press → to continue',
  headerExtra,
}: QrSpotlightOverlayProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="qr-spotlight-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-40 flex items-center justify-center p-4 md:p-8"
          style={{
            backgroundColor: 'rgba(4, 8, 18, 0.78)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          <motion.div
            key="qr-spotlight-card"
            initial={{ opacity: 0, scale: 0.76, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.84, y: 18 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[2rem] p-6 md:p-8 border-2 text-center shadow-2xl flex flex-col items-center gap-4"
            style={{
              backgroundColor: 'var(--bg-card-solid)',
              borderColor: accentColor,
              boxShadow: `0 32px 96px -12px rgba(0,0,0,0.75), 0 0 60px -12px color-mix(in srgb, ${accentColor} 45%, transparent)`,
            }}
          >
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close QR overlay"
                className="absolute top-4 right-4 p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            <div className="space-y-1.5">
              <div
                className="inline-flex items-center gap-2 text-xs md:text-sm font-mono-code uppercase tracking-[0.22em] font-bold"
                style={{ color: accentColor }}
              >
                <QrCode className="w-4 h-4" />
                {eyebrow}
              </div>
              <h3 className="font-heading text-2xl md:text-4xl font-bold text-[var(--text-primary)] leading-tight">
                {title}
              </h3>
              <p className="text-sm md:text-base text-[var(--text-secondary)] max-w-md mx-auto">
                {subtitle}
              </p>
            </div>

            {headerExtra && <div className="flex justify-center">{headerExtra}</div>}

            {/* Ultra-crisp high-contrast projector QR frame */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.06, type: 'spring', stiffness: 240, damping: 20 }}
              className="p-5 md:p-6 bg-white rounded-3xl shadow-2xl ring-4 ring-white/20"
            >
              <QRCodeSVG value={url} size={280} level="M" includeMargin={false} />
            </motion.div>

            {/* Readable clickable URL pill */}
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-strong)] font-mono-code text-xs md:text-sm font-bold transition-transform hover:scale-[1.02]"
              style={{
                backgroundColor: 'var(--surface-inset)',
                color: accentColor,
              }}
            >
              <span className="truncate max-w-[320px] md:max-w-[440px]">{urlLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>

            <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--text-muted)] pt-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{footerHint}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
