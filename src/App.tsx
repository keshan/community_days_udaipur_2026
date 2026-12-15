import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  ExternalLink,
  Grid,
  Maximize2,
  Palette,
  PauseCircle,
  PlayCircle,
  Presentation,
  Terminal,
  Wifi,
  WifiOff,
  ZoomIn,
} from 'lucide-react';
import { STORY_SCENES } from './data/storyBeats';
import { AI_STUDIO_LAB_1, AI_STUDIO_LAB_2 } from './data/indianDataset';
import { SceneTitle } from './scenes/SceneTitle';
import { SceneChaos } from './scenes/SceneChaos';
import { SceneTokenMath } from './scenes/SceneTokenMath';
import { SceneFinanceBlueprint } from './scenes/SceneFinanceBlueprint';
import { SceneMultimodalJson } from './scenes/SceneMultimodalJson';
import { SceneLab } from './scenes/SceneLab';
import { SceneEmiTrap } from './scenes/SceneEmiTrap';
import { SceneRagXray } from './scenes/SceneRagXray';
import { SceneMultiAgent } from './scenes/SceneMultiAgent';
import { SceneArchitectureEval } from './scenes/SceneArchitectureEval';
import { ScenePrivacyStack } from './scenes/ScenePrivacyStack';
import { SceneFinale } from './scenes/SceneFinale';
import { NativeModal } from './components/NativeModal';
import { PresenterView } from './components/PresenterView';
import { BrandHeader } from './components/BrandHeader';
import { ChapterIntertitle } from './components/ChapterIntertitle';
import { UpgradeToast } from './components/UpgradeToast';
import { WorkshopKitPage } from './components/WorkshopKitPage';

type ThemeId = 'fintech' | 'editorial' | 'royal' | 'google';

const THEMES: {
  id: ThemeId;
  name: string;
  scheme: 'dark' | 'light';
  desc: string;
  swatches: string[];
}[] = [
  {
    id: 'fintech',
    name: 'Sleek Dark Fintech (Default)',
    scheme: 'dark',
    desc: 'Deep midnight navy + Gold + PaisaBot Cyan. Built to shine on dark auditorium projectors.',
    swatches: ['#070b14', '#f5b942', '#38bdf8', '#10b981'],
  },
  {
    id: 'royal',
    name: 'Royal Emerald Cinema',
    scheme: 'dark',
    desc: 'Rich teal-obsidian + Royal Brass. Dramatic jewel-toned evening keynote aesthetic.',
    swatches: ['#061314', '#fbbf24', '#2dd4bf', '#34d399'],
  },
  {
    id: 'editorial',
    name: 'Warm Editorial Storybook',
    scheme: 'light',
    desc: 'Warm sunlit paper + Playfair Display serif headings + terracotta accents for bright halls.',
    swatches: ['#f7f4ec', '#b45309', '#0284c7', '#047857'],
  },
  {
    id: 'google',
    name: 'Google Cloud Clean Studio',
    scheme: 'light',
    desc: 'High-contrast Google Blue, Green & Amber studio theme—pure GDG Cloud Community Days energy.',
    swatches: ['#f8fafd', '#1a73e8', '#1e8e3e', '#e37400'],
  },
];

const CHANNEL_NAME = 'devfest-ai-finance-sync-v2';

