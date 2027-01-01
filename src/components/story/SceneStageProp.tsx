import { useState } from 'react';
import { playToggleOn, unlockAudio } from '@/lib/chatAudio';
import { cn } from '@/lib/cn';

interface SceneStagePropProps {
  caseId: string;
  sceneId: string;
  isNarrator: boolean;
  speaker: string;
  messageIndex?: number;
}

interface StagePropSpec {
  id: string;
  title: string;
  subtitle: string;
  inspectNote: string;
  toneClass: string;
  motionClass: string;
  artwork:
    | 'phone-buzz'
    | 'edited-photo'
    | 'read-receipt'
    | 'worry-cloud'
    | 'empty-desk'
    | 'hush-lock'
    | 'attendance'
    | 'dm-rani'
    | 'bk-shield';
}

function resolvePropSpec(
  caseId: string,
  sceneId: string,
  isNarrator: boolean,
  speaker: string,
  messageIndex?: number,
): StagePropSpec | null {
  if (caseId !== 'grup-tanpa-rani') return null;

  const upperScene = sceneId.toUpperCase();
  const lowerSpeaker = speaker.trim().toLowerCase();

  if (upperScene === 'S1') {
    if (isNarrator) {
      return {
        id: 's1-phone',
        title: 'Grup Baru (Tanpa Rani)',
        subtitle: '12 pesan masuk',
        inspectNote: 'Ponselmu terus bergetar. Semua teman menunggu komentarmu.',
        toneClass: 'bg-sky/90',
        motionClass: 'animate-phone-buzz',
        artwork: 'phone-buzz',
      };
    }
    if (messageIndex === 0 || lowerSpeaker === 'dira') {
      return {
        id: 's1-photo',
        title: 'Foto Editan Rani',
        subtitle: 'Dibagikan untuk bahan tawa',
        inspectNote: 'Candaan yang merendahkan orang lain termasuk perundungan digital.',
        toneClass: 'bg-blush/95',
        motionClass: 'animate-float',
        artwork: 'edited-photo',
      };
    }
    if (messageIndex === 1 || lowerSpeaker === 'bimo') {
      return {
        id: 's1-read',
        title: 'Sudah Dibaca 3 Orang',
        subtitle: 'Mereka mendesakmu ikut',
        inspectNote: 'Tekanan teman sebaya sering membuat orang ikut salah langkah.',
        toneClass: 'bg-peach/95',
        motionClass: 'animate-status-pulse',
        artwork: 'read-receipt',
      };
    }
    if (messageIndex === 2 || lowerSpeaker === 'citra') {
      return {
        id: 's1-worry',
        title: 'Ragu & Takut',
        subtitle: 'Citra merasa tidak tega',
        inspectNote: 'Banyak teman sebenarnya tidak setuju, tetapi takut ikut dikucilkan.',
        toneClass: 'bg-lavender/95',
        motionClass: 'animate-char-shiver',
        artwork: 'worry-cloud',
      };
    }
  }

  if (upperScene === 'S2A') {
    if (isNarrator || messageIndex === 0 || lowerSpeaker === 'citra') {
      return {
        id: 's2a-desk',
        title: 'Bangku Kosong · Baris 2',
        subtitle: 'Rani tidak masuk hari ini',
        inspectNote: 'Tangkapan layar ejekan semalam ternyata sudah sampai ke ponsel Rani.',
        toneClass: 'bg-surface/95',
        motionClass: 'animate-float',
        artwork: 'empty-desk',
      };
    }
    return {
      id: 's2a-hush',
      title: 'Ditutupi Bersama',
      subtitle: 'Pura-pura tidak tahu',
      inspectNote: 'Menutupi kesalahan membuat korban semakin terisolasi dan takut.',
      toneClass: 'bg-blush/90',
      motionClass: 'animate-phone-buzz',
      artwork: 'hush-lock',
    };
  }

  if (upperScene === 'S2B') {
    if (isNarrator || messageIndex === 0 || lowerSpeaker.includes('lestari')) {
      return {
        id: 's2b-absen',
        title: 'Daftar Hadir Kelas',
        subtitle: 'Rani absen 2 hari',
        inspectNote: 'Wali kelas mulai curiga ada masalah serius yang tidak diceritakan.',
        toneClass: 'bg-peach/95',
        motionClass: 'animate-float',
        artwork: 'attendance',
      };
    }
    return {
      id: 's2b-hush',
      title: 'Jangan Bilang Guru',
      subtitle: 'Takut kena panggil',
      inspectNote: 'Diam karena takut terlibat justru membiarkan perundungan terus terjadi.',
      toneClass: 'bg-lavender/95',
      motionClass: 'animate-char-shiver',
      artwork: 'hush-lock',
    };
  }

  if (upperScene === 'S2C') {
    return {
      id: 's2c-dm',
      title: 'Pesan Pribadi Rani',
      subtitle: 'Satu dukungan sangat berarti',
      inspectNote: 'Rani akhirnya berani bercerita karena ada teman yang mau mendengarkan.',
      toneClass: 'bg-sky/95',
      motionClass: 'animate-float',
      artwork: 'dm-rani',
    };
  }

  if (upperScene === 'S3') {
    return {
      id: 's3-bk',
      title: 'Ruang Konseling Aman',
      subtitle: 'Langkah berani & bijak',
      inspectNote: 'Melapor ke guru BK melindungi korban tanpa menyebar ulang foto ejekan.',
      toneClass: 'bg-emerald-100',
      motionClass: 'animate-float',
      artwork: 'bk-shield',
    };
  }

  return null;
}

