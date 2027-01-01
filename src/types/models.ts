/**
 * Model data ThinkTrail.
 *
 * Nama field memakai camelCase agar nyaman dipakai di TypeScript.
 * Pemetaan ke kolom snake_case PostgreSQL/Supabase dilakukan di lapisan
 * repository (Fase 6), bukan di komponen.
 */

// ---------------------------------------------------------------------------
// Pengguna
// ---------------------------------------------------------------------------

export type Role = 'student' | 'teacher' | 'admin';

export interface Profile {
  id: string;
  /** Nama tampilan atau nama panggilan; hindari data pribadi yang tidak perlu. */
  displayName: string;
  role: Role;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Kelas dan penugasan
// ---------------------------------------------------------------------------

export interface Class {
  id: string;
  teacherId: string;
  name: string;
  /** Kode unik yang dibagikan guru agar siswa bisa bergabung. */
  joinCode: string;
  createdAt: string;
}

export interface ClassMember {
  id: string;
  classId: string;
  studentId: string;
  joinedAt: string;
}

export type AssignmentStatus = 'active' | 'closed';

export interface Assignment {
  id: string;
  classId: string;
  caseId: string;
  assignedBy: string;
  startAt: string | null;
  dueAt: string | null;
  status: AssignmentStatus;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Konten kasus
// ---------------------------------------------------------------------------

/** Penanda cerita, misalnya `{ dipercaya: true }`. */
export type FlagMap = Record<string, boolean>;

/** Syarat agar sebuah pilihan tampil. Semua syarat harus terpenuhi. */
export interface ChoiceCondition {
  flag: string;
  equals: boolean;
}

export interface Choice {
  id: string;
  /** Teks tindakan yang dipilih siswa. */
  text: string;
  /** Informasi atau konteks singkat tentang tindakan tersebut. */
  description?: string;
  /** Id adegan atau ending tujuan. */
  nextSceneId: string;
  /** Konsekuensi atau informasi lanjutan setelah pilihan diambil. */
  consequence?: string;
  /** Penanda yang disimpan ketika pilihan ini diambil. */
  setFlags?: FlagMap;
  /** Pilihan hanya tampil jika seluruh syarat terpenuhi. */
  conditions?: ChoiceCondition[];
}

export interface GroupMessage {
  sender: string;
  text: string;
}

export interface Scene {
  id: string;
  title: string;
  /** Narasi pembuka adegan (setting cerita). */
  content: string;
  /** Nama aktor NPC yang berbicara dengan siswa (default: Tala). */
  speakerName?: string;
  /** Kalimat tanya/dialog dari aktor NPC sebelum siswa membalas. */
  speakerPrompt?: string;
  /** Pesan beruntun dari beberapa anggota di grup chat sebelum siswa membalas. */
  groupMessages?: GroupMessage[];
  choices: Choice[];
}

export interface EndingFeedback {
  /** Nada umpan balik untuk warna & penekanan kartu. */
  tone: 'positive' | 'reflective' | 'caution';
  /** Penjelasan singkat apa yang terjadi dari keputusanmu. */
  summary: string;
  /** Saran konkret ("nanti kamu harusnya...") untuk situasi nyata. */
  nextStep: string;
}

export interface Ending {
  id: string;
  title: string;
  /** Narasi akhir cerita (60–100 kata untuk kasus utama). */
  content: string;
  /** Satu pertanyaan renungan yang mengakhiri cerita. */
  reflectionQuestion: string;
  /** Umpan balik otomatis & saran langkah ke depan setelah cerita selesai. */
  feedback?: EndingFeedback;
}

export type CaseStatus = 'draft' | 'published' | 'archived';

export interface Case {
  id: string;
  title: string;
  description: string;
  category: string;
  /** Tips singkat pemanasan ala Duolingo sebelum siswa masuk ke obrolan kasus. */
  learningTip?: string;
  coverImage: string | null;
  status: CaseStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  /** Adegan pertama yang ditampilkan saat kasus dimulai. */
  startSceneId: string;
  scenes: Scene[];
  endings: Ending[];
}

// ---------------------------------------------------------------------------
// Pengerjaan siswa
// ---------------------------------------------------------------------------

export type AttemptStatus = 'in_progress' | 'completed';

/**
 * Jawaban refleksi akhir (tiga pertanyaan PRD).
 * Pertanyaan 1 dijawab lewat `opinionChanged`, pertanyaan 2 dan 3 berupa teks.
 */
export interface Reflection {
  opinionChanged: boolean;
  /** "Apa alasan utama yang membuatmu tetap pada pendapat atau mengubahnya?" */
  changeReason: string;
  /** "Hal apa yang akan kamu pertimbangkan jika menghadapi situasi serupa?" */
  nextConsideration: string;
}

export interface Attempt {
  id: string;
  /** `null` untuk permainan mandiri di luar penugasan kelas. */
  assignmentId: string | null;
  caseId: string;
  studentId: string;
  /** 1 = permainan pertama; hanya permainan pertama yang dihitung di sebaran kelas. */
  attemptNumber: number;
  status: AttemptStatus;
  flags: FlagMap;
  /** Adegan yang sedang ditampilkan (atau terakhir sebelum ending). */
  currentSceneId: string;
  endingId: string | null;
  reflection: Reflection | null;
  startedAt: string;
  completedAt: string | null;
}

export interface Answer {
  id: string;
  attemptId: string;
  sceneId: string;
  choiceId: string;
  /** Alasan siswa, minimal 20 karakter setelah dipangkas. */
  reason: string;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Umpan balik dan observasi penalaran guru
// ---------------------------------------------------------------------------

export interface Feedback {
  id: string;
  attemptId: string;
  teacherId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export const REASONING_CRITERIA = [
  'evidence_identification',
  'information_evaluation',
  'alternative_consideration',
  'consequence_awareness',
] as const;

export type ReasoningCriterion = (typeof REASONING_CRITERIA)[number];

export const OBSERVATION_STATUSES = [
  'terlihat',
  'perlu_dikembangkan',
  'belum_terlihat',
  'belum_cukup_bukti',
] as const;

export type ObservationStatus = (typeof OBSERVATION_STATUSES)[number];

/**
 * Catatan observasi guru terhadap proses penalaran siswa.
 * Ini panduan observasi manual, bukan skor otomatis.
 */
export interface ReasoningObservation {
  id: string;
  attemptId: string;
  teacherId: string;
  criterion: ReasoningCriterion;
  status: ObservationStatus;
  note: string;
  createdAt: string;
  updatedAt: string;
}
