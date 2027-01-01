import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react';
import { Link } from 'react-router';
import { EndingMapDrawer, EndingMapStrip } from '@/components/story/EndingMap';
import { HistoryDrawer } from '@/components/story/HistoryDrawer';
import { PixelBackground } from '@/components/story/PixelBackground';
import { SoundToggleButton } from '@/components/story/SoundToggleButton';
import { Button, ButtonLink } from '@/components/ui/Button';
import {
  AlertIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  FlagIcon,
  InfoIcon,
  MapIcon,
  MusicIcon,
  RefreshIcon,
} from '@/components/ui/icons';
import { Mascot } from '@/components/ui/Mascot';
import { getErrorMessage } from '@/data/repository';
import { playEndingChime, playToggleOn } from '@/lib/chatAudio';
import { getBgmLabel } from '@/lib/chatBgm';
import { cn } from '@/lib/cn';
import { buildAnsweredTurns } from '@/lib/storyChat';
import type { Answer, Attempt, Case, Ending, Reflection } from '@/types/models';

const MIN_REFLECTION_LENGTH = 10;

const CONFETTI_PIECES = [
  { left: '10%', color: 'bg-peach', delay: '0ms' },
  { left: '24%', color: 'bg-blush', delay: '320ms' },
  { left: '38%', color: 'bg-sky', delay: '650ms' },
  { left: '54%', color: 'bg-lavender', delay: '180ms' },
  { left: '68%', color: 'bg-rose', delay: '500ms' },
  { left: '82%', color: 'bg-primary-soft', delay: '820ms' },
  { left: '92%', color: 'bg-peach', delay: '400ms' },
];

const STANCE_OPTIONS = [
  { id: 'yakin', label: 'Yakin pilihanku', opinionChanged: false },
  { id: 'penasaran', label: 'Coba jalur lain', opinionChanged: true },
  { id: 'baru', label: 'Paham sisi baru', opinionChanged: true },
] as const;

const REFLECTION_STARTERS = [
  'Awalnya aku memilih ini karena ',
  'Ternyata akibatnya ',
  'Lain kali aku akan ',
  'Yang aku sadari adalah ',
] as const;

const CATEGORY_EXAMPLES: Record<string, string> = {
  Lingkungan: 'Contoh: "Lain kali aku akan cek bukti lapangan dulu supaya tidak salah menuduh."',
  'Literasi Digital':
    'Contoh: "Yang aku sadari adalah pesan viral perlu dicek dulu ke sumber resmi."',
  'Etika & Tanggung Jawab':
    'Contoh: "Awalnya aku bingung menolak, tapi membantu belajar jauh lebih baik."',
  'Fabel & Empati':
    'Contoh: "Ternyata akibatnya berbeda setelah kita mau mendengar alasan semua pihak."',
  'Fabel & Cek Fakta':
    'Contoh: "Lain kali aku akan bertanya langsung dulu sebelum ikut mengejek."',
  'Anti-Perundungan':
    'Contoh: "Lain kali aku akan berani membela teman dan melapor ke guru BK."',
};

interface StoryEndingProps {
  storyCase: Case;
  ending: Ending;
  attempt: Attempt;
  answers: Answer[];
  discoveredEndingIds?: string[];
  newlyUnlockedId?: string | null;
  headingRef: RefObject<HTMLHeadingElement | null>;
  isStarting: boolean;
  startError: string | null;
  onSaveReflection: (reflection: Reflection) => Promise<void>;
  onReplay: () => void;
}

/**
 * Layar akhir cerita penuh layar yang lega & bersih:
 * - Kiri: Tala merayakan + kartu hasil akhir cerita + peta ending + tombol aksi.
 * - Kanan: Kartu refleksi terpisah yang lapang, tenang, dan mudah diisi.
 */
