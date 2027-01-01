import type { SupabaseClient, User } from '@supabase/supabase-js';
import { CASES, getCaseById } from '@/content/cases';
import { dummyRepository } from '@/data/dummy/dummyRepository';
import { DEMO_TEACHER_EMAIL } from '@/data/dummy/seed';
import {
  RepositoryError,
  type CaseProgressSummary,
  type ClassCaseAnalytics,
  type ClassSummary,
  type Repository,
  type StudentCaseStatus,
  type StudentReflectionItem,
  type StudentSession,
  type SubmitAnswerInput,
  type SubmitAnswerResult,
  type TeacherAccount,
} from '@/data/repository';
import { validateReason } from '@/engine/reason';
import { resolveChoice, type ChoiceErrorCode } from '@/engine/storyEngine';
import type {
  Answer,
  Assignment,
  Attempt,
  Class,
  FlagMap,
  Reflection,
} from '@/types/models';

const STUDENT_SESSION_KEY = 'tala:supabase:student-session:v1';

interface StoredStudentSession extends StudentSession {
  sessionToken: string;
}

interface DbAttemptRow {
  id: string;
  assignment_id: string | null;
  case_id: string;
  student_id: string;
  attempt_number: number;
  status: 'in_progress' | 'completed';
  flags: FlagMap | null;
  current_scene_id: string;
  ending_id: string | null;
  reflection: Reflection | null;
  started_at: string;
  completed_at: string | null;
}

interface DbAnswerRow {
  id: string;
  attempt_id: string;
  scene_id: string;
  choice_id: string;
  reason: string;
  created_at: string;
}

interface DbAssignmentRow {
  id: string;
  class_id: string;
  case_id: string;
  assigned_by: string;
  start_at: string | null;
  due_at: string | null;
  status: 'active' | 'closed';
  created_at: string;
}

interface DbClassRow {
  id: string;
  teacher_id: string;
  name: string;
  join_code: string;
  created_at: string;
}

interface DbStudentRow {
  id: string;
  class_id: string;
  display_name: string;
  joined_at: string;
}

const ENGINE_ERROR_MESSAGES: Record<ChoiceErrorCode, string> = {
  scene_not_found: 'Adegan tidak ditemukan.',
  choice_not_found: 'Pilihan tidak ditemukan pada adegan ini.',
  choice_unavailable: 'Pilihan ini sedang tidak tersedia.',
  target_not_found: 'Tujuan pilihan tidak ditemukan.',
};

function mapAttempt(row: DbAttemptRow): Attempt {
  return {
    id: row.id,
    assignmentId: row.assignment_id,
    caseId: row.case_id,
    studentId: row.student_id,
    attemptNumber: row.attempt_number,
    status: row.status,
    flags: row.flags ?? {},
    currentSceneId: row.current_scene_id,
    endingId: row.ending_id,
    reflection: row.reflection ?? null,
    startedAt: row.started_at,
    completedAt: row.completed_at,
  };
}

function mapAnswer(row: DbAnswerRow): Answer {
  return {
    id: row.id,
    attemptId: row.attempt_id,
    sceneId: row.scene_id,
    choiceId: row.choice_id,
    reason: row.reason,
    createdAt: row.created_at,
  };
}

function mapAssignment(row: DbAssignmentRow): Assignment {
  return {
    id: row.id,
    classId: row.class_id,
    caseId: row.case_id,
    assignedBy: row.assigned_by,
    startAt: row.start_at,
    dueAt: row.due_at,
    status: row.status,
    createdAt: row.created_at,
  };
}

function mapClass(row: DbClassRow): Class {
  return {
    id: row.id,
    teacherId: row.teacher_id,
    name: row.name,
    joinCode: row.join_code,
    createdAt: row.created_at,
  };
}

function readStoredStudentSession(): StoredStudentSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STUDENT_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredStudentSession>;
    if (!parsed.studentId || !parsed.sessionToken || !parsed.classId) return null;
    return parsed as StoredStudentSession;
  } catch {
    return null;
  }
}

