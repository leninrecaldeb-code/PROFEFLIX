import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AppRoute,
  ChatMessage,
  CourseItem,
  CrudCourse,
  CrudModule,
  CrudUser,
  CrudVideo,
  EpisodeItem,
  NotificationItem,
  QuizResultRecord,
  UserProfile,
  UserRole,
} from './types';
import {
  INITIAL_CHAT_MESSAGES,
  INITIAL_COURSES,
  INITIAL_CRUD_COURSES,
  INITIAL_CRUD_MODULES,
  INITIAL_CRUD_USERS,
  INITIAL_CRUD_VIDEOS,
  INITIAL_EPISODES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFILES,
  INITIAL_QUIZ_QUESTIONS,
} from './data/mockData';
import {
  fetchProfileProgressAndQuizzes,
  fetchWorkspaceFromSupabase,
  persistChatMessage,
  persistCrudCourse,
  persistCrudModule,
  persistCrudUser,
  persistCrudVideo,
  persistLessonProgress,
  persistProfile,
  persistQuizResult,
  removeCrudCourse,
  removeCrudModule,
  removeCrudUser,
  removeCrudVideo,
} from './services/profeflixDb';
import { AppShell } from './components/AppShell';
import { AccessProfilesPage } from './pages/AccessProfilesPage';
import { HomePage } from './pages/HomePage';
import { MyCoursesPage } from './pages/MyCoursesPage';
import { MicrocoursePCPage } from './pages/MicrocoursePCPage';
import { PlayerPage } from './pages/PlayerPage';
import { QuizPage } from './pages/QuizPage';
import { MetricsPage } from './pages/MetricsPage';
import { AdminCrudPage } from './pages/AdminCrudPage';
import { CalendarPage, CertificatesPage } from './pages/AuxiliaryPages';