export default function App() {
  const urlMode = useMemo(() => {
    if (typeof window === 'undefined') return null;
    return new URLSearchParams(window.location.search).get('mode');
  }, []);
  const isPresenterWindow = urlMode === 'presenter';
  const isKitPage = urlMode === 'kit';

  const [sceneIndex, setSceneIndex] = useState(0);
  const [beat, setBeat] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [theme, setTheme] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem('devfest-theme') as ThemeId | null;
      return saved && THEMES.some((t) => t.id === saved) ? saved : 'fintech';
    } catch {
      return 'fintech';
    }
  });

  const [chapterCard, setChapterCard] = useState<{ title: string; tagline?: string; level: number } | null>(null);
  const [upgradeMessage, setUpgradeMessage] = useState<string | null>(null);

  const [jumpOpen, setJumpOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [kitOpen, setKitOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [auditoriumBoost, setAuditoriumBoost] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [liveMode, setLiveMode] = useState(false);
  const [geminiApiKey, setGeminiApiKey] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const channelRef = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    const selected = THEMES.find((t) => t.id === theme) ?? THEMES[0];
    document.documentElement.dataset.theme = selected.id;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', selected.scheme);
    }
    try {
      localStorage.setItem('devfest-theme', selected.id);
      localStorage.setItem('color-scheme', selected.scheme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    document.documentElement.style.fontSize = auditoriumBoost ? '17.5px' : '16px';
    return () => {
      document.documentElement.style.fontSize = '16px';
    };
  }, [auditoriumBoost]);

  const broadcastState = useCallback((nextScene: number, nextBeat: number) => {
    channelRef.current?.postMessage({ type: 'NAV', sceneIndex: nextScene, beat: nextBeat });
  }, []);

  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const ch = new BroadcastChannel(CHANNEL_NAME);
    channelRef.current = ch;
    ch.onmessage = (ev) => {
      if (ev.data?.type === 'NAV') {
        setSceneIndex(ev.data.sceneIndex);
        setBeat(ev.data.beat);
      }
    };
    return () => {
      ch.close();
      channelRef.current = null;
    };
  }, []);

  // Show sleek 2.1s Netflix-style Chapter Intertitle when advancing forward into a new Act
  const triggerChapterIfNeeded = useCallback((targetIdx: number, goingForward: boolean) => {
    const target = STORY_SCENES[targetIdx];
    if (goingForward && target?.chapterTitle) {
      setChapterCard({
        title: target.chapterTitle,
        tagline: target.chapterTagline,
        level: target.paisaBotLevel,
      });
    } else {
      setChapterCard(null);
    }
  }, []);

  // Auto-dismiss Chapter Intertitle cleanly after 2.3s (also dismissible instantly on → or click)
  useEffect(() => {
    if (!chapterCard) return;
    const id = window.setTimeout(() => setChapterCard(null), 2300);
    return () => window.clearTimeout(id);
  }, [chapterCard]);

  // Show PaisaBot Lv 1–4 Upgrade Toast on the final beat of an upgrade scene
  const currentScene = STORY_SCENES[sceneIndex];
  useEffect(() => {
    if (currentScene.upgradeBanner && beat === currentScene.totalBeats - 1) {
      setUpgradeMessage(currentScene.upgradeBanner);
      const id = window.setTimeout(() => setUpgradeMessage(null), 2600);
      return () => window.clearTimeout(id);
    }
    setUpgradeMessage(null);
  }, [sceneIndex, beat, currentScene.upgradeBanner, currentScene.totalBeats]);

  const handleNext = useCallback(() => {
    if (chapterCard) {
      setChapterCard(null);
      return;
    }
    setDirection(1);
    if (beat + 1 < currentScene.totalBeats) {
      const nb = beat + 1;
      setBeat(nb);
      broadcastState(sceneIndex, nb);
    } else if (sceneIndex + 1 < STORY_SCENES.length) {
      const ns = sceneIndex + 1;
      setSceneIndex(ns);
      setBeat(0);
      broadcastState(ns, 0);
      triggerChapterIfNeeded(ns, true);
    }
  }, [chapterCard, beat, currentScene.totalBeats, sceneIndex, broadcastState, triggerChapterIfNeeded]);

  const handlePrev = useCallback(() => {
    if (chapterCard) {
      setChapterCard(null);
      return;
    }
    setDirection(-1);
    if (beat > 0) {
      const nb = beat - 1;
      setBeat(nb);
      broadcastState(sceneIndex, nb);
    } else if (sceneIndex > 0) {
      const ps = sceneIndex - 1;
      const pb = STORY_SCENES[ps].totalBeats - 1;
      setSceneIndex(ps);
      setBeat(pb);
      broadcastState(ps, pb);
    }
  }, [chapterCard, beat, sceneIndex, broadcastState]);

  const handleJump = useCallback(
    (idx: number, beatIdx = 0) => {
      setChapterCard(null);
      setDirection(idx >= sceneIndex ? 1 : -1);
      setSceneIndex(idx);
      setBeat(beatIdx);
      broadcastState(idx, beatIdx);
      setJumpOpen(false);
    },
    [sceneIndex, broadcastState]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (jumpOpen || themeOpen || kitOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key.toLowerCase() === 'g') {
        e.preventDefault();
        setJumpOpen(true);
      } else if (e.key.toLowerCase() === 't') {
        e.preventDefault();
        setThemeOpen(true);
      } else if (e.key.toLowerCase() === 'w') {
        e.preventDefault();
        setKitOpen(true);
      } else if (e.key.toLowerCase() === 'l') {
        e.preventDefault();
        setLiveMode((v) => !v);
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        setMotionPaused((v) => !v);
      } else if (e.key.toLowerCase() === 'z') {
        e.preventDefault();
        setAuditoriumBoost((v) => !v);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
      } else if (e.key.toLowerCase() === 'p' && !isPresenterWindow) {
        e.preventDefault();
        window.open(
          `${window.location.pathname}?mode=presenter`,
          'devfest-presenter',
          'width=1180,height=740'
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, jumpOpen, themeOpen, kitOpen, isPresenterWindow]);

  if (isKitPage) {
    return <WorkshopKitPage />;
  }

  if (isPresenterWindow) {
    return (
      <PresenterView
        sceneIndex={sceneIndex}
        beat={beat}
        onPrev={handlePrev}
        onNext={handleNext}
        onJump={handleJump}
      />
    );
  }

  const totalProgress =
    ((sceneIndex + (beat + 1) / currentScene.totalBeats) / STORY_SCENES.length) * 100;

  const copyKitItem = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {}
  };

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <div
        className={`w-full h-full stage-bg flex flex-col relative select-none ${
          motionPaused ? 'motion-paused' : ''
        }`}
      >
        {/* Minimal Progress Ribbon (hidden in zero-chrome fullscreen) */}
        {!isFullscreen && (
          <div className="h-1.5 w-full bg-white/5 shrink-0">
            <div
              className="h-full transition-[width] duration-500 ease-out"
              style={{
                width: `${totalProgress}%`,
                background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
              }}
            />
          </div>
        )}

        {/* Official GDG Cloud Udaipur + CCD 2026 + GDE AI Persistent Brand Header */}
        <BrandHeader compact={sceneIndex > 0} />

        {/* Cinema Chapter Intertitle Overlay */}
        <ChapterIntertitle
          title={chapterCard?.title ?? null}
          tagline={chapterCard?.tagline}
          level={chapterCard?.level ?? 0}
          onDismiss={() => setChapterCard(null)}
        />

        {/* PaisaBot Lv 1–4 Upgrade Toast */}
        <UpgradeToast message={upgradeMessage} />

        {/* Main Animated Presentation Canvas */}
        <main className="flex-1 min-h-0 relative overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              {currentScene.id === 'title' && <SceneTitle beat={beat} />}
              {currentScene.id === 'chaos' && <SceneChaos beat={beat} />}
              {currentScene.id === 'token-math' && <SceneTokenMath beat={beat} />}
              {currentScene.id === 'blueprint' && <SceneFinanceBlueprint beat={beat} />}
              {currentScene.id === 'multimodal-json' && <SceneMultimodalJson beat={beat} />}
              {currentScene.id === 'lab-1' && (
                <SceneLab labNumber={1} beat={beat} onOpenKit={() => setKitOpen(true)} />
              )}
              {currentScene.id === 'emi-trap' && <SceneEmiTrap beat={beat} />}
              {currentScene.id === 'rag-xray' && <SceneRagXray beat={beat} />}
              {currentScene.id === 'lab-2' && (
                <SceneLab labNumber={2} beat={beat} onOpenKit={() => setKitOpen(true)} />
              )}
              {currentScene.id === 'multi-agent' && <SceneMultiAgent beat={beat} />}
              {currentScene.id === 'arch-eval' && <SceneArchitectureEval beat={beat} />}
              {currentScene.id === 'privacy-stack' && (
                <ScenePrivacyStack
                  beat={beat}
                  liveMode={liveMode}
                  geminiApiKey={geminiApiKey}
                />
              )}
              {currentScene.id === 'finale' && (
                <SceneFinale beat={beat} onOpenKit={() => setKitOpen(true)} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Sleek Stage Control Dock — automatically hidden in Fullscreen Cinema Mode */}
        {!isFullscreen && (
          <footer className="h-14 px-6 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 backdrop-blur-md flex items-center justify-between gap-4 shrink-0 z-20">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono-code text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--glow-primary)] text-[var(--accent-primary)] shrink-0">
                {sceneIndex + 1}/{STORY_SCENES.length} · Lv {currentScene.paisaBotLevel}
              </span>
              <span className="text-xs md:text-sm font-medium text-[var(--text-secondary)] truncate hidden sm:inline">
                {currentScene.act} ·{' '}
                <strong className="text-[var(--text-primary)]">{currentScene.aiConcept}</strong>
              </span>
              <div className="flex items-center gap-1.5 ml-1" aria-label="Beat progress">
                {Array.from({ length: currentScene.totalBeats }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleJump(sceneIndex, i)}
                    aria-label={`Beat ${i + 1}`}
                    className="h-2 rounded-full transition-all cursor-pointer"
                    style={{
                      width: i === beat ? '22px' : '8px',
                      backgroundColor:
                        i <= beat ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={sceneIndex === 0 && beat === 0}
                aria-label="Previous beat"
                className="p-2 rounded-xl border border-[var(--border-subtle)] hover:bg-white/10 disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={
                  sceneIndex === STORY_SCENES.length - 1 &&
                  beat === currentScene.totalBeats - 1
                }
                aria-label="Next beat"
                className="px-4 py-2 rounded-xl font-bold text-xs md:text-sm flex items-center gap-1.5 disabled:opacity-30 cursor-pointer transition-transform active:scale-95"
                style={{ backgroundColor: 'var(--accent-primary)', color: '#070b14' }}
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setAuditoriumBoost((v) => !v)}
                title="Auditorium Font Boost (Z)"
                className={`p-2 rounded-xl border text-xs font-bold flex items-center gap-1 cursor-pointer ${
                  auditoriumBoost
                    ? 'border-[var(--accent-primary)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] hover:bg-white/10'
                }`}
                aria-label="Toggle auditorium font size boost"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setThemeOpen(true)}
                title="Switch Visual Theme (T)"
                className="px-2.5 py-1.5 rounded-xl border border-[var(--border-subtle)] hover:bg-white/10 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Palette className="w-4 h-4 text-[var(--accent-primary)]" />
                <span className="hidden md:inline">Themes (T)</span>
              </button>

              <button
                type="button"
                onClick={() => setKitOpen(true)}
                title="Google AI Studio Workshop Kit (W)"
                className="px-2.5 py-1.5 rounded-xl border border-[var(--border-subtle)] hover:bg-white/10 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-[var(--accent-emerald)]" />
                <span className="hidden xl:inline">Prompt Kit (W)</span>
              </button>

              <button
                type="button"
                onClick={() => setJumpOpen(true)}
                title="Jump to Scene (G)"
                className="p-2 rounded-xl border border-[var(--border-subtle)] hover:bg-white/10 cursor-pointer"
                aria-label="Jump to scene"
              >
                <Grid className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  window.open(
                    `${window.location.pathname}?mode=presenter`,
                    'devfest-presenter',
                    'width=1180,height=740'
                  )
                }
                title="Open Dual-Screen Presenter Notes (P)"
                className="p-2 rounded-xl border border-[var(--border-subtle)] hover:bg-white/10 cursor-pointer"
                aria-label="Open dual-screen presenter view"
              >
                <Presentation className="w-4 h-4 text-[var(--accent-secondary)]" />
              </button>

              <button
                type="button"
                onClick={() => setMotionPaused((v) => !v)}
                title={motionPaused ? 'Resume Ambient Motion (M)' : 'Pause Ambient Motion (M)'}
                className="p-2 rounded-xl border border-[var(--border-subtle)] hover:bg-white/10 cursor-pointer"
                aria-label={motionPaused ? 'Resume motion' : 'Pause motion'}
              >
                {motionPaused ? (
                  <PlayCircle className="w-4 h-4 text-[var(--accent-primary)]" />
                ) : (
                  <PauseCircle className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!document.fullscreenElement) {
                    document.documentElement.requestFullscreen?.().catch(() => {});
                  } else {
                    document.exitFullscreen?.().catch(() => {});
                  }
                }}
                title="Cinema Fullscreen — Hides Footer (F)"
                className="p-2 rounded-xl border border-[var(--border-subtle)] hover:bg-white/10 cursor-pointer"
                aria-label="Toggle fullscreen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </footer>
        )}

        {/* DIALOG 1: Theme Studio & Live Mode Config (T) */}
        <NativeModal
          open={themeOpen}
          onClose={() => setThemeOpen(false)}
          title="Stage Visual Themes & Live API Mode"
          subtitle="Preview all 4 curated visual palettes live on your projector (Shortcut: T)"
        >
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                    theme === t.id
                      ? 'border-[var(--accent-primary)] ring-2 ring-[var(--glow-primary)] bg-white/5'
                      : 'border-[var(--border-subtle)] hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-heading font-bold text-base">{t.name}</span>
                    <div className="flex items-center gap-1">
                      {t.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-3.5 h-3.5 rounded-full border border-white/25"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{t.desc}</p>
                </button>
              ))}
            </div>

            <div className="p-4 rounded-2xl border border-[var(--border-subtle)] space-y-3" style={{ backgroundColor: 'var(--surface-inset)' }}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold flex items-center gap-2">
                    {liveMode ? (
                      <Wifi className="w-4 h-4 text-[var(--accent-emerald)]" />
                    ) : (
                      <WifiOff className="w-4 h-4 text-[var(--accent-primary)]" />
                    )}
                    Act IV Console Mode: {liveMode ? 'Live Gemini API' : 'Wi-Fi-Safe Stage Simulation'}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    Keep Simulation ON for guaranteed zero-latency stage demos, or paste a Google AI Studio key for live calls.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLiveMode((v) => !v)}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold border border-[var(--border-strong)] cursor-pointer shrink-0"
                >
                  Toggle (L)
                </button>
              </div>

              {liveMode && (
                <input
                  type="password"
                  value={geminiApiKey}
                  onChange={(e) => setGeminiApiKey(e.target.value)}
                  placeholder="Optional: Paste Gemini API Key (stays in memory only)"
                  className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs font-mono-code text-[var(--text-primary)]"
                />
              )}
            </div>
          </div>
        </NativeModal>

        {/* DIALOG 2: Scene Jump Drawer (G) */}
        <NativeModal
          open={jumpOpen}
          onClose={() => setJumpOpen(false)}
          title="60-Minute Storyline Navigator"
          subtitle="Jump directly to any Act or Hands-On Checkpoint (Shortcut: G)"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {STORY_SCENES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleJump(idx, 0)}
                className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                  idx === sceneIndex
                    ? 'border-[var(--accent-primary)] bg-[var(--glow-primary)]'
                    : 'border-[var(--border-subtle)] hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono-code text-[var(--accent-primary)] font-bold">
                  <span>
                    {idx + 1}. {s.act}
                  </span>
                  <span>
                    {s.startMinute}m · Lv {s.paisaBotLevel}
                  </span>
                </div>
                <div className="font-heading font-bold text-base mt-1">{s.title}</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5 truncate">
                  {s.aiConcept}
                </div>
              </button>
            ))}
          </div>
        </NativeModal>

        {/* DIALOG 3: Pure Google AI Studio Workshop Prompt Kit (W) */}
        <NativeModal
          open={kitOpen}
          onClose={() => setKitOpen(false)}
          title="Pure Google AI Studio — Complete Workshop Prompt Kit"
          subtitle="Zero-code prompts & pan-Indian synthetic data for both hands-on checkpoints (Shortcut: W)"
        >
          <div className="space-y-5 text-sm">
            {[
              { id: 'lab1-sys', label: 'Lab #1 · System Instruction (Structured Output)', content: AI_STUDIO_LAB_1.systemInstruction },
              { id: 'lab1-schema', label: 'Lab #1 · JSON Response Schema', content: AI_STUDIO_LAB_1.jsonSchema },
              { id: 'lab1-user', label: 'Lab #1 · Dev’s Monthly UPI & AutoPay Log', content: AI_STUDIO_LAB_1.userPrompt },
              { id: 'lab2-sys', label: 'Lab #2 · Grounded Fine-Print Auditor System Prompt', content: AI_STUDIO_LAB_2.systemInstruction },
              { id: 'lab2-user', label: 'Lab #2 · ApexBank Key Fact Statement + Audit Prompt', content: AI_STUDIO_LAB_2.userPrompt },
            ].map((block) => (
              <div key={block.id} className="rounded-2xl border border-[var(--border-subtle)] overflow-hidden">
                <div className="px-4 py-2.5 bg-white/5 flex items-center justify-between">
                  <span className="font-mono-code font-bold text-[var(--accent-primary)]">{block.label}</span>
                  <button
                    type="button"
                    onClick={() => copyKitItem(block.id, block.content)}
                    className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/15 font-mono-code text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === block.id ? (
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
                <pre className="p-3.5 bg-black/30 font-mono-code text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap text-slate-100">
                  {block.content}
                </pre>
              </div>
            ))}

            <div className="flex justify-end">
              <a
                href="https://aistudio.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-code font-bold text-[var(--accent-secondary)] hover:underline"
              >
                Launch Google AI Studio <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </NativeModal>
      </div>
    </MotionConfig>
  );
}
