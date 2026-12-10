import {
  ChatMessage,
  CourseItem,
  CrudCourse,
  CrudModule,
  CrudUser,
  CrudVideo,
  EpisodeItem,
  QuizResultRecord,
  UserProfile,
} from '../types';
import {
  IMAGES,
  INITIAL_CHAT_MESSAGES,
  INITIAL_COURSES,
  INITIAL_CRUD_COURSES,
  INITIAL_CRUD_MODULES,
  INITIAL_CRUD_USERS,
  INITIAL_CRUD_VIDEOS,
  INITIAL_EPISODES,
  INITIAL_PROFILES,
} from '../data/mockData';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

export interface HydratedWorkspace {
  profiles: UserProfile[];
  courses: CourseItem[];
  episodes: EpisodeItem[];
  chatMessages: ChatMessage[];
  quizResults: QuizResultRecord[];
  crudCourses: CrudCourse[];
  crudModules: CrudModule[];
  crudVideos: CrudVideo[];
  crudUsers: CrudUser[];
  connected: boolean;
  notice?: string;
}

interface DbProfileRow {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  cohort: string;
  avatar_url: string | null;
  progress_label: string;
  status: 'Activo' | 'Pendiente';
}

interface DbCourseRow {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: CourseItem['category'];
  image_url: string;
  progress: number;
  status: 'in-progress' | 'completed';
  lesson_label: string;
  remaining_label: string;
  next_label: string;
  modules_count: number;
  affinity: number | null;
  final_grade: number | null;
  target_route: CourseItem['targetRoute'];
  featured_in_continue: boolean;
  featured_in_recommended: boolean;
  modules_summary: string;
  views_summary: string;
  admin_status: 'Publicado' | 'En revisión';
}

interface DbLessonRow {
  id: string;
  course_id: string;
  number: number;
  title: string;
  duration: string;
  duration_seconds: number;
  description: string;
}

interface DbLessonProgressRow {
  id: string;
  profile_id: string;
  lesson_id: string;
  saved_seconds: number;
  completed: boolean;
}

interface DbQuizResultRow {
  id: string;
  profile_id: string;
  lesson_id: string;
  score_pct: number;
  correct_count: number;
  total_questions: number;
  answers: Record<string, string>;
  achievement_level: string;
  completed_at: string;
}

interface DbChatMessageRow {
  id: string;
  lesson_id: string;
  sender: string;
  is_tutor: boolean;
  time_label: string;
  text: string;
}

interface DbAdminModuleRow {
  id: string;
  title: string;
  course_name: string;
  lessons_count: string;
  completion_rate: string;
  status: 'Publicado' | 'En revisión';
}

interface DbAdminVideoRow {
  id: string;
  title: string;
  module_name: string;
  duration: string;
  retention: string;
  status: 'Publicado' | 'En revisión';
}

function mapProfileRow(row: DbProfileRow): UserProfile {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    cohort: row.cohort,
    avatarUrl: row.avatar_url || undefined,
  };
}

function mapCrudUserRow(row: DbProfileRow): CrudUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role === 'admin' ? 'Administrador' : 'Estudiante',
    progress: row.progress_label,
    status: row.status,
  };
}

function mapCourseRow(row: DbCourseRow): CourseItem {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    description: row.description,
    category: row.category,
    imageUrl: row.image_url,
    progress: row.progress,
    status: row.status,
    lessonLabel: row.lesson_label,
    remainingLabel: row.remaining_label,
    nextLabel: row.next_label,
    modulesCount: row.modules_count,
    affinity: row.affinity ?? undefined,
    finalGrade: row.final_grade ?? undefined,
    targetRoute: row.target_route,
    featuredInContinue: row.featured_in_continue,
    featuredInRecommended: row.featured_in_recommended,
  };
}

function mapCrudCourseRow(row: DbCourseRow): CrudCourse {
  return {
    id: row.id,
    title: row.title,
    modulesSummary: row.modules_summary || `${row.modules_count} módulos`,
    viewsSummary: row.views_summary || `${row.progress}% avance`,
    status: row.admin_status,
  };
}