function writeStoredStudentSession(session: StoredStudentSession | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!session) {
      window.localStorage.removeItem(STUDENT_SESSION_KEY);
    } else {
      window.localStorage.setItem(STUDENT_SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Abaikan kegagalan storage.
  }
}

function generateJoinCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `TT-${suffix}`;
}

function toTeacherAccount(user: User, displayNameOverride?: string): TeacherAccount {
  const metaName =
    typeof user.user_metadata?.display_name === 'string'
      ? user.user_metadata.display_name
      : undefined;
  return {
    id: user.id,
    email: user.email ?? '',
    displayName: displayNameOverride || metaName || user.email?.split('@')[0] || 'Guru',
  };
}

async function requireTeacherUser(client: SupabaseClient): Promise<TeacherAccount> {
  const { data, error } = await client.auth.getUser();
  if (error || !data.user) {
    throw new RepositoryError('unauthorized', 'Silakan masuk sebagai guru terlebih dahulu.');
  }
  const { data: profile } = await client
    .from('teacher_profiles')
    .select('display_name')
    .eq('id', data.user.id)
    .maybeSingle();
  return toTeacherAccount(data.user, profile?.display_name);
}

/**
 * Adapter Repository berbasis Supabase (PostgreSQL + Auth + RLS + RPC).
 * Untuk siswa yang bermain solo tanpa kode kelas, progres tetap tersimpan lokal
 * lewat `dummyRepository`; begitu siswa masuk kelas via Kode Kelas, seluruh
 * progres, jawaban, dan refleksi tersinkron ke Supabase.
 */
