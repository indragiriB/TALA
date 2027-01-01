import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Link } from 'react-router';
import { CharacterPortrait } from '@/components/story/CharacterPortrait';
import { ChatAttachment } from '@/components/story/ChatAttachment';
import { EndingMapDrawer } from '@/components/story/EndingMap';
import { HistoryDrawer } from '@/components/story/HistoryDrawer';
import { PixelBackground } from '@/components/story/PixelBackground';
import { ReplyOption } from '@/components/story/ReplyOption';
import { SceneStageProp } from '@/components/story/SceneStageProp';
import { SoundToggleButton } from '@/components/story/SoundToggleButton';
import { Button } from '@/components/ui/Button';
import {
  AlertIcon,
  ArrowLeftIcon,
  FastForwardIcon,
  FlagIcon,
  MapIcon,
  MusicIcon,
  RefreshIcon,
} from '@/components/ui/icons';
import { Mascot } from '@/components/ui/Mascot';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { getErrorMessage } from '@/data/repository';
import {
  playAdvanceTick,
  playConsequence,
  playMessageIn,
  playMessageOut,
  playSkipBurst,
  playToggleOn,
  playVoiceBlip,
  unlockAudio,
} from '@/lib/chatAudio';
import { getBgmLabel } from '@/lib/chatBgm';
import { getSenderPitch } from '@/lib/chatTimeline';
import { cn } from '@/lib/cn';
import {
  buildAnsweredTurns,
  buildAutoReason,
  getSceneMessages,
  inferCharacterMood,
  rotateChoices,
  splitDialogueText,
  type CharacterMood,
} from '@/lib/storyChat';
import type { Answer, Case, Choice, Scene } from '@/types/models';

export interface ChatActivityState {
  speakerName: string;
  isTyping: boolean;
  activeActor: 'tala' | 'user';
  talaStatus: string;
  userStatus: string;
}

interface StoryChatProps {
  storyCase: Case;
  scene: Scene;
  choices: Choice[];
  stepNumber: number;
  answers: Answer[];
  discoveredEndingIds?: string[];
  headingRef: RefObject<HTMLHeadingElement | null>;
  onActivityChange?: (activity: ChatActivityState) => void;
  onSubmit: (choiceId: string, reason: string) => Promise<void>;
  onReload: () => void;
}

interface DialogueBeat {
  id: string;
  speaker: string;
  text: string;
  isNarrator: boolean;
  messageIndex?: number;
  showAttachment?: boolean;
}

const WAVE_WORDS = ['Halo!', 'Hoo!', 'Sip!', 'Ayo!'] as const;
const MOOD_CYCLE: CharacterMood[] = ['idle', 'happy', 'surprised', 'thinking'];
const SPEAKER_BADGE_COLORS = [
  'bg-peach text-ink',
  'bg-sky text-ink',
  'bg-lavender text-ink',
  'bg-blush text-ink',
];

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getSpeakerBadgeClass(name: string): string {
  let hash = 0;
  for (const ch of name.trim().toLowerCase()) {
    hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  }
  return SPEAKER_BADGE_COLORS[hash % SPEAKER_BADGE_COLORS.length];
}

const REACTION_BADGE: Record<CharacterMood, { label: string; badgeClass: string }> = {
  happy: { label: 'Lega', badgeClass: 'bg-peach text-ink' },
  surprised: { label: 'Kaget', badgeClass: 'bg-sky text-ink' },
  worried: { label: 'Terdampak', badgeClass: 'bg-blush text-ink' },
  thinking: { label: 'Menimbang', badgeClass: 'bg-lavender text-ink' },
  idle: { label: 'Menyimak', badgeClass: 'bg-surface text-ink' },
};

