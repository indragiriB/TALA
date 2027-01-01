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
    | 'bk-shield'
    | 'water-flask'
    | 'factory-seal'
    | 'notebook'
    | 'cucumber'
    | 'trophy-medal'
    | 'verified-badge';
}

function resolvePropSpec(
  caseId: string,
  sceneId: string,
  isNarrator: boolean,
  speaker: string,
  messageIndex?: number,
): StagePropSpec | null {
  const upperScene = sceneId.toUpperCase();
  const lowerSpeaker = speaker.trim().toLowerCase();

  if (caseId === 'grup-tanpa-rani') {
    if (upperScene === 'S1') {
      if (isNarrator) {
        return {
          id: 'rani-s1-phone',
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
          id: 'rani-s1-photo',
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
          id: 'rani-s1-read',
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
          id: 'rani-s1-worry',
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
          id: 'rani-s2a-desk',
          title: 'Bangku Kosong · Baris 2',
          subtitle: 'Rani tidak masuk hari ini',
          inspectNote: 'Tangkapan layar ejekan semalam ternyata sudah sampai ke ponsel Rani.',
          toneClass: 'bg-surface/95',
          motionClass: 'animate-float',
          artwork: 'empty-desk',
        };
      }
      return {
        id: 'rani-s2a-hush',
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
          id: 'rani-s2b-absen',
          title: 'Daftar Hadir Kelas',
          subtitle: 'Rani absen 2 hari',
          inspectNote: 'Wali kelas mulai curiga ada masalah serius yang tidak diceritakan.',
          toneClass: 'bg-peach/95',
          motionClass: 'animate-float',
          artwork: 'attendance',
        };
      }
      return {
        id: 'rani-s2b-hush',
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
        id: 'rani-s2c-dm',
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
        id: 'rani-s3-bk',
        title: 'Ruang Konseling Aman',
        subtitle: 'Langkah berani & bijak',
        inspectNote: 'Melapor ke guru BK melindungi korban tanpa menyebar ulang foto ejekan.',
        toneClass: 'bg-emerald-100',
        motionClass: 'animate-float',
        artwork: 'bk-shield',
      };
    }
  }

  if (caseId === 'sungai-hitam-di-desa-kami') {
    if (upperScene === 'S1') {
      if (isNarrator || messageIndex === 0) {
        return {
          id: 'sungai-s1-video',
          title: 'Video Sungai Hitam',
          subtitle: 'Viral di grup warga',
          inspectNote: 'Video ini belum disertai hasil uji laboratorium atau pemeriksaan resmi.',
          toneClass: 'bg-peach/95',
          motionClass: 'animate-phone-buzz',
          artwork: 'phone-buzz',
        };
      }
      if (messageIndex === 1) {
        return {
          id: 'sungai-s1-share',
          title: 'Desakan Share Grup',
          subtitle: 'Maya mengajak ikut sebarkan',
          inspectNote: 'Menyebarkan tuduhan sebelum ada bukti bisa merugikan orang yang tidak bersalah.',
          toneClass: 'bg-blush/90',
          motionClass: 'animate-status-pulse',
          artwork: 'read-receipt',
        };
      }
      return {
        id: 'sungai-s1-ibu',
        title: 'Pabrik Tempat Ibu Bekerja',
        subtitle: '20 warga bergantung di sini',
        inspectNote: 'Keputusan tergesa-gesa bisa berdampak pada nafkah banyak keluarga.',
        toneClass: 'bg-lavender/95',
        motionClass: 'animate-float',
        artwork: 'worry-cloud',
      };
    }
    if (upperScene === 'S2A') {
      return {
        id: 'sungai-s2a-seal',
        title: 'Pabrik Disegel Petugas',
        subtitle: 'Sungai masih tetap hitam',
        inspectNote: 'Pabrik sudah ditutup, tetapi warna air sungai belum berubah — ada sumber lain!',
        toneClass: 'bg-blush/95',
        motionClass: 'animate-phone-buzz',
        artwork: 'factory-seal',
      };
    }
    if (upperScene === 'S2B') {
      return {
        id: 'sungai-s2b-sick',
        title: 'Keluhan Warga Tepi Sungai',
        subtitle: 'Dika gatal-gatal karena air',
        inspectNote: 'Air sungai makin keruh dan mulai mengganggu kesehatan anak-anak sekitar.',
        toneClass: 'bg-peach/95',
        motionClass: 'animate-char-shiver',
        artwork: 'water-flask',
      };
    }
    if (upperScene === 'S2C') {
      return {
        id: 'sungai-s2c-sample',
        title: 'Mencari Sampel & Saksi',
        subtitle: 'Dituduh membela pabrik',
        inspectNote: 'Mengumpulkan bukti di lapangan butuh kesabaran meski sempat dicurigai.',
        toneClass: 'bg-sky/95',
        motionClass: 'animate-float',
        artwork: 'water-flask',
      };
    }
    if (upperScene === 'S3') {
      return {
        id: 'sungai-s3-lab',
        title: 'Hasil Uji Air Bu Dina',
        subtitle: 'Ada 3 sumber limbah berbeda',
        inspectNote: 'Selain pabrik tahu, peternakan dan bengkel di hulu juga menyumbang limbah.',
        toneClass: 'bg-sky/95',
        motionClass: 'animate-status-pulse',
        artwork: 'water-flask',
      };
    }
    if (upperScene === 'S4') {
      return {
        id: 'sungai-s4-deal',
        title: 'Rapat Biaya Pengolahan',
        subtitle: 'Mencari solusi adil warga',
        inspectNote: 'Bagaimana cara membersihkan sungai tanpa membuat para pekerja kehilangan nafkah?',
        toneClass: 'bg-emerald-100',
        motionClass: 'animate-float',
        artwork: 'bk-shield',
      };
    }
  }

  if (caseId === 'informasi-tanpa-sumber') {
    if (upperScene === 'S1') {
      if (isNarrator || messageIndex === 0) {
        return {
          id: 'info-s1-ss',
          title: 'Screenshot Pengumuman',
          subtitle: 'Tanpa logo & nama situs',
          inspectNote: 'Gambar tanpa sumber resmi dan tanpa tanggal lengkap rawan hoaks/editan.',
          toneClass: 'bg-peach/95',
          motionClass: 'animate-phone-buzz',
          artwork: 'edited-photo',
        };
      }
      return {
        id: 'info-s1-chat',
        title: 'Grup Kelas Heboh',
        subtitle: 'Teman-teman sudah percaya',
        inspectNote: 'Banyak yang langsung berencana begadang sebelum mengecek kebenarannya.',
        toneClass: 'bg-sky/90',
        motionClass: 'animate-status-pulse',
        artwork: 'read-receipt',
      };
    }
    if (upperScene === 'S2A') {
      return {
        id: 'info-s2a-spread',
        title: 'Menyebar ke Grup Lain',
        subtitle: 'Makin banyak yang percaya',
        inspectNote: 'Sekali diteruskan, kabar yang belum tentu benar cepat menyebar ke mana-mana.',
        toneClass: 'bg-blush/95',
        motionClass: 'animate-phone-buzz',
        artwork: 'phone-buzz',
      };
    }
    if (upperScene === 'S2B' || upperScene === 'S2C') {
      return {
        id: 'info-s2bc-check',
        title: 'Cek Sumber Asli',
        subtitle: 'Memastikan ke situs & pengirim',
        inspectNote: 'Menanyakan asal gambar dan mengecek kanal resmi mencegah salah jadwal.',
        toneClass: 'bg-sky/95',
        motionClass: 'animate-float',
        artwork: 'attendance',
      };
    }
    if (upperScene === 'S3') {
      return {
        id: 'info-s3-official',
        title: 'Info Resmi Bu Sinta',
        subtitle: 'Besok sekolah tetap masuk!',
        inspectNote: 'Tangkapan layar tadi ternyata pengumuman tahun lalu yang diedit ulang.',
        toneClass: 'bg-emerald-100',
        motionClass: 'animate-float',
        artwork: 'verified-badge',
      };
    }
  }

  if (caseId === 'dilema-jawaban-tugas') {
    if (upperScene === 'S1') {
      if (isNarrator || messageIndex === 0) {
        return {
          id: 'tugas-s1-deadline',
          title: 'Tenggat Jam 07:00 Pagi',
          subtitle: 'Nadia panik belum selesai',
          inspectNote: 'Kamu sudah begadang mengerjakan sendiri; Nadia meminta foto jawabanmu.',
          toneClass: 'bg-lavender/95',
          motionClass: 'animate-phone-buzz',
          artwork: 'phone-buzz',
        };
      }
      return {
        id: 'tugas-s1-book',
        title: 'Buku Catatan Matematika',
        subtitle: 'Hasil kerja kerasmu sendiri',
        inspectNote: 'Menyalin jawaban melanggar aturan, tapi Nadia sedang sangat kesulitan.',
        toneClass: 'bg-peach/95',
        motionClass: 'animate-float',
        artwork: 'notebook',
      };
    }
    if (upperScene === 'S2A') {
      return {
        id: 'tugas-s2a-copy',
        title: 'Foto Jawaban Terkirim',
        subtitle: 'Nadia langsung menyalinnya',
        inspectNote: 'Tugas memang cepat selesai, tetapi Nadia belum mengerti cara mengerjakannya.',
        toneClass: 'bg-blush/90',
        motionClass: 'animate-float',
        artwork: 'edited-photo',
      };
    }
    if (upperScene === 'S2B') {
      return {
        id: 'tugas-s2b-hurt',
        title: 'Pesan Terputus',
        subtitle: 'Nadia merasa dijauhi',
        inspectNote: 'Menolak dengan keras tanpa menawarkan bantuan lain membuat teman tersinggung.',
        toneClass: 'bg-lavender/95',
        motionClass: 'animate-char-shiver',
        artwork: 'worry-cloud',
      };
    }
    if (upperScene === 'S2C' || upperScene === 'S3') {
      return {
        id: 'tugas-s3-guide',
        title: 'Belajar Bersama Tengah Malam',
        subtitle: 'Membimbing langkah demi langkah',
        inspectNote: 'Memberi petunjuk soal membantu teman benar-benar paham tanpa menyontek.',
        toneClass: 'bg-emerald-100',
        motionClass: 'animate-float',
        artwork: 'notebook',
      };
    }
  }

  if (caseId === 'kancil-dan-kebun-timun') {
    if (upperScene === 'S1') {
      return {
        id: 'kancil-s1-cucumber',
        title: 'Kebun Timun & Kemarau',
        subtitle: 'Dua kepentingan berbeda',
        inspectNote: 'Pak Tani rugi panennya berkurang, sementara hutan sedang kering tanpa makanan.',
        toneClass: 'bg-emerald-100',
        motionClass: 'animate-float',
        artwork: 'cucumber',
      };
    }
    if (upperScene === 'S2A') {
      return {
        id: 'kancil-s2a-trap',
        title: 'Pagar & Perangkap Kebun',
        subtitle: 'Kancil terjebak di pintu kebun',
        inspectNote: 'Hukuman keras membuat Kancil takut, namun belum menyelesaikan kelaparan di hutan.',
        toneClass: 'bg-blush/95',
        motionClass: 'animate-char-shiver',
        artwork: 'hush-lock',
      };
    }
    if (upperScene === 'S2B' || upperScene === 'S2C') {
      return {
        id: 'kancil-s2bc-talk',
        title: 'Musyawarah Balai Hutan',
        subtitle: 'Mendengarkan kedua pihak',
        inspectNote: 'Kancil jujur soal kemarau, warga desa juga butuh kebun tetap aman.',
        toneClass: 'bg-peach/95',
        motionClass: 'animate-float',
        artwork: 'dm-rani',
      };
    }
    if (upperScene === 'S3') {
      return {
        id: 'kancil-s3-coop',
        title: 'Jaga Kebun & Saluran Air',
        subtitle: 'Solusi adil saling bantu',
        inspectNote: 'Kancil mengusir hama kebun, warga desa ikut membersihkan saluran air ke hutan.',
        toneClass: 'bg-emerald-100',
        motionClass: 'animate-float',
        artwork: 'bk-shield',
      };
    }
  }

  if (caseId === 'lomba-hutan-kura-kura-kelinci') {
    if (upperScene === 'S1') {
      return {
        id: 'lomba-s1-sleep',
        title: 'Gosip Penonton Hutan',
        subtitle: 'Kelinci diejek sombong',
        inspectNote: 'Banyak penonton langsung menertawakan sebelum tahu kenapa Kelinci ketiduran.',
        toneClass: 'bg-peach/95',
        motionClass: 'animate-phone-buzz',
        artwork: 'worry-cloud',
      };
    }
    if (upperScene === 'S2A') {
      return {
        id: 'lomba-s2a-trophy',
        title: 'Piala Juara Lari',
        subtitle: 'Kura-kura merasa tidak enak',
        inspectNote: 'Kura-kura mendengar kabar bahwa Kelinci sempat menolong anak landak pagi itu.',
        toneClass: 'bg-sky/90',
        motionClass: 'animate-float',
        artwork: 'trophy-medal',
      };
    }
    if (upperScene === 'S2B' || upperScene === 'S2C') {
      return {
        id: 'lomba-s2bc-fact',
        title: 'Fakta di Balik Lomba',
        subtitle: 'Kelinci menolong anak landak',
        inspectNote: 'Kaki Kelinci lecet karena lari naik turun bukit sebelum lomba dimulai.',
        toneClass: 'bg-emerald-100',
        motionClass: 'animate-float',
        artwork: 'verified-badge',
      };
    }
    if (upperScene === 'S3') {
      return {
        id: 'lomba-s3-award',
        title: 'Dua Penghargaan Adil',
        subtitle: 'Ketekunan & kepedulian',
        inspectNote: 'Semua warga hutan diajak menghargai usaha keras sekaligus kebaikan hati.',
        toneClass: 'bg-peach/95',
        motionClass: 'animate-char-celebrate',
        artwork: 'trophy-medal',
      };
    }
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
    case 'water-flask':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="9" y="3" width="6" height="3" fill="#18181B" />
          <rect x="10" y="6" width="4" height="4" fill="#BAE6FD" />
          <rect x="6" y="10" width="12" height="10" fill="#38BDF8" stroke="#18181B" strokeWidth="1.5" />
          <rect x="8" y="14" width="8" height="4" fill="#0284C7" />
        </svg>
      );
    case 'factory-seal':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="4" y="9" width="16" height="11" fill="#FDE68A" stroke="#18181B" strokeWidth="1.5" />
          <rect x="14" y="3" width="4" height="6" fill="#64748B" />
          <rect x="4" y="13" width="16" height="3" fill="#EF4444" />
          <rect x="6" y="14" width="12" height="1" fill="#FFFFFF" />
        </svg>
      );
    case 'notebook':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="3" y="5" width="9" height="14" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
          <rect x="12" y="5" width="9" height="14" fill="#F8FAFC" stroke="#18181B" strokeWidth="1.5" />
          <rect x="5" y="9" width="5" height="1.5" fill="#2563EB" />
          <rect x="5" y="13" width="4" height="1.5" fill="#94A3B8" />
          <rect x="14" y="9" width="5" height="1.5" fill="#2563EB" />
        </svg>
      );
    case 'cucumber':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="4" y="10" width="16" height="6" rx="3" fill="#16A34A" stroke="#18181B" strokeWidth="1.5" />
          <rect x="7" y="12" width="3" height="2" fill="#86EFAC" />
          <rect x="13" y="12" width="4" height="2" fill="#86EFAC" />
          <rect x="17" y="7" width="3" height="3" fill="#22C55E" />
        </svg>
      );
    case 'trophy-medal':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="7" y="4" width="10" height="8" fill="#FACC15" stroke="#18181B" strokeWidth="1.5" />
          <rect x="10" y="12" width="4" height="4" fill="#EAB308" />
          <rect x="8" y="16" width="8" height="3" fill="#FB923C" stroke="#18181B" strokeWidth="1.5" />
        </svg>
      );
    case 'verified-badge':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="size-9 shrink-0">
          <rect x="4" y="4" width="16" height="16" rx="4" fill="#22C55E" stroke="#18181B" strokeWidth="1.5" />
          <path d="M8 12.5 L11 15.5 L16.5 9.5" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="square" />
        </svg>
      );
  }
}

/**
 * Properti visual interaktif di tengah panggung yang berubah mengikuti kalimat
 * yang sedang diucapkan tokoh di seluruh cerita ThinkTrail/TALA.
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