function mergeEpisodesWithProgress(
  lessons: DbLessonRow[],
  progressRows: DbLessonProgressRow[]
): EpisodeItem[] {
  const byLessonId = new Map<string, DbLessonProgressRow>();
  progressRows.forEach((p) => byLessonId.set(p.lesson_id, p));

  return lessons
    .slice()
    .sort((a, b) => a.number - b.number)
    .map((l) => {
      const prog = byLessonId.get(l.id);
      const fallback = INITIAL_EPISODES.find((ep) => ep.id === l.id);
      return {
        id: l.id,
        number: l.number,
        title: l.title,
        duration: l.duration,
        durationSeconds: l.duration_seconds,
        description: l.description,
        savedSeconds: prog ? prog.saved_seconds : fallback?.savedSeconds ?? 0,
        completed: prog ? prog.completed : fallback?.completed ?? false,
      };
    });
}

async function seedSupabaseIfEmpty(): Promise<void> {
  if (!supabase) return;

  const { count, error } = await supabase
    .from('courses')
    .select('id', { count: 'exact', head: true });

  if (error) {
    throw error;
  }

  if ((count ?? 0) > 0) {
    return;
  }

  // Seed profiles
  const profileSeed: DbProfileRow[] = [
    ...INITIAL_PROFILES.map((p) => ({
      id: p.id,
      name: p.name,
      email: p.email,
      role: p.role,
      cohort: p.cohort,
      avatar_url: p.avatarUrl || null,
      progress_label:
        p.id === 'profile-camila'
          ? '78% (14/18 cr.)'
          : p.id === 'profile-mateo'
            ? '72% (13/18 cr.)'
            : 'Docente Titular',
      status: 'Activo' as const,
    })),
    {
      id: 'u-3',
      name: 'Valeria Gómez',
      email: 'valeria.gomez@maestria-ia.edu',
      role: 'student',
      cohort: 'Maestría en IA • Cohorte 2026',
      avatar_url: null,
      progress_label: '84% (15/18 cr.)',
      status: 'Activo',
    },
  ];
  await supabase.from('profiles').upsert(profileSeed, { onConflict: 'id' });

  // Seed courses
  const courseSeed: DbCourseRow[] = INITIAL_COURSES.map((c) => {
    const adminMatch = INITIAL_CRUD_COURSES.find(
      (ac) =>
        (c.id === 'curso-pln' && ac.id === 'c-1') ||
        (c.id === 'curso-docker' && ac.id === 'c-2') ||
        (c.id === 'curso-neurociencia' && ac.id === 'c-3') ||
        (c.id === 'microcurso-pc' && ac.id === 'c-4')
    );
    return {
      id: c.id,
      title: c.title,
      subtitle: c.subtitle,
      description: c.description,
      category: c.category,
      image_url: c.imageUrl,
      progress: c.progress,
      status: c.status,
      lesson_label: c.lessonLabel,
      remaining_label: c.remainingLabel,
      next_label: c.nextLabel,
      modules_count: c.modulesCount ?? 4,
      affinity: c.affinity ?? null,
      final_grade: c.finalGrade ?? null,
      target_route: c.targetRoute,
      featured_in_continue: Boolean(c.featuredInContinue),
      featured_in_recommended: Boolean(c.featuredInRecommended),
      modules_summary: adminMatch?.modulesSummary ?? `${c.modulesCount ?? 4} módulos`,
      views_summary: adminMatch?.viewsSummary ?? `${c.progress}% • 120 h`,
      admin_status: adminMatch?.status ?? 'Publicado',
    };
  });
  await supabase.from('courses').upsert(courseSeed, { onConflict: 'id' });

  // Seed lessons
  const lessonSeed: DbLessonRow[] = INITIAL_EPISODES.map((ep) => ({
    id: ep.id,
    course_id: 'curso-docker',
    number: ep.number,
    title: ep.title,
    duration: ep.duration,
    duration_seconds: ep.durationSeconds,
    description: ep.description,
  }));
  await supabase.from('lessons').upsert(lessonSeed, { onConflict: 'id' });

  // Seed initial lesson progress for Camila
  const progressSeed: DbLessonProgressRow[] = INITIAL_EPISODES.map((ep) => ({
    id: `profile-camila_${ep.id}`,
    profile_id: 'profile-camila',
    lesson_id: ep.id,
    saved_seconds: ep.savedSeconds,
    completed: ep.completed,
  }));
  await supabase.from('lesson_progress').upsert(progressSeed, { onConflict: 'profile_id,lesson_id' });

  // Seed initial chat messages
  const chatSeed: DbChatMessageRow[] = INITIAL_CHAT_MESSAGES.map((m) => ({
    id: m.id,
    lesson_id: 'ep-4',
    sender: m.sender,
    is_tutor: Boolean(m.isTutor),
    time_label: m.time,
    text: m.text,
  }));
  await supabase.from('lesson_chat_messages').upsert(chatSeed, { onConflict: 'id' });

  // Seed admin modules & videos
  const moduleSeed: DbAdminModuleRow[] = INITIAL_CRUD_MODULES.map((m) => ({
    id: m.id,
    title: m.title,
    course_name: m.courseName,
    lessons_count: m.lessonsCount,
    completion_rate: m.completionRate,
    status: m.status,
  }));
  await supabase.from('admin_modules').upsert(moduleSeed, { onConflict: 'id' });

  const videoSeed: DbAdminVideoRow[] = INITIAL_CRUD_VIDEOS.map((v) => ({
    id: v.id,
    title: v.title,
    module_name: v.moduleName,
    duration: v.duration,
    retention: v.retention,
    status: v.status,
  }));
  await supabase.from('admin_videos').upsert(videoSeed, { onConflict: 'id' });
}