export function StoryEnding({
  storyCase,
  ending,
  attempt,
  answers,
  discoveredEndingIds = [],
  newlyUnlockedId = null,
  headingRef,
  isStarting,
  startError,
  onSaveReflection,
  onReplay,
}: StoryEndingProps) {
  const existingText =
    attempt.reflection?.changeReason ?? attempt.reflection?.nextConsideration ?? '';
  const [reflection, setReflection] = useState(existingText);
  const [selectedStance, setSelectedStance] = useState<string>(() =>
    attempt.reflection?.opinionChanged ? 'baru' : 'yakin',
  );
  const [showExample, setShowExample] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(Boolean(existingText.trim()));
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [talaHop, setTalaHop] = useState(0);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const trimmedReflection = reflection.trim();
  const isReadyToSave = trimmedReflection.length >= MIN_REFLECTION_LENGTH;
  const turns = buildAnsweredTurns(storyCase, answers);
  const bgmLabel = getBgmLabel(storyCase.id);
  const exampleText =
    CATEGORY_EXAMPLES[storyCase.category] ??
    'Contoh: "Yang aku sadari adalah setiap pilihan punya akibat bagi diri sendiri dan orang lain."';

  const discoveredSet = new Set(discoveredEndingIds);
  discoveredSet.add(ending.id);
  const unlockedCount = storyCase.endings.filter((item) => discoveredSet.has(item.id)).length;

  useEffect(() => {
    const soundTimer = window.setTimeout(() => {
      playEndingChime();
    }, 180);
    return () => window.clearTimeout(soundTimer);
  }, [attempt.id, ending.id]);

  const handleApplyStarter = (starter: string) => {
    playToggleOn();
    setSavedSuccess(false);
    setSaveError(null);
    setReflection((current) => {
      const trimmed = current.trim();
      if (!trimmed) return starter;
      if (trimmed.endsWith(starter.trim())) return current;
      const needsPeriod = !/[.!?]$/.test(trimmed);
      return `${trimmed}${needsPeriod ? '. ' : ' '}${starter}`;
    });
    window.setTimeout(() => {
      const el = textareaRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    }, 0);
  };

  const handleReflectionSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSaving) return;

    setSaveError(null);
    setSavedSuccess(false);

    if (!isReadyToSave) {
      setSaveError(
        `Tambahkan sedikit lagi ya (minimal ${MIN_REFLECTION_LENGTH} karakter) — coba ketuk salah satu pemantik.`,
      );
      return;
    }

    const stanceOption = STANCE_OPTIONS.find((item) => item.id === selectedStance);

    setIsSaving(true);
    try {
      await onSaveReflection({
        opinionChanged: stanceOption?.opinionChanged ?? false,
        changeReason: trimmedReflection,
        nextConsideration: trimmedReflection,
      });
      setSavedSuccess(true);
      setTalaHop((h) => h + 1);
      playToggleOn();
    } catch (error) {
      setSaveError(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-slate-900">
      {/* Latar pixel-art versi cerah/perayaan */}
      <PixelBackground caseId={storyCase.id} sceneId={ending.id} isEnding />

      {/* Konfeti pixel lembut */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-12 z-10 h-44 overflow-hidden">
        {CONFETTI_PIECES.map((piece, idx) => (
          <span
            key={idx}
            className={cn(
              'animate-confetti-fall absolute top-0 size-2.5 border border-ink',
              piece.color,
            )}
            style={{ left: piece.left, animationDelay: piece.delay }}
          />
        ))}
      </div>

      {/* Header HUD tipis */}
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
              <p className="truncate text-sm font-extrabold tracking-tight text-ink sm:text-base">
                {storyCase.title}
              </p>
              <p className="flex items-center gap-1.5 truncate text-[10px] font-bold text-ink-soft sm:text-xs">
                <span className="inline-flex items-center gap-1">
                  <FlagIcon className="size-3 text-primary" />
                  Selesai · {turns.length} adegan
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
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-ink bg-peach px-2.5 py-1 text-[11px] font-extrabold text-ink shadow-soft transition hover:-translate-y-0.5 active:translate-y-0"
            >
              <MapIcon className="size-3.5" />
              <span className="hidden sm:inline">Peta Ending</span>
              <span className="rounded bg-ink px-1 text-[9px] text-surface tabular-nums">
                {unlockedCount}/{storyCase.endings.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setIsHistoryOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-ink bg-surface px-2.5 py-1 text-[11px] font-extrabold text-ink shadow-soft transition hover:-translate-y-0.5 hover:bg-sky/60 active:translate-y-0"
            >
              <span>Riwayat</span>
            </button>
            <SoundToggleButton />
          </div>
        </div>
      </header>

      {/* Area utama: Tala + Peta Ending -> (Akhir Cerita || Catatan & Saran Tala) -> Refleksi */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
        <div className="mx-auto my-auto flex w-full max-w-6xl flex-col gap-4">
          {/* Bar atas: Maskot Tala + Peta Ending + Tombol Aksi */}
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:items-end">
            <div className="flex flex-col items-center text-center sm:flex-row sm:items-end sm:gap-4 sm:text-left">
              <button
                type="button"
                onClick={() => setTalaHop((h) => h + 1)}
                aria-label="Sapa Tala yang merayakan akhir cerita"
                className="relative size-20 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:size-24"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 bottom-0.5 h-3 rounded-full bg-ink/30 blur-[2px]"
                />
                <span
                  key={talaHop}
                  className={cn(
                    'relative block h-full w-full drop-shadow-[0_6px_0_rgba(24,24,27,0.45)]',
                    talaHop > 0 ? 'animate-hop' : 'animate-float',
                  )}
                >
                  <Mascot mood="encouraging" size="lg" className="h-full w-full" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsMapOpen(true)}
                className="mt-2 inline-flex cursor-pointer flex-col items-center gap-1.5 rounded-card border-2 border-ink bg-surface/95 px-4 py-2 shadow-soft transition hover:-translate-y-0.5 hover:bg-peach/40 sm:mt-0 sm:items-start"
              >
                <span className="text-[11px] font-extrabold tracking-[0.12em] text-primary uppercase">
                  {newlyUnlockedId === ending.id ? 'Ending baru terbuka' : 'Peta Ending'}
                </span>
                <EndingMapStrip
                  endings={storyCase.endings}
                  discoveredEndingIds={Array.from(discoveredSet)}
                  currentEndingId={ending.id}
                  newlyUnlockedId={newlyUnlockedId}
                />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button
                type="button"
                size="sm"
                onClick={onReplay}
                disabled={isStarting}
              >
                <RefreshIcon className="size-4" />
                {isStarting ? 'Menyiapkan…' : 'Main lagi'}
              </Button>
              <ButtonLink to="/#kasus" variant="secondary" size="sm">
                Kasus lain
                <ArrowRightIcon className="size-4" />
              </ButtonLink>
              <ButtonLink to="/" variant="secondary" size="sm">
                Beranda
              </ButtonLink>
            </div>
          </div>

          {startError ? (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-xl border-2 border-danger bg-danger-soft px-3.5 py-2.5 text-xs font-semibold text-danger"
            >
              <AlertIcon className="mt-0.5 size-4 shrink-0" />
              {startError}
            </p>
          ) : null}

          {/* Baris 1: Akhir Cerita & Feedback Tala sejajar */}
          <div
            className={cn(
              'grid gap-4 lg:items-stretch lg:gap-5',
              ending.feedback ? 'lg:grid-cols-2' : 'lg:grid-cols-1',
            )}
          >
            <article className="flex flex-col rounded-panel border-2 border-ink bg-surface/95 p-4 shadow-card sm:p-5">
              <p className="text-[11px] font-extrabold tracking-[0.14em] text-primary uppercase">
                Tala · Akhir Cerita
              </p>
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="mt-1 text-xl font-extrabold tracking-tight text-ink outline-none sm:text-2xl"
              >
                {ending.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-[0.95rem]">
                {ending.content}
              </p>
            </article>

            {ending.feedback ? (
              <aside
                aria-label="Catatan dan saran Tala"
                className={cn(
                  'flex flex-col justify-between rounded-panel border-2 border-ink p-4 shadow-card sm:p-5',
                  ending.feedback.tone === 'positive'
                    ? 'bg-emerald-100/95'
                    : ending.feedback.tone === 'caution'
                      ? 'bg-blush/75'
                      : 'bg-sky/75',
                )}
              >
                <div>
                  <p className="text-[11px] font-extrabold tracking-[0.14em] text-primary uppercase">
                    Catatan &amp; Saran Tala
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed font-extrabold text-ink sm:text-base">
                    {ending.feedback.summary}
                  </p>
                </div>

                <div className="mt-3 rounded-card border-2 border-ink/25 bg-surface/90 p-3.5">
                  <p className="text-[11px] font-extrabold tracking-[0.1em] text-primary uppercase">
                    Saran ke depan
                  </p>
                  <p className="mt-1 text-xs leading-relaxed font-semibold text-ink sm:text-sm">
                    {ending.feedback.nextStep}
                  </p>
                </div>
              </aside>
            ) : null}
          </div>

          {/* Baris 2: Kartu Refleksi Akhir */}
          <section
            aria-labelledby="reflection-card-heading"
            className="rounded-panel border-2 border-ink bg-surface/95 p-4 shadow-card sm:p-5"
          >
            <div className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <p className="text-[11px] font-extrabold tracking-[0.14em] text-primary uppercase">
                      Refleksi Akhir
                    </p>
                    {savedSuccess ? (
                      <span
                        role="status"
                        className="inline-flex items-center gap-1 rounded-full border border-ink bg-primary-soft px-2 py-0.5 text-[10px] font-extrabold text-ink"
                      >
                        <CheckIcon className="size-3 text-primary" />
                        Tersimpan
                      </span>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowExample((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-ink/30 bg-canvas px-2.5 py-1 text-[11px] font-extrabold text-primary transition hover:border-ink hover:bg-primary-soft"
                  >
                    <InfoIcon className="size-3.5" />
                    {showExample ? 'Tutup contoh' : 'Contoh'}
                  </button>
                </div>

                <h2
                  id="reflection-card-heading"
                  className="mt-2 text-base leading-snug font-extrabold tracking-tight text-ink sm:text-lg"
                >
                  {ending.reflectionQuestion}
                </h2>

                {showExample ? (
                  <p className="animate-chat-badge mt-2.5 rounded-xl border border-ink/25 bg-sky/35 px-3 py-2 text-xs leading-relaxed font-semibold text-ink">
                    {exampleText}
                  </p>
                ) : null}

                <div className="mt-3 flex flex-wrap gap-2">
                  {STANCE_OPTIONS.map((option) => {
                    const active = selectedStance === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          setSelectedStance(option.id);
                          setSavedSuccess(false);
                          playToggleOn();
                        }}
                        aria-pressed={active}
                        className={cn(
                          'cursor-pointer rounded-full border-2 px-3 py-1 text-xs font-extrabold transition',
                          active
                            ? 'border-ink bg-peach text-ink shadow-[2px_2px_0_#18181B]'
                            : 'border-ink/25 bg-canvas text-ink-soft hover:border-ink hover:bg-peach/40',
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleReflectionSubmit} noValidate className="space-y-2.5">
                <div>
                  <label htmlFor="reflection-text" className="sr-only">
                    Tulis refleksimu
                  </label>
                  <textarea
                    ref={textareaRef}
                    id="reflection-text"
                    rows={2}
                    value={reflection}
                    disabled={isSaving}
                    onChange={(event) => {
                      setReflection(event.target.value);
                      setSavedSuccess(false);
                    }}
                    placeholder="Tulis 1–2 kalimat singkat tentang apa yang kamu pelajari…"
                    className="block w-full resize-y rounded-card border-2 border-ink bg-canvas px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted/70 focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-70"
                  />

                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span className="mr-0.5 text-[11px] font-semibold text-ink-muted">
                      Bingung mulai?
                    </span>
                    {REFLECTION_STARTERS.map((starter) => (
                      <button
                        key={starter}
                        type="button"
                        onClick={() => handleApplyStarter(starter)}
                        className="cursor-pointer rounded-full border border-ink/25 bg-surface px-2.5 py-0.5 text-[11px] font-bold text-ink-soft transition hover:border-ink hover:bg-lavender/50 hover:text-ink"
                      >
                        + {starter.trim()}
                      </button>
                    ))}
                  </div>
                </div>

                {saveError ? (
                  <p
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border-2 border-danger bg-danger-soft px-3.5 py-2 text-xs font-semibold text-danger"
                  >
                    <AlertIcon className="mt-0.5 size-4 shrink-0" />
                    {saveError}
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p
                    className={cn(
                      'text-xs font-bold tabular-nums',
                      isReadyToSave ? 'text-emerald-700' : 'text-ink-muted',
                    )}
                  >
                    {isReadyToSave
                      ? `✓ Siap disimpan (${trimmedReflection.length} karakter)`
                      : `${trimmedReflection.length}/${MIN_REFLECTION_LENGTH} karakter`}
                  </p>
                  <Button type="submit" size="sm" disabled={isSaving}>
                    {isSaving
                      ? 'Menyimpan…'
                      : savedSuccess
                        ? 'Perbarui refleksi'
                        : 'Simpan refleksi'}
                  </Button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </div>

      <EndingMapDrawer
        caseTitle={storyCase.title}
        endings={storyCase.endings}
        discoveredEndingIds={Array.from(discoveredSet)}
        currentEndingId={ending.id}
        newlyUnlockedId={newlyUnlockedId}
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        onReplay={onReplay}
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