function StageSprite({
  name,
  mood,
  isTalking,
  isDimmed = false,
  isUser = false,
  reactionBadge,
  sizeClass,
}: {
  name: string;
  mood: CharacterMood;
  isTalking: boolean;
  isDimmed?: boolean;
  isUser?: boolean;
  reactionBadge?: { label: string; badgeClass: string };
  sizeClass: string;
}) {
  const [tapCount, setTapCount] = useState(0);
  const lower = name.trim().toLowerCase();
  const isTala = !isUser && (lower === 'tala' || lower.includes('burung hantu'));
  const effectiveMood: CharacterMood =
    tapCount > 0 ? MOOD_CYCLE[tapCount % MOOD_CYCLE.length] : mood;
  const mascotMood =
    effectiveMood === 'happy'
      ? 'encouraging'
      : effectiveMood === 'worried' || effectiveMood === 'surprised'
        ? 'lost'
        : effectiveMood === 'thinking'
          ? 'thinking'
          : 'idle';

  const handleTap = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    unlockAudio();
    setTapCount((c) => c + 1);
    if (isUser) {
      playToggleOn();
    } else {
      playMessageIn(getSenderPitch(name));
    }
  };

  return (
    <button
      type="button"
      onClick={handleTap}
      aria-label={isUser ? 'Sapa karaktermu' : `Sapa ${name}`}
      title={isUser ? 'Ketuk karaktermu!' : `Ketuk untuk menyapa ${name}!`}
      className={cn(
        'group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus',
        isDimmed
          ? 'opacity-70 saturate-75 transition-all duration-300 hover:opacity-95'
          : 'animate-stage-enter',
        sizeClass,
      )}
    >
      {/* Bayangan pixel di tanah panggung */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-1 h-3 rounded-full bg-ink/30 blur-[2px]"
      />

      <span
        key={tapCount}
        className={cn(
          'relative block h-full w-full drop-shadow-[0_6px_0_rgba(24,24,27,0.45)] transition-transform duration-150 group-hover:-translate-y-1',
          tapCount > 0
            ? 'animate-hop'
            : isTalking
              ? 'animate-talking-bob'
              : effectiveMood === 'worried'
                ? 'animate-char-shiver'
                : effectiveMood === 'happy'
                  ? 'animate-char-celebrate'
                  : 'animate-float',
        )}
      >
        {isUser ? (
          <UserAvatar />
        ) : isTala ? (
          <Mascot mood={mascotMood} size="lg" className="h-full w-full" />
        ) : (
          <CharacterPortrait name={name} mood={effectiveMood} />
        )}
      </span>

      {tapCount > 0 ? (
        <span
          key={`wave-${tapCount}`}
          aria-hidden="true"
          className="animate-reaction-pop pointer-events-none absolute top-2 right-0 rounded-full border-2 border-ink bg-surface px-2.5 py-1 text-xs font-extrabold leading-none text-ink shadow-soft"
        >
          {WAVE_WORDS[(tapCount - 1) % WAVE_WORDS.length]}
        </span>
      ) : reactionBadge ? (
        <span
          key={`reaction-${reactionBadge.label}`}
          aria-hidden="true"
          className={cn(
            'animate-reaction-pop pointer-events-none absolute top-2 right-0 rounded-full border-2 border-ink px-2.5 py-1 text-xs font-extrabold leading-none shadow-soft',
            reactionBadge.badgeClass,
          )}
        >
          {reactionBadge.label}
        </span>
      ) : null}
    </button>
  );
}

/**
 * Pemutar cerita bergaya Visual Novel Pixel-Art layar penuh:
 * - Latar pixel-art animasi unik per cerita + BGM prosedural unik per cerita.
 * - Karakter besar berdiri langsung di panggung, bergerak saat berbicara, & bisa diketuk.
 * - Dialog berjalan dengan efek mesin ketik + blip suara karakter.
 * - Pilihan balasan muncul di kotak dialog bawah tanpa perlu scroll halaman.
 */