export async function fetchWorkspaceFromSupabase(
  activeProfileId = 'profile-camila'
): Promise<HydratedWorkspace> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      profiles: INITIAL_PROFILES,
      courses: INITIAL_COURSES,
      episodes: INITIAL_EPISODES,
      chatMessages: INITIAL_CHAT_MESSAGES,
      quizResults: [],
      crudCourses: INITIAL_CRUD_COURSES,
      crudModules: INITIAL_CRUD_MODULES,
      crudVideos: INITIAL_CRUD_VIDEOS,
      crudUsers: INITIAL_CRUD_USERS,
      connected: false,
      notice:
        'Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY para persistir los cambios en Supabase.',
    };
  }

  try {
    await seedSupabaseIfEmpty();

    const [
      profilesRes,
      coursesRes,
      lessonsRes,
      progressRes,
      quizRes,
      chatRes,
      modulesRes,
      videosRes,
    ] = await Promise.all([
      supabase.from('profiles').select('*').order('created_at', { ascending: true }),
      supabase.from('courses').select('*').order('created_at', { ascending: true }),
      supabase.from('lessons').select('*').order('number', { ascending: true }),
      supabase.from('lesson_progress').select('*').eq('profile_id', activeProfileId),
      supabase.from('quiz_results').select('*').eq('profile_id', activeProfileId),
      supabase
        .from('lesson_chat_messages')
        .select('*')
        .order('created_at', { ascending: true }),
      supabase.from('admin_modules').select('*').order('created_at', { ascending: true }),
      supabase.from('admin_videos').select('*').order('created_at', { ascending: true }),
    ]);

    if (coursesRes.error) throw coursesRes.error;

    const dbProfiles = (profilesRes.data || []) as DbProfileRow[];
    const dbCourses = (coursesRes.data || []) as DbCourseRow[];
    const dbLessons = (lessonsRes.data || []) as DbLessonRow[];
    const dbProgress = (progressRes.data || []) as DbLessonProgressRow[];
    const dbQuizzes = (quizRes.data || []) as DbQuizResultRow[];
    const dbChat = (chatRes.data || []) as DbChatMessageRow[];
    const dbModules = (modulesRes.data || []) as DbAdminModuleRow[];
    const dbVideos = (videosRes.data || []) as DbAdminVideoRow[];

    const profiles =
      dbProfiles.length > 0 ? dbProfiles.map(mapProfileRow) : INITIAL_PROFILES;

    const courses = dbCourses.length > 0 ? dbCourses.map(mapCourseRow) : INITIAL_COURSES;
    const episodes =
      dbLessons.length > 0
        ? mergeEpisodesWithProgress(dbLessons, dbProgress)
        : INITIAL_EPISODES;

    const chatMessages: ChatMessage[] =
      dbChat.length > 0
        ? dbChat.map((c) => ({
            id: c.id,
            sender: c.sender,
            isTutor: c.is_tutor,
            time: c.time_label,
            text: c.text,
          }))
        : INITIAL_CHAT_MESSAGES;

    const quizResults: QuizResultRecord[] = dbQuizzes.map((q) => ({
      id: q.id,
      profileId: q.profile_id,
      lessonId: q.lesson_id,
      scorePct: q.score_pct,
      correctCount: q.correct_count,
      totalQuestions: q.total_questions,
      answers: q.answers || {},
      achievementLevel: q.achievement_level,
      completedAt: q.completed_at,
    }));

    const crudCourses =
      dbCourses.length > 0 ? dbCourses.map(mapCrudCourseRow) : INITIAL_CRUD_COURSES;
    const crudModules: CrudModule[] =
      dbModules.length > 0
        ? dbModules.map((m) => ({
            id: m.id,
            title: m.title,
            courseName: m.course_name,
            lessonsCount: m.lessons_count,
            completionRate: m.completion_rate,
            status: m.status,
          }))
        : INITIAL_CRUD_MODULES;
    const crudVideos: CrudVideo[] =
      dbVideos.length > 0
        ? dbVideos.map((v) => ({
            id: v.id,
            title: v.title,
            moduleName: v.module_name,
            duration: v.duration,
            retention: v.retention,
            status: v.status,
          }))
        : INITIAL_CRUD_VIDEOS;
    const crudUsers =
      dbProfiles.length > 0 ? dbProfiles.map(mapCrudUserRow) : INITIAL_CRUD_USERS;

    return {
      profiles,
      courses,
      episodes,
      chatMessages,
      quizResults,
      crudCourses,
      crudModules,
      crudVideos,
      crudUsers,
      connected: true,
    };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Error al conectar con Supabase';
    return {
      profiles: INITIAL_PROFILES,
      courses: INITIAL_COURSES,
      episodes: INITIAL_EPISODES,
      chatMessages: INITIAL_CHAT_MESSAGES,
      quizResults: [],
      crudCourses: INITIAL_CRUD_COURSES,
      crudModules: INITIAL_CRUD_MODULES,
      crudVideos: INITIAL_CRUD_VIDEOS,
      crudUsers: INITIAL_CRUD_USERS,
      connected: false,
      notice: `Supabase no pudo consultar las tablas (${message}). Ejecuta supabase/schema.sql en tu proyecto.`,
    };
  }
}

