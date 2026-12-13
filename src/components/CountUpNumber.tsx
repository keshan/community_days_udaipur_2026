import { useEffect, useState } from 'react';

interface CountUpNumberProps {
  from: number;
  to: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  trigger: boolean;
}

export function CountUpNumber({
  from,
  to,
  durationMs = 1200,
  prefix = '₹',
  suffix = '',
  trigger,
}: CountUpNumberProps) {
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!trigger) {
      setValue(from);
      return;
    }

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(from + (to - from) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [from, to, durationMs, trigger]);

  return (
    <span className="tabular-nums whitespace-nowrap">
      {prefix}
      {value.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}
