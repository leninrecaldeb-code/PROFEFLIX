import { useEffect, useMemo, useState } from 'react';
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

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => {
    try {
      const saved = sessionStorage.getItem('profeflix_route') as AppRoute | null;
      return saved || 'access';
    } catch {
      return 'access';
    }
  });

  const [profiles, setProfiles] = useState<UserProfile[]>(() =>
    loadStored('profeflix_profiles', INITIAL_PROFILES)
  );
  const [activeProfile, setActiveProfile] = useState<UserProfile>(() =>
    loadStored('profeflix_active_profile', INITIAL_PROFILES[0])
  );

  const [courses, setCourses] = useState<CourseItem[]>(INITIAL_COURSES);
  const [episodes, setEpisodes] = useState<EpisodeItem[]>(() =>
    loadStored('profeflix_episodes', INITIAL_EPISODES)
  );
  const [activeEpisodeId, setActiveEpisodeId] = useState<string>('ep-4');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    loadStored('profeflix_chat', INITIAL_CHAT_MESSAGES)
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [searchQuery, setSearchQuery] = useState('');

  const [crudCourses, setCrudCourses] = useState<CrudCourse[]>(() =>
    loadStored('profeflix_crud_courses', INITIAL_CRUD_COURSES)
  );
  const [crudModules, setCrudModules] = useState<CrudModule[]>(() =>
    loadStored('profeflix_crud_modules', INITIAL_CRUD_MODULES)
  );
  const [crudVideos, setCrudVideos] = useState<CrudVideo[]>(() =>
    loadStored('profeflix_crud_videos', INITIAL_CRUD_VIDEOS)
  );
  const [crudUsers, setCrudUsers] = useState<CrudUser[]>(() =>
    loadStored('profeflix_crud_users', INITIAL_CRUD_USERS)
  );

  useEffect(() => {
    try {
      sessionStorage.setItem('profeflix_route', route);
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [route]);

  useEffect(() => {
    try {
      localStorage.setItem('profeflix_profiles', JSON.stringify(profiles));
      localStorage.setItem('profeflix_active_profile', JSON.stringify(activeProfile));
      localStorage.setItem('profeflix_episodes', JSON.stringify(episodes));
      localStorage.setItem('profeflix_chat', JSON.stringify(chatMessages));
      localStorage.setItem('profeflix_crud_courses', JSON.stringify(crudCourses));
      localStorage.setItem('profeflix_crud_modules', JSON.stringify(crudModules));
      localStorage.setItem('profeflix_crud_videos', JSON.stringify(crudVideos));
      localStorage.setItem('profeflix_crud_users', JSON.stringify(crudUsers));
    } catch {
      // ignore storage quota errors
    }
  }, [
    profiles,
    activeProfile,
    episodes,
    chatMessages,
    crudCourses,
    crudModules,
    crudVideos,
    crudUsers,
  ]);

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
    setRoute(targetRoute);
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
    setEpisodes((prev) =>
      prev.map((ep) =>
        ep.id === episodeId
          ? {
              ...ep,
              completed: !ep.completed,
              savedSeconds: !ep.completed ? ep.durationSeconds : Math.round(ep.durationSeconds * 0.65),
            }
          : ep
      )
    );
  };

  const handleUpdateEpisodeTime = (episodeId: string, seconds: number) => {
    setEpisodes((prev) =>
      prev.map((ep) => (ep.id === episodeId ? { ...ep, savedSeconds: seconds } : ep))
    );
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
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  // CRUD Handlers
  const upsert = <T extends { id: string }>(list: T[], item: T): T[] => {
    const exists = list.some((x) => x.id === item.id);
    return exists ? list.map((x) => (x.id === item.id ? item : x)) : [item, ...list];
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
        <QuizPage questions={INITIAL_QUIZ_QUESTIONS} onNavigate={setRoute} />
      )}

      {route === 'metrics' && <MetricsPage onNavigate={setRoute} />}

      {route === 'admin' && (
        <AdminCrudPage
          courses={crudCourses}
          modules={crudModules}
          videos={crudVideos}
          users={crudUsers}
          searchQuery={searchQuery}
          onSaveCourse={(item) => setCrudCourses((prev) => upsert(prev, item))}
          onDeleteCourse={(id) => setCrudCourses((prev) => prev.filter((x) => x.id !== id))}
          onSaveModule={(item) => setCrudModules((prev) => upsert(prev, item))}
          onDeleteModule={(id) => setCrudModules((prev) => prev.filter((x) => x.id !== id))}
          onSaveVideo={(item) => setCrudVideos((prev) => upsert(prev, item))}
          onDeleteVideo={(id) => setCrudVideos((prev) => prev.filter((x) => x.id !== id))}
          onSaveUser={(item) => setCrudUsers((prev) => upsert(prev, item))}
          onDeleteUser={(id) => setCrudUsers((prev) => prev.filter((x) => x.id !== id))}
        />
      )}

      {route === 'calendar' && <CalendarPage onNavigate={setRoute} />}

      {route === 'certificates' && (
        <CertificatesPage activeProfile={activeProfile} onNavigate={setRoute} />
      )}
    </AppShell>
  );
}