export async function fetchProfileProgressAndQuizzes(profileId: string): Promise<{
  episodes: EpisodeItem[];
  quizResults: QuizResultRecord[];
}> {
  if (!isSupabaseConfigured || !supabase) {
    return { episodes: INITIAL_EPISODES, quizResults: [] };
  }

  const [lessonsRes, progressRes, quizRes] = await Promise.all([
    supabase.from('lessons').select('*').order('number', { ascending: true }),
    supabase.from('lesson_progress').select('*').eq('profile_id', profileId),
    supabase.from('quiz_results').select('*').eq('profile_id', profileId),
  ]);

  const dbLessons = (lessonsRes.data || []) as DbLessonRow[];
  const dbProgress = (progressRes.data || []) as DbLessonProgressRow[];
  const dbQuizzes = (quizRes.data || []) as DbQuizResultRow[];

  return {
    episodes:
      dbLessons.length > 0
        ? mergeEpisodesWithProgress(dbLessons, dbProgress)
        : INITIAL_EPISODES,
    quizResults: dbQuizzes.map((q) => ({
      id: q.id,
      profileId: q.profile_id,
      lessonId: q.lesson_id,
      scorePct: q.score_pct,
      correctCount: q.correct_count,
      totalQuestions: q.total_questions,
      answers: q.answers || {},
      achievementLevel: q.achievement_level,
      completedAt: q.completed_at,
    })),
  };
}

export async function persistProfile(profile: UserProfile): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('profiles').upsert(
    {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      role: profile.role,
      cohort: profile.cohort,
      avatar_url: profile.avatarUrl || null,
      progress_label: profile.role === 'admin' ? 'Docente Titular' : '0% (0/18 cr.)',
      status: 'Activo',
    },
    { onConflict: 'id' }
  );
}

