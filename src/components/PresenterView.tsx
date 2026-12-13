import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { STORY_SCENES } from '../data/storyBeats';

interface PresenterViewProps {
  sceneIndex: number;
  beat: number;
  onPrev: () => void;
  onNext: () => void;
  onJump: (sceneIdx: number, beatIdx?: number) => void;
}

export function PresenterView({
  sceneIndex,
  beat,
  onPrev,
  onNext,
  onJump,
}: PresenterViewProps) {
  const [elapsedSec, setElapsedSec] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const currentScene = STORY_SCENES[sceneIndex];
  const nextScene = STORY_SCENES[sceneIndex + 1];
  const currentNote =
    currentScene.speakerNotes[beat] ?? currentScene.speakerNotes[0];

  const mins = Math.floor(elapsedSec / 60)
    .toString()
    .padStart(2, '0');
  const secs = (elapsedSec % 60).toString().padStart(2, '0');
  const targetMin = currentScene.startMinute;

  return (
    <div className="w-full h-full bg-[#090d16] text-slate-100 p-6 flex flex-col gap-5 overflow-hidden">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <div>
            <div className="text-xs font-mono-code text-amber-400 uppercase tracking-wider font-bold">
              Dual-Screen Presenter HUD · Synced Live
            </div>
            <h1 className="font-heading text-xl font-bold">
              Scene {sceneIndex + 1}/{STORY_SCENES.length}: {currentScene.title}
            </h1>
          </div>
        </div>

        {/* 60-Min Session Timer */}
        <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-2xl px-4 py-2.5">
          <Clock className="w-4 h-4 text-sky-400" />
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400">
              Elapsed / Target Min {targetMin}
            </div>
            <div className="font-mono-code text-2xl font-bold text-white">
              {mins}:{secs}{' '}
              <span className="text-xs text-slate-400 font-normal">/ 60:00</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 cursor-pointer"
            aria-label={running ? 'Pause talk timer' : 'Resume talk timer'}
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setElapsedSec(0)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 cursor-pointer"
            aria-label="Reset talk timer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Split: Speech Cue + Scene Navigator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Giant Readable Speech Notes */}
        <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono-code">
              <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 font-bold">
                {currentScene.act} · Beat {beat + 1} of {currentScene.totalBeats}
              </span>
              <span className="text-sky-300">
                Subtle Concept: {currentScene.aiConcept}
              </span>
            </div>

            <div className="text-xl lg:text-2xl leading-relaxed font-medium text-white">
              {currentNote}
            </div>

            {beat + 1 < currentScene.totalBeats && (
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <div className="text-[11px] font-mono-code uppercase tracking-wider text-slate-400 mb-1">
                  Next Click (Beat {beat + 2}) Preview:
                </div>
                <p className="text-sm text-slate-300">
                  {currentScene.speakerNotes[beat + 1]}
                </p>
              </div>
            )}

            {beat + 1 >= currentScene.totalBeats && nextScene && (
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <div className="text-[11px] font-mono-code uppercase tracking-wider text-emerald-400 mb-1">
                  Up Next (Scene {sceneIndex + 2} · {nextScene.durationMin}m):
                </div>
                <p className="text-sm font-semibold text-white">{nextScene.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{nextScene.subtitle}</p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onPrev}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-semibold text-sm flex items-center gap-2 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Previous Beat (←)
            </button>
            <button
              type="button"
              onClick={onNext}
              className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm flex items-center gap-2 cursor-pointer"
            >
              Next Beat (→ / Space) <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: Quick Jump Runbook */}
        <div className="lg:col-span-4 bg-slate-900/90 border border-slate-800 rounded-3xl p-4 flex flex-col overflow-hidden">
          <div className="text-xs font-mono-code uppercase tracking-wider text-slate-400 font-bold mb-3 px-1">
            60-Minute Runbook Jump
          </div>
          <div className="space-y-1.5 overflow-y-auto pr-1 flex-1">
            {STORY_SCENES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onJump(idx, 0)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                  idx === sceneIndex
                    ? 'bg-amber-400/20 border border-amber-400/50 text-white font-semibold'
                    : 'hover:bg-slate-800 text-slate-300'
                }`}
              >
                <span className="truncate">
                  {idx + 1}. {s.title}
                </span>
                <span className="font-mono-code text-[10px] text-slate-400 shrink-0">
                  {s.startMinute}m
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