export function createSupabaseRepository(client: SupabaseClient): Repository {
  return {
    async listCases() {
      return CASES.filter((c) => c.status === 'published');
    },

    async getCaseById(caseId) {
      const found = getCaseById(caseId);
      return found && found.status === 'published' ? found : null;
    },

    async saveCustomCase() {
      throw new RepositoryError('invalid_case', 'Fitur buat cerita kustom dinonaktifkan.');
    },

    async listCaseProgress(caseIds?: string[]): Promise<CaseProgressSummary[]> {
      const session = readStoredStudentSession();
      if (!session) {
        return dummyRepository.listCaseProgress(caseIds);
      }

      const published = CASES.filter((c) => c.status === 'published');
      const filtered = caseIds ? published.filter((c) => caseIds.includes(c.id)) : published;

      const { data, error } = await client.rpc('list_student_attempts', {
        p_student_id: session.studentId,
        p_session_token: session.sessionToken,
        p_case_id: null,
      });
      if (error) {
        throw new RepositoryError('storage_error', error.message);
      }

      const attempts = ((data ?? []) as DbAttemptRow[]).map(mapAttempt);
      return filtered.map((storyCase) => {
        const caseAttempts = attempts.filter((a) => a.caseId === storyCase.id);
        const completed = caseAttempts.filter((a) => a.status === 'completed');
        const active = caseAttempts.find((a) => a.status === 'in_progress');
        const discovered = new Set(
          completed.map((a) => a.endingId).filter((id): id is string => Boolean(id)),
        );
        const status: CaseProgressSummary['status'] =
          completed.length > 0 ? 'completed' : active ? 'in_progress' : 'not_started';

        return {
          caseId: storyCase.id,
          status,
          discoveredEndings: discovered.size,
          totalEndings: storyCase.endings.length,
          discoveredEndingIds: Array.from(discovered),
        };
      });
    },

    async getActiveAttempt(caseId) {
      const session = readStoredStudentSession();
      if (!session) {
        return dummyRepository.getActiveAttempt(caseId);
      }

      const { data, error } = await client.rpc('list_student_attempts', {
        p_student_id: session.studentId,
        p_session_token: session.sessionToken,
        p_case_id: caseId,
      });
      if (error) throw new RepositoryError('storage_error', error.message);

      const rows = ((data ?? []) as DbAttemptRow[]).map(mapAttempt);
      return rows.find((a) => a.status === 'in_progress') ?? null;
    },

    async getLatestAttempt(caseId) {
      const session = readStoredStudentSession();
      if (!session) {
        return dummyRepository.getLatestAttempt(caseId);
      }

      const { data, error } = await client.rpc('list_student_attempts', {
        p_student_id: session.studentId,
        p_session_token: session.sessionToken,
        p_case_id: caseId,
      });
      if (error) throw new RepositoryError('storage_error', error.message);

      const rows = ((data ?? []) as DbAttemptRow[]).map(mapAttempt);
      return rows[0] ?? null;
    },

    async startAttempt(caseId, assignmentId = null) {
      const session = readStoredStudentSession();
      if (!session) {
        return dummyRepository.startAttempt(caseId, assignmentId);
      }

      const storyCase = getCaseById(caseId);
      if (!storyCase) {
        throw new RepositoryError('not_found', 'Kasus tidak ditemukan.');
      }

      const { data, error } = await client.rpc('start_student_attempt', {
        p_student_id: session.studentId,
        p_session_token: session.sessionToken,
        p_case_id: caseId,
        p_start_scene_id: storyCase.startSceneId,
        p_assignment_id: assignmentId,
      });
      if (error || !data) {
        throw new RepositoryError('storage_error', error?.message ?? 'Gagal memulai cerita.');
      }
      return mapAttempt(data as DbAttemptRow);
    },

    async listAnswers(attemptId) {
      const session = readStoredStudentSession();
      if (!session) {
        return dummyRepository.listAnswers(attemptId);
      }

      const { data, error } = await client.rpc('list_student_answers', {
        p_student_id: session.studentId,
        p_session_token: session.sessionToken,
        p_attempt_id: attemptId,
      });
      if (error) throw new RepositoryError('storage_error', error.message);
      return ((data ?? []) as DbAnswerRow[]).map(mapAnswer);
    },

    async submitAnswer(input: SubmitAnswerInput): Promise<SubmitAnswerResult> {
      const session = readStoredStudentSession();
      if (!session) {
        return dummyRepository.submitAnswer(input);
      }

      const reasonValidation = validateReason(input.reason);
      if (!reasonValidation.valid) {
        throw new RepositoryError('invalid_reason', reasonValidation.message);
      }

      const { data: attemptsData, error: attemptErr } = await client.rpc('list_student_attempts', {
        p_student_id: session.studentId,
        p_session_token: session.sessionToken,
        p_case_id: null,
      });
      if (attemptErr) throw new RepositoryError('storage_error', attemptErr.message);

      const attempt = ((attemptsData ?? []) as DbAttemptRow[])
        .map(mapAttempt)
        .find((a) => a.id === input.attemptId);

      if (!attempt) {
        throw new RepositoryError('not_found', 'Permainan tidak ditemukan.');
      }
      if (attempt.status === 'completed') {
        throw new RepositoryError('attempt_completed', 'Permainan ini sudah selesai.');
      }
      if (attempt.currentSceneId !== input.sceneId) {
        throw new RepositoryError('scene_mismatch', 'Adegan tidak sesuai dengan posisi cerita.');
      }

      const storyCase = getCaseById(attempt.caseId);
      if (!storyCase) {
        throw new RepositoryError('not_found', 'Data kasus tidak ditemukan.');
      }

      const resolved = resolveChoice(storyCase, {
        sceneId: input.sceneId,
        choiceId: input.choiceId,
        flags: attempt.flags,
      });
      if (!resolved.ok) {
        throw new RepositoryError(resolved.error, ENGINE_ERROR_MESSAGES[resolved.error]);
      }

      const { data, error } = await client.rpc('submit_student_answer', {
        p_student_id: session.studentId,
        p_session_token: session.sessionToken,
        p_attempt_id: input.attemptId,
        p_scene_id: input.sceneId,
        p_choice_id: input.choiceId,
        p_reason: input.reason.trim(),
        p_next_scene_id: resolved.nextSceneId,
        p_next_kind: resolved.nextKind,
        p_next_flags: resolved.flags,
      });

      if (error || !data || !Array.isArray(data) || data.length === 0) {
        throw new RepositoryError('storage_error', error?.message ?? 'Gagal menyimpan jawaban.');
      }

      const row = data[0] as { attempt_row: DbAttemptRow; answer_row: DbAnswerRow };
      return {
        attempt: mapAttempt(row.attempt_row),
        answer: mapAnswer(row.answer_row),
        choice: resolved.choice,
        nextSceneId: resolved.nextSceneId,
        nextKind: resolved.nextKind,
      };
    },

    async saveReflection(attemptId, reflection) {
      const session = readStoredStudentSession();
      if (!session) {
        return dummyRepository.saveReflection(attemptId, reflection);
      }

      const cleanChangeReason = reflection.changeReason.trim();
      const cleanNextConsideration = reflection.nextConsideration.trim();
      if (cleanChangeReason.length < 10 || cleanNextConsideration.length < 10) {
        throw new RepositoryError(
          'invalid_reflection',
          'Setiap jawaban refleksi minimal 10 karakter.',
        );
      }

      const { data, error } = await client.rpc('save_student_reflection', {
        p_student_id: session.studentId,
        p_session_token: session.sessionToken,
        p_attempt_id: attemptId,
        p_reflection: {
          opinionChanged: Boolean(reflection.opinionChanged),
          changeReason: cleanChangeReason,
          nextConsideration: cleanNextConsideration,
        },
      });
      if (error || !data) {
        throw new RepositoryError('storage_error', error?.message ?? 'Gagal menyimpan refleksi.');
      }
      return mapAttempt(data as DbAttemptRow);
    },

    // -----------------------------------------------------------------------
    // Autentikasi Guru (Supabase Auth)
    // -----------------------------------------------------------------------
    async getTeacherSession() {
      const { data } = await client.auth.getSession();
      if (!data.session?.user) return null;
      const { data: profile } = await client
        .from('teacher_profiles')
        .select('display_name')
        .eq('id', data.session.user.id)
        .maybeSingle();
      return toTeacherAccount(data.session.user, profile?.display_name);
    },

    async loginTeacher(email, password) {
      const { data, error } = await client.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });
      if (error || !data.user) {
        throw new RepositoryError('invalid_credentials', 'Email atau kata sandi guru salah.');
      }
      const { data: profile } = await client
        .from('teacher_profiles')
        .select('display_name')
        .eq('id', data.user.id)
        .maybeSingle();
      return toTeacherAccount(data.user, profile?.display_name);
    },

    async loginDemoTeacher() {
      const { data, error } = await client.auth.signInWithPassword({
        email: DEMO_TEACHER_EMAIL,
        password: 'thinktrail2027',
      });
      if (error || !data.user) {
        throw new RepositoryError(
          'invalid_credentials',
          'Akun demo belum tersedia di Supabase. Silakan daftar akun guru baru di tab Daftar.',
        );
      }
      return toTeacherAccount(data.user);
    },

    async registerTeacher(displayName, email, password) {
      const cleanName = displayName.trim();
      const cleanEmail = email.trim().toLowerCase();
      if (cleanName.length < 2) {
        throw new RepositoryError('invalid_credentials', 'Nama guru minimal 2 karakter.');
      }
      if (password.length < 6) {
        throw new RepositoryError('invalid_credentials', 'Kata sandi minimal 6 karakter.');
      }

      const { data, error } = await client.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: { display_name: cleanName },
        },
      });
      if (error || !data.user) {
        throw new RepositoryError('invalid_credentials', error?.message ?? 'Gagal mendaftar guru.');
      }
      if (!data.session) {
        throw new RepositoryError(
          'invalid_credentials',
          'Akun dibuat! Periksa email konfirmasi atau matikan "Confirm email" di Supabase Auth.',
        );
      }
      return toTeacherAccount(data.user, cleanName);
    },

    async logoutTeacher() {
      await client.auth.signOut();
    },

    // -----------------------------------------------------------------------
    // Sesi Kelas Siswa (Tanpa Login)
    // -----------------------------------------------------------------------
    async getStudentSession() {
      return readStoredStudentSession();
    },

    async joinClassByCode(joinCode, displayName) {
      const { data, error } = await client.rpc('join_class_by_code', {
        p_join_code: joinCode,
        p_display_name: displayName,
      });
      if (error || !data || !Array.isArray(data) || data.length === 0) {
        throw new RepositoryError(
          'not_found',
          error?.message ?? 'Kode kelas tidak ditemukan. Periksa kembali kode dari gurumu.',
        );
      }

      const row = data[0] as {
        student_id: string;
        display_name: string;
        class_id: string;
        class_name: string;
        join_code: string;
        session_token: string;
      };
      const session: StoredStudentSession = {
        studentId: row.student_id,
        displayName: row.display_name,
        classId: row.class_id,
        className: row.class_name,
        joinCode: row.join_code,
        sessionToken: row.session_token,
      };
      writeStoredStudentSession(session);
      return {
        studentId: session.studentId,
        displayName: session.displayName,
        classId: session.classId,
        className: session.className,
        joinCode: session.joinCode,
      };
    },

    async leaveClassSession() {
      writeStoredStudentSession(null);
    },

    async listClassCases() {
      const session = readStoredStudentSession();
      if (!session) return [];

      const { data, error } = await client.rpc('list_student_class_cases', {
        p_student_id: session.studentId,
        p_session_token: session.sessionToken,
      });
      if (error) throw new RepositoryError('storage_error', error.message);

      const assignments = ((data ?? []) as DbAssignmentRow[]).map(mapAssignment);
      return assignments.flatMap((assignment) => {
        const storyCase = getCaseById(assignment.caseId);
        return storyCase && storyCase.status === 'published'
          ? [{ storyCase, assignment }]
          : [];
      });
    },

    // -----------------------------------------------------------------------
    // Dashboard Guru
    // -----------------------------------------------------------------------
    async listTeacherClasses(): Promise<ClassSummary[]> {
      const teacher = await requireTeacherUser(client);
      const { data: classRows, error: classErr } = await client
        .from('classes')
        .select('*')
        .eq('teacher_id', teacher.id)
        .order('created_at', { ascending: false });
      if (classErr) throw new RepositoryError('storage_error', classErr.message);

      const classes = ((classRows ?? []) as DbClassRow[]).map(mapClass);
      if (classes.length === 0) return [];

      const classIds = classes.map((c) => c.id);
      const [{ data: assignRows }, { data: studentRows }] = await Promise.all([
        client
          .from('assignments')
          .select('*')
          .in('class_id', classIds)
          .eq('status', 'active'),
        client.from('students').select('id, class_id').in('class_id', classIds),
      ]);

      const assignments = ((assignRows ?? []) as DbAssignmentRow[]).map(mapAssignment);
      const students = (studentRows ?? []) as Array<{ id: string; class_id: string }>;
      const allStudentIds = students.map((s) => s.id);

      let completedStudentIds = new Set<string>();
      if (allStudentIds.length > 0) {
        const { data: compRows } = await client
          .from('attempts')
          .select('student_id')
          .in('student_id', allStudentIds)
          .eq('status', 'completed');
        completedStudentIds = new Set(
          ((compRows ?? []) as Array<{ student_id: string }>).map((row) => row.student_id),
        );
      }

      return classes.map((classroom) => {
        const classAssignments = assignments.filter((a) => a.classId === classroom.id);
        const classStudents = students.filter((s) => s.class_id === classroom.id);
        const completedCount = classStudents.filter((s) => completedStudentIds.has(s.id)).length;
        return {
          classroom,
          assignments: classAssignments,
          memberCount: classStudents.length,
          completedCount,
        };
      });
    },

    async createClass(name, caseIds) {
      const teacher = await requireTeacherUser(client);
      const cleanName = name.trim();
      if (cleanName.length < 3) {
        throw new RepositoryError('invalid_class', 'Nama kelas minimal 3 karakter.');
      }
      if (caseIds.length === 0) {
        throw new RepositoryError('invalid_class', 'Pilih minimal satu cerita untuk kelas ini.');
      }

      const { data: classRow, error: classErr } = await client
        .from('classes')
        .insert({
          teacher_id: teacher.id,
          name: cleanName,
          join_code: generateJoinCode(),
        })
        .select('*')
        .single();

      if (classErr || !classRow) {
        throw new RepositoryError('storage_error', classErr?.message ?? 'Gagal membuat kelas.');
      }

      const classroom = mapClass(classRow as DbClassRow);
      const { data: assignRows, error: assignErr } = await client
        .from('assignments')
        .insert(
          caseIds.map((caseId) => ({
            class_id: classroom.id,
            case_id: caseId,
            assigned_by: teacher.id,
            status: 'active',
          })),
        )
        .select('*');

      if (assignErr) {
        throw new RepositoryError('storage_error', assignErr.message);
      }

      return {
        classroom,
        assignments: ((assignRows ?? []) as DbAssignmentRow[]).map(mapAssignment),
        memberCount: 0,
        completedCount: 0,
      };
    },

    async updateClassAssignments(classId, caseIds) {
      const teacher = await requireTeacherUser(client);
      if (caseIds.length === 0) {
        throw new RepositoryError('invalid_class', 'Pilih minimal satu cerita aktif.');
      }

      const { error: closeErr } = await client
        .from('assignments')
        .update({ status: 'closed' })
        .eq('class_id', classId);
      if (closeErr) throw new RepositoryError('storage_error', closeErr.message);

      const { data: upserted, error: upsertErr } = await client
        .from('assignments')
        .upsert(
          caseIds.map((caseId) => ({
            class_id: classId,
            case_id: caseId,
            assigned_by: teacher.id,
            status: 'active',
          })),
          { onConflict: 'class_id,case_id' },
        )
        .select('*');

      if (upsertErr) throw new RepositoryError('storage_error', upsertErr.message);
      return ((upserted ?? []) as DbAssignmentRow[]).map(mapAssignment);
    },

    async getClassAnalytics(classId, caseId): Promise<ClassCaseAnalytics> {
      const teacher = await requireTeacherUser(client);
      const { data: classRow, error: classErr } = await client
        .from('classes')
        .select('*')
        .eq('id', classId)
        .eq('teacher_id', teacher.id)
        .maybeSingle();

      if (classErr || !classRow) {
        throw new RepositoryError('not_found', 'Kelas tidak ditemukan.');
      }

      const storyCase = getCaseById(caseId);
      if (!storyCase) {
        throw new RepositoryError('not_found', 'Kasus tidak ditemukan.');
      }

      const { data: studentRows, error: studErr } = await client
        .from('students')
        .select('*')
        .eq('class_id', classId)
        .order('joined_at', { ascending: true });
      if (studErr) throw new RepositoryError('storage_error', studErr.message);

      const students = (studentRows ?? []) as DbStudentRow[];
      const studentIds = students.map((s) => s.id);
      const nameById = new Map(students.map((s) => [s.id, s.display_name]));

      let attempts: Attempt[] = [];
      let answers: Answer[] = [];

      if (studentIds.length > 0) {
        const { data: attRows, error: attErr } = await client
          .from('attempts')
          .select('*')
          .in('student_id', studentIds)
          .eq('case_id', caseId)
          .order('attempt_number', { ascending: true });
        if (attErr) throw new RepositoryError('storage_error', attErr.message);

        attempts = ((attRows ?? []) as DbAttemptRow[]).map(mapAttempt);

        const firstCompletedByStudent = new Map<string, Attempt>();
        for (const att of attempts) {
          if (att.status === 'completed' && !firstCompletedByStudent.has(att.studentId)) {
            firstCompletedByStudent.set(att.studentId, att);
          }
        }
        const firstIds = [...firstCompletedByStudent.values()].map((a) => a.id);

        if (firstIds.length > 0) {
          const { data: ansRows, error: ansErr } = await client
            .from('answers')
            .select('*')
            .in('attempt_id', firstIds);
          if (ansErr) throw new RepositoryError('storage_error', ansErr.message);
          answers = ((ansRows ?? []) as DbAnswerRow[]).map(mapAnswer);
        }
      }

      const firstCompletedByStudent = new Map<string, Attempt>();
      for (const att of attempts) {
        if (att.status === 'completed' && !firstCompletedByStudent.has(att.studentId)) {
          firstCompletedByStudent.set(att.studentId, att);
        }
      }
      const completedAttempts = [...firstCompletedByStudent.values()];
      const completedCount = completedAttempts.length;

      const endingCounts = new Map<string, number>();
      for (const att of completedAttempts) {
        if (att.endingId) {
          endingCounts.set(att.endingId, (endingCounts.get(att.endingId) ?? 0) + 1);
        }
      }

      const endingDistribution = storyCase.endings.map((ending) => {
        const count = endingCounts.get(ending.id) ?? 0;
        return {
          endingId: ending.id,
          endingTitle: ending.title,
          count,
          percentage: completedCount > 0 ? Math.round((count / completedCount) * 100) : 0,
        };
      });

      const sceneChoiceStats = storyCase.scenes.map((scene) => {
        const sceneAnswers = answers.filter((ans) => ans.sceneId === scene.id);
        const totalAnswers = sceneAnswers.length;
        return {
          sceneId: scene.id,
          sceneTitle: scene.title,
          totalAnswers,
          choices: scene.choices.map((choice) => {
            const count = sceneAnswers.filter((ans) => ans.choiceId === choice.id).length;
            return {
              choiceId: choice.id,
              choiceText: choice.text,
              count,
              percentage: totalAnswers > 0 ? Math.round((count / totalAnswers) * 100) : 0,
            };
          }),
        };
      });

      const studentReflections: StudentReflectionItem[] = completedAttempts.map((att) => {
        const ending = storyCase.endings.find((e) => e.id === att.endingId);
        return {
          attemptId: att.id,
          studentName: nameById.get(att.studentId) ?? 'Siswa',
          endingId: att.endingId,
          endingTitle: ending?.title ?? 'Selesai',
          reflection: att.reflection,
          completedAt: att.completedAt,
        };
      });

      const studentStatuses: StudentCaseStatus[] = students.map((student) => {
        const studAttempts = attempts.filter((a) => a.studentId === student.id);
        const completedList = studAttempts.filter((a) => a.status === 'completed');
        const activeAttempt = studAttempts.find((a) => a.status === 'in_progress');
        const discovered = new Set(
          completedList.map((a) => a.endingId).filter((id): id is string => Boolean(id)),
        );
        const firstCompleted = firstCompletedByStudent.get(student.id);
        const latestEnding = firstCompleted?.endingId
          ? storyCase.endings.find((e) => e.id === firstCompleted.endingId)
          : undefined;

        const status: StudentCaseStatus['status'] =
          completedList.length > 0
            ? 'completed'
            : activeAttempt
              ? 'in_progress'
              : 'not_started';

        return {
          studentId: student.id,
          studentName: student.display_name,
          status,
          discoveredEndings: discovered.size,
          totalEndings: storyCase.endings.length,
          latestEndingTitle: latestEnding?.title ?? null,
          hasReflection: Boolean(firstCompleted?.reflection),
        };
      });

      return {
        classroom: mapClass(classRow as DbClassRow),
        storyCase,
        totalStudents: students.length,
        completedStudents: completedCount,
        endingDistribution,
        sceneChoiceStats,
        studentReflections,
        studentStatuses,
      };
    },
  };
}