function PropPixelArt({ kind }: { kind: StagePropSpec['artwork'] }) {
  switch (kind) {
    case 'phone-buzz':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="6" y="2" width="12" height="20" rx="2" fill="#18181B" />
          <rect x="7" y="4" width="10" height="15" fill="#DBEAFE" />
          <rect x="8" y="6" width="8" height="3" fill="#2563EB" />
          <rect x="8" y="11" width="6" height="2" fill="#F472B6" />
          <rect x="8" y="14" width="7" height="2" fill="#94A3B8" />
          <rect x="11" y="20" width="2" height="1" fill="#FFFFFF" />
          <rect x="16" y="1" width="4" height="4" fill="#EF4444" />
        </svg>
      );
    case 'edited-photo':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="3" y="4" width="18" height="16" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
          <rect x="5" y="6" width="14" height="9" fill="#FCA5A5" />
          <rect x="9" y="8" width="6" height="5" fill="#18181B" />
          <rect x="6" y="17" width="12" height="1.5" fill="#BE123C" />
        </svg>
      );
    case 'read-receipt':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="3" y="5" width="18" height="12" fill="#FFFFFF" />
          <rect x="3" y="5" width="18" height="2" fill="#18181B" />
          <rect x="5" y="9" width="10" height="2" fill="#18181B" />
          <rect x="5" y="13" width="6" height="2" fill="#2563EB" />
          <rect x="14" y="13" width="5" height="2" fill="#2563EB" />
        </svg>
      );
    case 'worry-cloud':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="5" y="7" width="14" height="8" fill="#FFFFFF" />
          <rect x="7" y="5" width="10" height="2" fill="#FFFFFF" />
          <rect x="11" y="8" width="2" height="4" fill="#BE123C" />
          <rect x="11" y="13" width="2" height="1" fill="#BE123C" />
          <rect x="7" y="17" width="2" height="2" fill="#FFFFFF" />
          <rect x="5" y="20" width="2" height="2" fill="#FFFFFF" />
        </svg>
      );
    case 'empty-desk':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="4" y="9" width="16" height="3" fill="#D97706" />
          <rect x="5" y="12" width="2" height="9" fill="#78350F" />
          <rect x="17" y="12" width="2" height="9" fill="#78350F" />
          <rect x="9" y="6" width="6" height="3" fill="#FFFFFF" />
          <rect x="10" y="7" width="4" height="1" fill="#3B82F6" />
        </svg>
      );
    case 'hush-lock':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="8" y="4" width="8" height="6" fill="none" stroke="#18181B" strokeWidth="2" />
          <rect x="5" y="10" width="14" height="10" fill="#FB7185" />
          <rect x="11" y="13" width="2" height="4" fill="#18181B" />
        </svg>
      );
    case 'attendance':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="5" y="4" width="14" height="17" fill="#FFFFFF" />
          <rect x="9" y="2" width="6" height="3" fill="#D97706" />
          <rect x="7" y="8" width="10" height="2" fill="#18181B" />
          <rect x="7" y="12" width="6" height="2" fill="#94A3B8" />
          <rect x="15" y="12" width="2" height="2" fill="#EF4444" />
          <rect x="7" y="16" width="7" height="2" fill="#94A3B8" />
        </svg>
      );
    case 'dm-rani':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="3" y="5" width="18" height="13" fill="#FFFFFF" />
          <rect x="5" y="8" width="14" height="2" fill="#0284C7" />
          <rect x="5" y="12" width="10" height="2" fill="#38BDF8" />
          <rect x="16" y="14" width="4" height="4" fill="#F472B6" />
        </svg>
      );
    case 'bk-shield':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <path d="M12 3 L19 6 V12 C19 16.5 15.8 19.5 12 21 C8.2 19.5 5 16.5 5 12 V6 L12 3 Z" fill="#22C55E" stroke="#18181B" strokeWidth="1.5" />
          <rect x="10" y="10" width="2" height="4" fill="#FFFFFF" />
          <rect x="12" y="8" width="2" height="4" fill="#FFFFFF" />
        </svg>
      );
  }
}

/**
 * Properti visual interaktif di tengah panggung yang berubah mengikuti kalimat
 * yang sedang diucapkan tokoh sehingga siswa langsung melihat konteks cerita.
 */
export function SceneStageProp({
  caseId,
  sceneId,
  isNarrator,
  speaker,
  messageIndex,
}: SceneStagePropProps) {
  const [inspected, setInspected] = useState(false);
  const spec = resolvePropSpec(caseId, sceneId, isNarrator, speaker, messageIndex);
  if (!spec) return null;

  const handleInspect = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    unlockAudio();
    playToggleOn();
    setInspected((prev) => !prev);
  };

  return (
    <button
      key={spec.id}
      type="button"
      onClick={handleInspect}
      aria-expanded={inspected}
      className={cn(
        'animate-stage-enter group relative flex max-w-[240px] cursor-pointer items-center gap-2.5 rounded-2xl border-2 border-ink p-2.5 text-left shadow-card transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:max-w-[270px] sm:p-3',
        spec.toneClass,
        spec.motionClass,
      )}
    >
      <div className="grid size-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-surface p-1 shadow-soft">
        <PropPixelArt kind={spec.artwork} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-extrabold text-ink">{spec.title}</p>
        <p className="mt-0.5 text-[11px] leading-snug font-semibold text-ink-soft">
          {inspected ? spec.inspectNote : spec.subtitle}
        </p>
        <p className="mt-1 text-[9px] font-extrabold tracking-wide text-primary uppercase">
          {inspected ? 'Tutup catatan' : 'Ketuk untuk lihat'}
        </p>
      </div>
    </button>
  );
}