export async function persistLessonProgress(
  profileId: string,
  lessonId: string,
  savedSeconds: number,
  completed: boolean
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('lesson_progress').upsert(
    {
      id: `${profileId}_${lessonId}`,
      profile_id: profileId,
      lesson_id: lessonId,
      saved_seconds: savedSeconds,
      completed,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'profile_id,lesson_id' }
  );
}

export async function persistQuizResult(record: QuizResultRecord): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('quiz_results').upsert(
    {
      id: record.id,
      profile_id: record.profileId,
      lesson_id: record.lessonId,
      score_pct: record.scorePct,
      correct_count: record.correctCount,
      total_questions: record.totalQuestions,
      answers: record.answers,
      achievement_level: record.achievementLevel,
      completed_at: record.completedAt,
    },
    { onConflict: 'profile_id,lesson_id' }
  );
}

export async function persistChatMessage(
  lessonId: string,
  message: ChatMessage
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('lesson_chat_messages').insert({
    id: message.id,
    lesson_id: lessonId,
    sender: message.sender,
    is_tutor: Boolean(message.isTutor),
    time_label: message.time,
    text: message.text,
  });
}

export async function persistCrudCourse(
  item: CrudCourse,
  existingCourse?: CourseItem
): Promise<CourseItem> {
  const mappedCourse: CourseItem = existingCourse
    ? { ...existingCourse, title: item.title }
    : {
        id: item.id,
        title: item.title,
        subtitle: item.modulesSummary,
        description: item.modulesSummary,
        category: 'PLN & LLMs',
        imageUrl: IMAGES.courseLlm,
        progress: 0,
        status: 'in-progress',
        lessonLabel: item.modulesSummary,
        remainingLabel: item.modulesSummary,
        nextLabel: 'Lección 1',
        modulesCount: 4,
        targetRoute: 'player',
        featuredInRecommended: true,
      };

  if (isSupabaseConfigured && supabase) {
    await supabase.from('courses').upsert(
      {
        id: mappedCourse.id,
        title: mappedCourse.title,
        subtitle: mappedCourse.subtitle,
        description: mappedCourse.description,
        category: mappedCourse.category,
        image_url: mappedCourse.imageUrl,
        progress: mappedCourse.progress,
        status: mappedCourse.status,
        lesson_label: mappedCourse.lessonLabel,
        remaining_label: mappedCourse.remainingLabel,
        next_label: mappedCourse.nextLabel,
        modules_count: mappedCourse.modulesCount ?? 4,
        affinity: mappedCourse.affinity ?? null,
        final_grade: mappedCourse.finalGrade ?? null,
        target_route: mappedCourse.targetRoute,
        featured_in_continue: Boolean(mappedCourse.featuredInContinue),
        featured_in_recommended: Boolean(mappedCourse.featuredInRecommended),
        modules_summary: item.modulesSummary,
        views_summary: item.viewsSummary,
        admin_status: item.status,
      },
      { onConflict: 'id' }
    );
  }

  return mappedCourse;
}

export async function removeCrudCourse(courseId: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('courses').delete().eq('id', courseId);
}

export async function persistCrudModule(item: CrudModule): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('admin_modules').upsert(
    {
      id: item.id,
      title: item.title,
      course_name: item.courseName,
      lessons_count: item.lessonsCount,
      completion_rate: item.completionRate,
      status: item.status,
    },
    { onConflict: 'id' }
  );
}

export async function removeCrudModule(moduleId: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('admin_modules').delete().eq('id', moduleId);
}

export async function persistCrudVideo(item: CrudVideo): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('admin_videos').upsert(
    {
      id: item.id,
      title: item.title,
      module_name: item.moduleName,
      duration: item.duration,
      retention: item.retention,
      status: item.status,
    },
    { onConflict: 'id' }
  );
}

export async function removeCrudVideo(videoId: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('admin_videos').delete().eq('id', videoId);
}

export async function persistCrudUser(item: CrudUser): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('profiles').upsert(
    {
      id: item.id,
      name: item.name,
      email: item.email,
      role: item.role === 'Administrador' ? 'admin' : 'student',
      cohort:
        item.role === 'Administrador'
          ? 'Dirección Académica'
          : 'Maestría en IA • Cohorte 2026',
      progress_label: item.progress,
      status: item.status,
    },
    { onConflict: 'id' }
  );
}

export async function removeCrudUser(userId: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('profiles').delete().eq('id', userId);
}
