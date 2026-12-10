export type AppRoute =
  | 'access'
  | 'home'
  | 'my-courses'
  | 'microcourse-pc'
  | 'player'
  | 'quiz'
  | 'metrics'
  | 'admin'
  | 'calendar'
  | 'certificates';

export type UserRole = 'student' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  cohort: string;
  avatarUrl?: string;
}

export interface CourseItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'PLN & LLMs' | 'Microservicios' | 'Neurociencia' | 'Ética IA' | 'Soporte Técnico';
  imageUrl: string;
  progress: number;
  status: 'in-progress' | 'completed';
  lessonLabel: string;
  remainingLabel: string;
  nextLabel: string;
  modulesCount?: number;
  affinity?: number;
  finalGrade?: number;
  targetRoute: AppRoute;
  featuredInContinue?: boolean;
  featuredInRecommended?: boolean;
}

export interface EpisodeItem {
  id: string;
  number: number;
  title: string;
  duration: string;
  durationSeconds: number;
  savedSeconds: number;
  description: string;
  completed: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    letter: string;
    text: string;
    isCorrect: boolean;
  }[];
  correctFeedback: string;
  incorrectFeedback: string;
  reviewTimestamp: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  isTutor?: boolean;
  time: string;
  text: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
  targetRoute: AppRoute;
}

export type CrudEntityType = 'courses' | 'modules' | 'videos' | 'users';

export interface CrudCourse {
  id: string;
  title: string;
  modulesSummary: string;
  viewsSummary: string;
  status: 'Publicado' | 'En revisión';
}

export interface CrudModule {
  id: string;
  title: string;
  courseName: string;
  lessonsCount: string;
  completionRate: string;
  status: 'Publicado' | 'En revisión';
}

export interface CrudVideo {
  id: string;
  title: string;
  moduleName: string;
  duration: string;
  retention: string;
  status: 'Publicado' | 'En revisión';
}

export interface CrudUser {
  id: string;
  name: string;
  email: string;
  role: 'Estudiante' | 'Administrador';
  progress: string;
  status: 'Activo' | 'Pendiente';
}

export interface QuizResultRecord {
  id: string;
  profileId: string;
  lessonId: string;
  scorePct: number;
  correctCount: number;
  totalQuestions: number;
  answers: Record<string, string>;
  achievementLevel: string;
  completedAt: string;
}