export function StoryChat({
  storyCase,
  scene,
  choices,
  stepNumber,
  answers,
  discoveredEndingIds = [],
  headingRef,
  onSubmit,
  onReload,
}: StoryChatProps) {
  const messages = useMemo(() => getSceneMessages(scene), [scene]);
  const beats = useMemo<DialogueBeat[]>(() => {
    const list: DialogueBeat[] = [];
    const introChunks = splitDialogueText(scene.content, 96);
    introChunks.forEach((chunk, chunkIdx) => {
      list.push({
        id: `${scene.id}-intro-${chunkIdx}`,
        speaker: stepNumber === 1 ? 'Masalah Awal' : scene.title,
        text: chunk,
        isNarrator: true,
      });
    });

    messages.forEach((msg, index) => {
      const spokenChunks = splitDialogueText(msg.text, 92);
      spokenChunks.forEach((chunk, chunkIdx) => {
        list.push({
          id: `${scene.id}-msg-${index}-${chunkIdx}`,
          speaker: msg.sender,
          text: chunk,
          isNarrator: false,
          messageIndex: index,
          showAttachment: index === 0 && chunkIdx === 0,
        });
      });
    });
    return list;
  }, [messages, scene.content, scene.id, scene.title, stepNumber]);

  const [reduceMotion] = useState<boolean>(() => prefersReducedMotion());
  const [beatIndex, setBeatIndex] = useState<number>(() => (reduceMotion ? beats.length - 1 : 0));
  const [typedChars, setTypedChars] = useState<number>(() =>
    reduceMotion ? (beats[beats.length - 1]?.text.length ?? 0) : 0,
  );
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [pendingChoice, setPendingChoice] = useState<Choice | null>(null);
  const [showConsequence, setShowConsequence] = useState(false);
  const [consequenceSecondsLeft, setConsequenceSecondsLeft] = useState(0);

  const timersRef = useRef<number[]>([]);
  const consequenceResolverRef = useRef<(() => void) | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const handleSkipConsequence = useCallback(() => {
    if (!consequenceResolverRef.current) return;
    playAdvanceTick();
    clearTimers();
    const resolve = consequenceResolverRef.current;
    consequenceResolverRef.current = null;
    resolve();
  }, [clearTimers]);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const currentBeat = beats[Math.min(beatIndex, beats.length - 1)];
  const fullText = currentBeat?.text ?? '';
  const isTyping = !pendingChoice && typedChars < fullText.length;
  const isLastBeat = beatIndex >= beats.length - 1;
  const showChoices = !pendingChoice && isLastBeat && !isTyping;

  // Efek mesin ketik + blip suara karakter untuk baris dialog aktif.
  useEffect(() => {
    if (pendingChoice || reduceMotion) return;
    if (typedChars >= fullText.length) return;

    const nextChar = fullText[typedChars] ?? '';
    const charDelay = /[.!?]/.test(nextChar) ? 95 : /[,;:]/.test(nextChar) ? 55 : 18;

    const timer = window.setTimeout(() => {
      const nextIndex = typedChars + 1;
      setTypedChars(nextIndex);

      if (!currentBeat.isNarrator && nextIndex % 3 === 1 && /\S/.test(nextChar)) {
        playVoiceBlip(getSenderPitch(currentBeat.speaker));
      }
    }, charDelay);

    return () => window.clearTimeout(timer);
  }, [currentBeat.isNarrator, currentBeat.speaker, fullText, pendingChoice, reduceMotion, typedChars]);

  const handleAdvance = useCallback(() => {
    if (pendingChoice || isSubmitting) return;
    unlockAudio();

    if (typedChars < fullText.length) {
      setTypedChars(fullText.length);
      playAdvanceTick();
      return;
    }

    if (beatIndex < beats.length - 1) {
      const nextIndex = beatIndex + 1;
      const nextBeat = beats[nextIndex];
      const sameSpeaker =
        currentBeat.isNarrator === nextBeat.isNarrator &&
        currentBeat.speaker.toLowerCase() === nextBeat.speaker.toLowerCase();
      setBeatIndex(nextIndex);
      setTypedChars(reduceMotion ? nextBeat.text.length : 0);
      if (sameSpeaker) {
        playAdvanceTick();
      } else {
        playMessageIn(getSenderPitch(nextBeat.speaker));
      }
    }
  }, [beatIndex, beats, currentBeat.isNarrator, currentBeat.speaker, fullText.length, isSubmitting, pendingChoice, reduceMotion, typedChars]);

  const handleSkipAll = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    unlockAudio();
    const lastIdx = beats.length - 1;
    setBeatIndex(lastIdx);
    setTypedChars(beats[lastIdx]?.text.length ?? 0);
    playSkipBurst();
  };

  // Pintasan keyboard Space / Enter untuk melanjutkan dialog dengan cepat.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isHistoryOpen || isMapOpen || pendingChoice || showChoices) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'BUTTON' || target.tagName === 'TEXTAREA' || target.tagName === 'INPUT' || target.tagName === 'A')) {
        return;
      }
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        handleAdvance();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAdvance, isHistoryOpen, isMapOpen, pendingChoice, showChoices]);

  const turns = buildAnsweredTurns(storyCase, answers);
  const displayedChoices = rotateChoices(choices, scene.id, stepNumber);
  const bgmLabel = getBgmLabel(storyCase.id);
  const unlockedCount = new Set(
    discoveredEndingIds.filter((id) => storyCase.endings.some((ending) => ending.id === id)),
  ).size;

  // Tentukan siapa karakter utama & pendamping yang berdiri di panggung.
  // Saat penjelasan masalah awal (narrator), Tala muncul sebagai pemandu cerita.
  const firstCharacter = messages[0]?.sender ?? scene.speakerName?.trim() ?? 'Tala';
  const activeSpeaker = pendingChoice
    ? 'Kamu'
    : currentBeat.isNarrator
      ? 'Tala'
      : currentBeat.speaker;

  const secondarySpeaker = useMemo(() => {
    if (pendingChoice) return activeSpeaker === 'Kamu' ? beats[beats.length - 1]?.speaker ?? firstCharacter : null;
    if (currentBeat.isNarrator) return null;
    for (let i = beatIndex - 1; i >= 0; i -= 1) {
      if (!beats[i].isNarrator && beats[i].speaker.toLowerCase() !== currentBeat.speaker.toLowerCase()) {
        return beats[i].speaker;
      }
    }
    return null;
  }, [activeSpeaker, beatIndex, beats, currentBeat.isNarrator, currentBeat.speaker, firstCharacter, pendingChoice]);

  const handleSelect = async (choice: Choice) => {
    if (isSubmitting || !showChoices) return;
    clearTimers();
    unlockAudio();
    playMessageOut();

    setIsSubmitting(true);
    setSubmitError(null);
    setPendingChoice(choice);
    setShowConsequence(false);
    setConsequenceSecondsLeft(0);

    try {
      if (choice.consequence) {
        if (!reduceMotion) {
          await new Promise<void>((resolve) => schedule(resolve, 320));
        }
        setShowConsequence(true);
        setConsequenceSecondsLeft(10);
        playConsequence();

        await new Promise<void>((resolve) => {
          consequenceResolverRef.current = resolve;
          for (let sec = 1; sec < 10; sec += 1) {
            schedule(() => setConsequenceSecondsLeft(10 - sec), sec * 1000);
          }
          schedule(() => {
            if (consequenceResolverRef.current === resolve) {
              consequenceResolverRef.current = null;
              resolve();
            }
          }, 10_000);
        });
      } else if (!reduceMotion) {
        await new Promise<void>((resolve) => schedule(resolve, 520));
      }

      await onSubmit(choice.id, buildAutoReason(choice));
    } catch (error) {
      consequenceResolverRef.current = null;
      setPendingChoice(null);
      setShowConsequence(false);
      setConsequenceSecondsLeft(0);
      setSubmitError(getErrorMessage(error));
      setIsSubmitting(false);
    }
  };

  const visibleDialogueText = pendingChoice
    ? pendingChoice.text
    : fullText.slice(0, typedChars);

  const gridColsClass =
    displayedChoices.length >= 3
      ? 'grid-cols-1 md:grid-cols-3'
      : displayedChoices.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-1';

  const consequenceMood: CharacterMood = pendingChoice
    ? inferCharacterMood(pendingChoice.consequence ?? pendingChoice.text)
    : 'thinking';
  const userReactionMood: CharacterMood =
    consequenceMood === 'worried'
      ? 'thinking'
      : consequenceMood === 'surprised'
        ? 'surprised'
        : 'happy';

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-slate-900">
      {/* Latar pixel-art animasi penuh layar */}
      <PixelBackground caseId={storyCase.id} sceneId={scene.id} />

      {/* Header HUD tipis di atas */}
      <header className="relative z-20 shrink-0 border-b-2 border-ink bg-surface/95 px-3 py-2 sm:px-5 sm:py-2.5">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 sm:gap-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              to="/"
              aria-label="Kembali ke beranda"
              className="grid size-8 shrink-0 place-items-center rounded-lg border-2 border-ink bg-surface text-ink shadow-soft transition hover:-translate-y-0.5 hover:bg-peach active:translate-y-0 sm:size-9 sm:rounded-xl"
            >
              <ArrowLeftIcon className="size-4" />
            </Link>

            <div className="min-w-0">
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="truncate text-sm font-extrabold tracking-tight text-ink outline-none sm:text-base"
              >
                {storyCase.title}
              </h1>
              <p className="flex items-center gap-1.5 truncate text-[10px] font-bold text-ink-soft sm:text-xs">
                <span className="inline-flex items-center gap-1">
                  <FlagIcon className="size-3 text-primary" />
                  Adegan {stepNumber}: {scene.title}
                </span>
                <span className="hidden text-ink-muted sm:inline">·</span>
                <span className="hidden items-center gap-1 text-primary sm:inline-flex">
                  <MusicIcon className="size-3" />
                  {bgmLabel}
                </span>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setIsMapOpen(true)}
              aria-label="Buka peta ending"
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-ink bg-peach px-2 py-1 text-[11px] font-extrabold text-ink shadow-soft transition hover:-translate-y-0.5 active:translate-y-0 sm:px-2.5"
            >
              <MapIcon className="size-3.5" />
              <span className="hidden sm:inline">Ending</span>
              <span className="rounded bg-ink px-1 text-[9px] text-surface tabular-nums">
                {unlockedCount}/{storyCase.endings.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setIsHistoryOpen(true)}
              aria-label="Buka riwayat cerita"
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-ink bg-surface px-2 py-1 text-[11px] font-extrabold text-ink shadow-soft transition hover:-translate-y-0.5 hover:bg-sky/60 active:translate-y-0 sm:px-2.5"
            >
              <span className="hidden sm:inline">Riwayat</span>
              <span className="sm:hidden">Log</span>
              {turns.length > 0 ? (
                <span className="rounded bg-ink px-1 text-[9px] text-surface">{turns.length}</span>
              ) : null}
            </button>
            <SoundToggleButton />
          </div>
        </div>
      </header>

      {/* Panggung karakter besar */}
      <div
        className="relative z-10 flex min-h-0 flex-1 items-end justify-center px-4 pt-4 pb-2 sm:px-8 sm:pb-3"
        onClick={!showChoices && !pendingChoice ? handleAdvance : undefined}
      >
        <div className="relative mx-auto flex h-full w-full max-w-5xl items-end justify-center gap-4 sm:justify-between sm:gap-8">
          {/* Karakter utama / lawan bicara di kiri */}
          <div className="flex items-end justify-center sm:pl-4 md:pl-8">
            {pendingChoice ? (
              <StageSprite
                key={`react-${pendingChoice.id}-${consequenceMood}`}
                name={beats[beats.length - 1]?.speaker ?? firstCharacter}
                mood={consequenceMood}
                isTalking={false}
                reactionBadge={REACTION_BADGE[consequenceMood]}
                sizeClass="size-32 sm:size-44 md:size-52"
              />
            ) : (
              <StageSprite
                key={`speaker-${activeSpeaker}`}
                name={activeSpeaker}
                mood={
                  currentBeat.isNarrator ? 'thinking' : inferCharacterMood(currentBeat.text)
                }
                isTalking={isTyping}
                sizeClass="size-32 sm:size-48 md:size-56 lg:size-64"
              />
            )}
          </div>

          {/* Properti visual interaktif di tengah panggung (sesuai konteks ucapan) */}
          {!pendingChoice ? (
            <div className="flex flex-col items-center gap-2 self-center">
              <SceneStageProp
                caseId={storyCase.id}
                sceneId={scene.id}
                isNarrator={currentBeat.isNarrator}
                speaker={currentBeat.speaker}
                messageIndex={currentBeat.messageIndex}
              />
              {currentBeat.showAttachment ? (
                <div className="animate-stage-enter hidden max-w-xs md:block">
                  <ChatAttachment
                    caseId={storyCase.id}
                    sceneId={scene.id}
                    messageIndex={0}
                  />
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Karakter pendamping atau karakter Kamu di kanan */}
          <div className="flex items-end justify-center sm:pr-4 md:pr-8">
            {pendingChoice ? (
              <StageSprite
                key={`stage-user-${pendingChoice.id}`}
                name="Kamu"
                mood={userReactionMood}
                isTalking={false}
                isUser
                sizeClass="size-32 sm:size-44 md:size-52"
              />
            ) : secondarySpeaker ? (
              <StageSprite
                key={`secondary-${secondarySpeaker}`}
                name={secondarySpeaker}
                mood="idle"
                isTalking={false}
                isDimmed
                sizeClass="hidden size-32 sm:block md:size-44"
              />
            ) : null}
          </div>
        </div>
      </div>

      {/* Kotak dialog visual novel & pilihan jawaban menempel di bawah */}
      <footer className="relative z-20 shrink-0 px-3 pb-3 sm:px-5 sm:pb-4">
        <div className="mx-auto w-full max-w-5xl">
          {/* Kartu lampiran versi mobile */}
          {currentBeat.showAttachment && !pendingChoice ? (
            <div className="mb-2 md:hidden">
              <ChatAttachment
                caseId={storyCase.id}
                sceneId={scene.id}
                messageIndex={0}
              />
            </div>
          ) : null}

          {/* Dampak pilihan muncul jelas selama 10 detik dengan tombol Lanjut/Skip */}
          {pendingChoice?.consequence && showConsequence ? (
            <div className="animate-chat-badge mb-2.5 flex flex-col items-center justify-between gap-2.5 rounded-card border-2 border-ink bg-lavender px-4 py-3 text-center shadow-card sm:flex-row sm:text-left">
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-extrabold tracking-[0.14em] text-primary uppercase">
                  Dampak pilihanmu · {consequenceSecondsLeft}d
                </p>
                <p className="mt-0.5 text-xs leading-relaxed font-extrabold text-ink sm:text-sm">
                  {pendingChoice.consequence}
                </p>
              </div>
              <button
                type="button"
                onClick={handleSkipConsequence}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border-2 border-ink bg-peach px-3.5 py-1.5 text-xs font-extrabold text-ink shadow-soft transition hover:-translate-y-0.5 active:translate-y-0"
              >
                <FastForwardIcon className="size-3.5" />
                <span>Lanjut ({consequenceSecondsLeft}d)</span>
              </button>
            </div>
          ) : null}

          {/* Tab nama pembicara + indikator langkah */}
          <div className="flex items-end justify-between gap-2 px-2 sm:px-3">
            <span
              className={cn(
                'inline-flex items-center gap-2 rounded-t-xl border-2 border-b-0 border-ink px-3.5 py-1 text-xs font-extrabold shadow-soft sm:text-sm',
                pendingChoice
                  ? 'bg-peach text-ink'
                  : currentBeat.isNarrator
                    ? 'bg-ink text-surface'
                    : getSpeakerBadgeClass(currentBeat.speaker),
              )}
            >
              {isTyping && !currentBeat.isNarrator ? (
                <span
                  aria-hidden="true"
                  className="animate-status-pulse size-2 rounded-full bg-primary"
                />
              ) : null}
              <span>
                {pendingChoice
                  ? 'Kamu'
                  : currentBeat.isNarrator
                    ? stepNumber === 1
                      ? `Tala · Penjelasan Awal`
                      : `Tala · ${scene.title}`
                    : currentBeat.speaker}
              </span>
            </span>

            <div className="mb-1 flex items-center gap-1.5">
              {/* Titik & hitungan progres baris dialog */}
              <div className="hidden items-center gap-1.5 rounded-full border border-ink bg-surface/90 px-2.5 py-0.5 sm:flex">
                <span className="text-[10px] font-extrabold text-ink-soft tabular-nums">
                  {beatIndex + 1}/{beats.length}
                </span>
                <div className="flex items-center gap-1">
                  {beats.map((beat, idx) => (
                    <span
                      key={beat.id}
                      className={cn(
                        'size-1.5 rounded-full transition-colors',
                        idx < beatIndex
                          ? 'bg-primary'
                          : idx === beatIndex
                            ? 'bg-peach ring-1 ring-ink'
                            : 'bg-ink/20',
                      )}
                    />
                  ))}
                </div>
              </div>

              {!showChoices && !pendingChoice ? (
                <button
                  type="button"
                  onClick={handleSkipAll}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-ink bg-surface px-2.5 py-0.5 text-[11px] font-extrabold text-ink shadow-soft transition hover:-translate-y-0.5 hover:bg-peach active:translate-y-0"
                >
                  <FastForwardIcon className="size-3" />
                  <span>Langsung pilih</span>
                </button>
              ) : null}
            </div>
          </div>

          {/* Isi kotak dialog utama */}
          <div
            onClick={!showChoices && !pendingChoice ? handleAdvance : undefined}
            className={cn(
              'rounded-panel rounded-tl-none border-2 border-ink bg-surface/95 p-3.5 shadow-card sm:p-4',
              !showChoices && !pendingChoice ? 'cursor-pointer' : '',
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="min-h-[2.2rem] text-sm leading-relaxed font-bold text-ink sm:text-[1.02rem]">
                {visibleDialogueText}
                {isTyping ? (
                  <span
                    aria-hidden="true"
                    className="animate-cursor-blink ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-primary"
                  />
                ) : null}
              </p>

              {!showChoices && !pendingChoice ? (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleAdvance();
                  }}
                  className="shrink-0 cursor-pointer self-end rounded-lg border-2 border-ink bg-peach px-3 py-1.5 text-xs font-extrabold text-ink shadow-soft transition hover:-translate-y-0.5 active:translate-y-0"
                >
                  {isTyping ? 'Percepat' : 'Lanjut ▸'}
                </button>
              ) : null}
            </div>

            {/* Baki pilihan balasan langsung muncul di dalam kotak dialog */}
            {showChoices ? (
              <div className="animate-chat-badge mt-3 border-t-2 border-dashed border-ink/20 pt-3">
                <p className="mb-2 text-[11px] font-extrabold tracking-[0.12em] text-primary uppercase">
                  Pilih jawabanmu
                </p>
                <div
                  className={cn(
                    '-mx-1 grid max-h-[36dvh] gap-2.5 overflow-y-auto px-1 pt-1.5 pb-2.5 sm:gap-3',
                    gridColsClass,
                  )}
                >
                  {displayedChoices.map((choice) => (
                    <ReplyOption
                      key={choice.id}
                      text={choice.text}
                      description={choice.description}
                      disabled={isSubmitting}
                      compact
                      onSelect={() => void handleSelect(choice)}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {pendingChoice && !showConsequence ? (
              <p role="status" className="mt-2 text-xs font-bold text-ink-soft">
                Melanjutkan cerita…
              </p>
            ) : null}

            {submitError ? (
              <div className="mt-2.5 flex flex-col gap-2 rounded-xl border-2 border-danger bg-danger-soft px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                <p role="alert" className="flex items-start gap-2 text-xs font-semibold text-danger sm:text-sm">
                  <AlertIcon className="mt-0.5 size-4 shrink-0" />
                  {submitError}
                </p>
                <Button variant="secondary" size="sm" onClick={onReload} className="shrink-0">
                  <RefreshIcon className="size-4" />
                  Muat ulang
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </footer>

      <EndingMapDrawer
        caseTitle={storyCase.title}
        endings={storyCase.endings}
        discoveredEndingIds={discoveredEndingIds}
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
      />

      <HistoryDrawer
        caseId={storyCase.id}
        turns={turns}
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
      />
    </div>
  );
}