export default function App() {
  const [route, setRoute] = useState<AppRoute>('access');
  const [profiles, setProfiles] = useState<UserProfile[]>(INITIAL_PROFILES);
  const [activeProfile, setActiveProfile] = useState<UserProfile>(INITIAL_PROFILES[0]);

  const [courses, setCourses] = useState<CourseItem[]>(INITIAL_COURSES);
  const [episodes, setEpisodes] = useState<EpisodeItem[]>(INITIAL_EPISODES);
  const [activeEpisodeId, setActiveEpisodeId] = useState<string>('ep-4');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [quizResults, setQuizResults] = useState<QuizResultRecord[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [searchQuery, setSearchQuery] = useState('');

  const [crudCourses, setCrudCourses] = useState<CrudCourse[]>(INITIAL_CRUD_COURSES);
  const [crudModules, setCrudModules] = useState<CrudModule[]>(INITIAL_CRUD_MODULES);
  const [crudVideos, setCrudVideos] = useState<CrudVideo[]>(INITIAL_CRUD_VIDEOS);
  const [crudUsers, setCrudUsers] = useState<CrudUser[]>(INITIAL_CRUD_USERS);

  const lastProgressSyncRef = useRef<number>(0);
  const activeProfileIdRef = useRef<string>(activeProfile.id);
  activeProfileIdRef.current = activeProfile.id;

  // Hydrate initial workspace from Supabase on mount
  useEffect(() => {
    let active = true;
    fetchWorkspaceFromSupabase(activeProfileIdRef.current).then((data) => {
      if (!active) return;
      setProfiles(data.profiles);
      setCourses(data.courses);
      setEpisodes(data.episodes);
      setChatMessages(data.chatMessages);
      setQuizResults(data.quizResults);
      setCrudCourses(data.crudCourses);
      setCrudModules(data.crudModules);
      setCrudVideos(data.crudVideos);
      setCrudUsers(data.crudUsers);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [route]);

  const lesson4 = episodes.find((e) => e.id === 'ep-4') || episodes[3];
  const lesson4Progress = lesson4.completed
    ? 100
    : Math.round((lesson4.savedSeconds / lesson4.durationSeconds) * 100);

  const completedEpisodesCount = episodes.filter((e) => e.completed).length;
  const semesterProgress = useMemo(() => {
    const base = 72;
    return Math.min(100, base + completedEpisodesCount * 2);
  }, [completedEpisodesCount]);

  const completedCredits = useMemo(() => {
    return Math.min(18, Math.round((semesterProgress / 100) * 18));
  }, [semesterProgress]);

  const syncedCourses = useMemo(() => {
    return courses.map((c) => {
      if (c.id === 'curso-docker' || c.id === 'curso-pln') {
        return {
          ...c,
          progress: lesson4Progress,
          status: lesson4Progress === 100 ? ('completed' as const) : ('in-progress' as const),
        };
      }
      return c;
    });
  }, [courses, lesson4Progress]);

  const handleSelectProfile = (profile: UserProfile, targetRoute: AppRoute) => {
    setActiveProfile(profile);
    activeProfileIdRef.current = profile.id;
    setRoute(targetRoute);
    fetchProfileProgressAndQuizzes(profile.id).then((res) => {
      if (activeProfileIdRef.current !== profile.id) return;
      setEpisodes(res.episodes);
      setQuizResults(res.quizResults);
    });
  };

  const handleAddProfile = (name: string, email: string, role: UserRole): UserProfile => {
    const created: UserProfile = {
      id: `profile-${Date.now()}`,
      name,
      email,
      role,
      cohort: role === 'admin' ? 'Dirección Académica' : 'Maestría en IA • Cohorte 2026',
    };
    setProfiles((prev) => [...prev, created]);
    setCrudUsers((prev) => [
      ...prev,
      {
        id: created.id,
        name: created.name,
        email: created.email,
        role: role === 'admin' ? 'Administrador' : 'Estudiante',
        progress: role === 'admin' ? 'Docente Titular' : '0% (0/18 cr.)',
        status: 'Activo',
      },
    ]);
    void persistProfile(created);
    return created;
  };

  const handleOpenCourse = (course: CourseItem) => {
    if (course.targetRoute === 'microcourse-pc') {
      setRoute('microcourse-pc');
    } else if (course.targetRoute === 'quiz') {
      setRoute('quiz');
    } else if (course.targetRoute === 'metrics') {
      setRoute('metrics');
    } else {
      setRoute('player');
    }
  };

  const handleToggleEpisodeComplete = (episodeId: string) => {
    const target = episodes.find((ep) => ep.id === episodeId);
    if (!target) return;
    const nextCompleted = !target.completed;
    const nextSeconds = nextCompleted
      ? target.durationSeconds
      : Math.round(target.durationSeconds * 0.65);

    setEpisodes((prev) =>
      prev.map((ep) =>
        ep.id === episodeId
          ? {
              ...ep,
              completed: nextCompleted,
              savedSeconds: nextSeconds,
            }
          : ep
      )
    );
    void persistLessonProgress(activeProfile.id, episodeId, nextSeconds, nextCompleted);
  };

  const handleUpdateEpisodeTime = (episodeId: string, seconds: number) => {
    const target = episodes.find((ep) => ep.id === episodeId);
    setEpisodes((prev) =>
      prev.map((ep) => (ep.id === episodeId ? { ...ep, savedSeconds: seconds } : ep))
    );
    if (target) {
      const now = Date.now();
      if (now - lastProgressSyncRef.current >= 4000 || seconds >= target.durationSeconds) {
        lastProgressSyncRef.current = now;
        void persistLessonProgress(activeProfile.id, episodeId, seconds, target.completed);
      }
    }
  };

  const handleSaveQuizResult = (
    result: Omit<QuizResultRecord, 'id' | 'profileId' | 'completedAt'>
  ) => {
    const record: QuizResultRecord = {
      ...result,
      id: `${activeProfile.id}_${result.lessonId}`,
      profileId: activeProfile.id,
      completedAt: new Date().toISOString(),
    };
    setQuizResults((prev) => {
      const exists = prev.some((q) => q.lessonId === record.lessonId);
      return exists
        ? prev.map((q) => (q.lessonId === record.lessonId ? record : q))
        : [...prev, record];
    });
    void persistQuizResult(record);
  };

  const handleSendChatMessage = (text: string) => {
    const now = new Date();
    const timeLabel = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: activeProfile.name,
      time: timeLabel,
      text,
    };

    const tutorReply: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      sender: 'Tutor IA PROFEFLIX',
      isTutor: true,
      time: timeLabel,
      text: `Buena consulta sobre "${text}". Recuerda verificar el healthcheck en docker-compose-aula.yml antes de iniciar el servicio API.`,
    };

    setChatMessages((prev) => [...prev, userMsg, tutorReply]);
    void persistChatMessage(activeEpisodeId, userMsg);
    void persistChatMessage(activeEpisodeId, tutorReply);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const upsert = <T extends { id: string }>(list: T[], item: T): T[] => {
    const exists = list.some((x) => x.id === item.id);
    return exists ? list.map((x) => (x.id === item.id ? item : x)) : [item, ...list];
  };

  // Admin CRUD handlers backed by Supabase
  const handleSaveCrudCourse = (item: CrudCourse) => {
    setCrudCourses((prev) => upsert(prev, item));
    const existingCourse = courses.find((c) => c.id === item.id);
    void persistCrudCourse(item, existingCourse).then((synced) => {
      setCourses((prev) => upsert(prev, synced));
    });
  };

  const handleDeleteCrudCourse = (id: string) => {
    setCrudCourses((prev) => prev.filter((x) => x.id !== id));
    setCourses((prev) => prev.filter((x) => x.id !== id));
    void removeCrudCourse(id);
  };

  const handleSaveCrudModule = (item: CrudModule) => {
    setCrudModules((prev) => upsert(prev, item));
    void persistCrudModule(item);
  };

  const handleDeleteCrudModule = (id: string) => {
    setCrudModules((prev) => prev.filter((x) => x.id !== id));
    void removeCrudModule(id);
  };

  const handleSaveCrudVideo = (item: CrudVideo) => {
    setCrudVideos((prev) => upsert(prev, item));
    void persistCrudVideo(item);
  };

  const handleDeleteCrudVideo = (id: string) => {
    setCrudVideos((prev) => prev.filter((x) => x.id !== id));
    void removeCrudVideo(id);
  };

  const handleSaveCrudUser = (item: CrudUser) => {
    setCrudUsers((prev) => upsert(prev, item));
    const mappedProfile: UserProfile = {
      id: item.id,
      name: item.name,
      email: item.email,
      role: item.role === 'Administrador' ? 'admin' : 'student',
      cohort:
        item.role === 'Administrador'
          ? 'Dirección Académica'
          : 'Maestría en IA • Cohorte 2026',
    };
    setProfiles((prev) => upsert(prev, mappedProfile));
    void persistCrudUser(item);
  };

  const handleDeleteCrudUser = (id: string) => {
    setCrudUsers((prev) => prev.filter((x) => x.id !== id));
    setProfiles((prev) => prev.filter((x) => x.id !== id));
    void removeCrudUser(id);
  };

  if (route === 'access') {
    return (
      <AccessProfilesPage
        profiles={profiles}
        onSelectProfile={handleSelectProfile}
        onAddProfile={handleAddProfile}
      />
    );
  }

  if (route === 'player') {
    return (
      <PlayerPage
        activeProfile={activeProfile}
        episodes={episodes}
        activeEpisodeId={activeEpisodeId}
        onSelectEpisode={setActiveEpisodeId}
        onToggleEpisodeComplete={handleToggleEpisodeComplete}
        onUpdateEpisodeTime={handleUpdateEpisodeTime}
        chatMessages={chatMessages}
        onSendChatMessage={handleSendChatMessage}
        notifications={notifications}
        onNavigate={setRoute}
      />
    );
  }

  if (route === 'microcourse-pc') {
    return (
      <MicrocoursePCPage
        activeProfile={activeProfile}
        onNavigate={setRoute}
        onSearchAndGo={(q) => {
          setSearchQuery(q);
          setRoute('home');
        }}
      />
    );
  }

  const savedLesson4Quiz = quizResults.find((q) => q.lessonId === 'ep-4');

  return (
    <AppShell
      currentRoute={route}
      onNavigate={setRoute}
      activeProfile={activeProfile}
      onLogout={() => setRoute('access')}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      notifications={notifications}
      onMarkAllRead={handleMarkAllRead}
      semesterProgress={semesterProgress}
      completedCredits={completedCredits}
    >
      {route === 'home' && (
        <HomePage
          courses={syncedCourses}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onOpenCourse={handleOpenCourse}
          onNavigate={setRoute}
          lesson4Progress={lesson4Progress}
        />
      )}

      {route === 'my-courses' && (
        <MyCoursesPage
          courses={syncedCourses}
          searchQuery={searchQuery}
          onOpenCourse={handleOpenCourse}
          onNavigate={setRoute}
          semesterProgress={semesterProgress}
          completedCredits={completedCredits}
        />
      )}

      {route === 'quiz' && (
        <QuizPage
          questions={INITIAL_QUIZ_QUESTIONS}
          savedResult={savedLesson4Quiz}
          onSaveResult={handleSaveQuizResult}
          onNavigate={setRoute}
        />
      )}

      {route === 'metrics' && <MetricsPage onNavigate={setRoute} />}

      {route === 'admin' && (
        <AdminCrudPage
          courses={crudCourses}
          modules={crudModules}
          videos={crudVideos}
          users={crudUsers}
          searchQuery={searchQuery}
          onSaveCourse={handleSaveCrudCourse}
          onDeleteCourse={handleDeleteCrudCourse}
          onSaveModule={handleSaveCrudModule}
          onDeleteModule={handleDeleteCrudModule}
          onSaveVideo={handleSaveCrudVideo}
          onDeleteVideo={handleDeleteCrudVideo}
          onSaveUser={handleSaveCrudUser}
          onDeleteUser={handleDeleteCrudUser}
        />
      )}

      {route === 'calendar' && <CalendarPage onNavigate={setRoute} />}

      {route === 'certificates' && (
        <CertificatesPage activeProfile={activeProfile} onNavigate={setRoute} />
      )}
    </AppShell>
  );
}
