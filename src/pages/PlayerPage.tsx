import React, { useEffect, useRef, useState } from 'react';
import { AppRoute, ChatMessage, EpisodeItem, NotificationItem, UserProfile } from '../types';
import { IMAGES } from '../data/mockData';
import { Icon } from '../components/Icon';
import { ResilientImage } from '../components/ResilientImage';

interface PlayerPageProps {
  activeProfile: UserProfile;
  episodes: EpisodeItem[];
  activeEpisodeId: string;
  onSelectEpisode: (episodeId: string) => void;
  onToggleEpisodeComplete: (episodeId: string) => void;
  onUpdateEpisodeTime: (episodeId: string, seconds: number) => void;
  chatMessages: ChatMessage[];
  onSendChatMessage: (text: string) => void;
  notifications: NotificationItem[];
  onNavigate: (route: AppRoute) => void;
}

const formatTime = (totalSeconds: number) => {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const SPEEDS = [1, 1.25, 1.5, 2] as const;

export const PlayerPage: React.FC<PlayerPageProps> = ({
  activeProfile,
  episodes,
  activeEpisodeId,
  onSelectEpisode,
  onToggleEpisodeComplete,
  onUpdateEpisodeTime,
  chatMessages,
  onSendChatMessage,
  notifications,
  onNavigate,
}) => {
  const activeEpisode = episodes.find((e) => e.id === activeEpisodeId) || episodes[3];

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(activeEpisode.savedSeconds);
  const [muted, setMuted] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(1); // 1.25x default from design
  const [captionsOn, setCaptionsOn] = useState(false);
  const [panelTab, setPanelTab] = useState<'episodios' | 'recursos' | 'chat'>('episodios');
  const [chatInput, setChatInput] = useState('');
  const [resourcePreview, setResourcePreview] = useState<'yml' | 'pdf' | 'repo' | null>(null);

  const playerContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentTime(activeEpisode.savedSeconds);
    setIsPlaying(false);
  }, [activeEpisode.id]);

  useEffect(() => {
    if (!isPlaying) return;
    const speed = SPEEDS[speedIndex];
    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        const next = Math.min(activeEpisode.durationSeconds, prev + speed);
        onUpdateEpisodeTime(activeEpisode.id, Math.floor(next));
        if (next >= activeEpisode.durationSeconds) {
          setIsPlaying(false);
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, speedIndex, activeEpisode.id, activeEpisode.durationSeconds]);

  const progressPct = activeEpisode.completed
    ? 100
    : Math.min(100, Math.round((currentTime / activeEpisode.durationSeconds) * 100));

  const completedCount = episodes.filter((e) => e.completed).length;
  const unreadNotifs = notifications.filter((n) => n.unread).length;

  const handleSeekBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const targetSec = Math.floor(ratio * activeEpisode.durationSeconds);
    setCurrentTime(targetSec);
    onUpdateEpisodeTime(activeEpisode.id, targetSec);
  };

  const handleSkip = (delta: number) => {
    const next = Math.max(0, Math.min(activeEpisode.durationSeconds, currentTime + delta));
    setCurrentTime(next);
    onUpdateEpisodeTime(activeEpisode.id, next);
  };

  const handleToggleFullscreen = () => {
    const el = playerContainerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    onSendChatMessage(chatInput.trim());
    setChatInput('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-ground text-on-surface">
      {/* Header Contextual del Reproductor */}
      <header className="sticky top-0 z-40 h-16 bg-surface/95 backdrop-blur-sm border-b border-outline-variant px-gutter-md lg:px-gutter-lg flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('my-courses')}
            className="inline-flex items-center gap-gutter-xs px-gutter-sm py-2 rounded bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change shrink-0"
          >
            <Icon name="arrow_back" className="text-title-lg" />
            <span className="hidden sm:inline font-label text-label-md">Mis Cursos</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 shrink-0"
          >
            <Icon name="play_circle" filled className="text-headline-lg text-primary" />
            <span className="font-display text-headline-md text-primary tracking-tight">
              PROFEFLIX
            </span>
          </button>

          <div className="hidden lg:flex items-center gap-gutter-sm pl-gutter-sm border-l border-outline-variant min-w-0">
            <span className="font-body text-body-sm text-on-surface-variant shrink-0">Taller 4</span>
            <span className="text-on-surface-variant" aria-hidden="true">
              /
            </span>
            <span className="font-title text-title-md text-on-surface truncate">
              Lección {activeEpisode.number}: {activeEpisode.title}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm lg:gap-gutter-md shrink-0">
          {/* Indicador de punto guardado en header */}
          <div className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded bg-surface-container border border-outline-variant">
            <Icon name="bookmark_added" className="text-body-lg text-success" />
            <span className="font-mono text-mono-sm text-on-surface tabular-nums">
              Guardado en {formatTime(currentTime)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="hidden md:inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded bg-surface-container-high border border-outline-variant hover:border-primary/60 font-label text-label-md text-on-surface"
          >
            <Icon name="psychology" className="text-title-md text-primary" />
            <span>Evaluación IA</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label={`Notificaciones, ${unreadNotifs} alertas sin leer`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
            >
              <Icon name="notifications" className="text-title-lg" />
            </button>
            {unreadNotifs > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-primary text-on-primary font-mono text-mono-sm tabular-nums"
              >
                {unreadNotifs}
              </span>
            )}
          </div>

          {activeProfile.avatarUrl ? (
            <ResilientImage
              src={activeProfile.avatarUrl}
              alt={activeProfile.name}
              className="w-9 h-9 rounded-full object-cover border border-outline-variant"
              fallbackIcon="person"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center border border-outline-variant">
              <Icon name="person" className="text-title-md" />
            </div>
          )}
        </div>
      </header>

      {/* Área Principal: Reproductor Protagonista 16:9 + Panel Lateral Compacto */}
      <main className="flex-1 w-full max-w-[1600px] mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start">
        {/* Columna Dominante: Reproductor de Video 16:9 + Controles de Lección */}
        <section aria-label="Reproductor de clase" className="xl:col-span-8 flex flex-col gap-gutter-md min-w-0">
          {/* Contenedor del Reproductor 16:9 Protagonista */}
          <div
            ref={playerContainerRef}
            className="relative aspect-video w-full rounded bg-surface-ground border border-outline-variant overflow-hidden shadow-2xl select-none"
          >
            <ResilientImage
              src={IMAGES.courseDocker}
              alt={`Video de la Lección ${activeEpisode.number}: ${activeEpisode.title}`}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                isPlaying ? 'scale-[1.02]' : 'scale-100'
              }`}
              fallbackIcon="play_circle"
            />

            {/* Scrims superior e inferior */}
            <div className="absolute inset-x-0 top-0 h-24 player-scrim-top pointer-events-none" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 h-40 player-scrim-bottom pointer-events-none" aria-hidden="true" />

            {/* Barra superior dentro del reproductor */}
            <div className="absolute top-2 sm:top-gutter-md inset-x-2 sm:inset-x-gutter-md flex items-center justify-between gap-gutter-sm">
              <div className="hidden sm:inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded bg-surface/90 border border-outline-variant">
                <span
                  className={`inline-block w-2 h-2 rounded-full bg-primary ${
                    isPlaying ? 'animate-pulse' : ''
                  }`}
                  aria-hidden="true"
                />
                <span className="font-label text-label-md text-on-surface">
                  HD 1080p • Aula Inmersiva
                </span>
              </div>

              <div className="ml-auto inline-flex items-center gap-gutter-xs px-2 sm:px-gutter-md py-1 sm:py-1.5 rounded bg-surface/90 border border-outline-variant">
                <Icon name="history" className="text-body-md sm:text-body-lg text-success" />
                <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                  Guardado en {formatTime(currentTime)}
                </span>
              </div>
            </div>

            {/* Subtítulos simulados cuando están activos */}
            {captionsOn && (
              <div className="absolute bottom-20 inset-x-4 flex justify-center pointer-events-none">
                <div className="px-4 py-1.5 rounded bg-scrim/85 text-on-surface font-body text-body-md text-center max-w-xl">
                  &ldquo;Definimos <span className="font-mono text-success">service_healthy</span> para garantizar que el contenedor de inferencia PLN cargue los pesos antes de recibir peticiones.&rdquo;
                </div>
              </div>
            )}

            {/* Botón central prominente Play/Pause */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pausar clase' : 'Reproducir clase'}
                className="pointer-events-auto inline-flex items-center justify-center w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-primary text-on-primary shadow-2xl hover:bg-primary-container hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-on-surface transition-all duration-state-change"
              >
                <Icon
                  name={isPlaying ? 'pause' : 'play_arrow'}
                  filled
                  className="text-headline-lg sm:text-display-lg"
                />
              </button>
            </div>

            {/* Barra inferior de controles del reproductor */}
            <div className="absolute bottom-0 inset-x-0 px-2 sm:px-gutter-md pb-2 sm:pb-gutter-md pt-gutter-sm flex flex-col gap-gutter-xs sm:gap-gutter-sm">
              {/* Barra de progreso interactiva */}
              <div
                role="slider"
                aria-label="Progreso de reproducción"
                aria-valuemin={0}
                aria-valuemax={activeEpisode.durationSeconds}
                aria-valuenow={Math.floor(currentTime)}
                tabIndex={0}
                onClick={handleSeekBarClick}
                className="relative w-full h-1.5 sm:h-2 rounded-full bg-surface-container-highest cursor-pointer flex items-center"
              >
                <div
                  className="h-full rounded-full bg-primary relative transition-all duration-150"
                  style={{
                    width: `${Math.min(100, (currentTime / activeEpisode.durationSeconds) * 100)}%`,
                  }}
                >
                  <span className="absolute -right-1.5 sm:-right-2 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-primary border-2 border-on-primary shadow" />
                </div>
              </div>

              {/* Controles de reproducción */}
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
                    className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change"
                  >
                    <Icon
                      name={isPlaying ? 'pause' : 'play_arrow'}
                      filled
                      className="text-title-md sm:text-title-lg"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSkip(-10)}
                    aria-label="Retroceder 10 segundos"
                    className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-high/90 text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change"
                  >
                    <Icon name="replay_10" className="text-title-lg" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSkip(10)}
                    aria-label="Adelantar 10 segundos"
                    className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-high/90 text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change"
                  >
                    <Icon name="forward_10" className="text-title-lg" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? 'Activar audio' : 'Silenciar audio'}
                    className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-high/90 text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change"
                  >
                    <Icon name={muted ? 'volume_off' : 'volume_up'} className="text-title-lg" />
                  </button>

                  <span className="font-mono text-mono-sm text-on-surface tabular-nums pl-1">
                    {formatTime(currentTime)} / {activeEpisode.duration}
                  </span>
                </div>

                <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setSpeedIndex((i) => (i + 1) % SPEEDS.length)}
                    aria-label="Cambiar velocidad de reproducción"
                    className="hidden sm:inline-flex px-2.5 py-1 rounded bg-surface-container-high/90 text-on-surface font-mono text-mono-sm hover:bg-surface-container-highest transition-colors duration-state-change tabular-nums"
                  >
                    {SPEEDS[speedIndex]}x
                  </button>
                  <button
                    type="button"
                    onClick={() => setCaptionsOn((c) => !c)}
                    aria-label="Subtítulos"
                    aria-pressed={captionsOn}
                    className={`inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded transition-colors duration-state-change ${
                      captionsOn
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-high/90 text-on-surface hover:bg-surface-container-highest'
                    }`}
                  >
                    <Icon name="closed_caption" className="text-title-md sm:text-title-lg" />
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleFullscreen}
                    aria-label="Pantalla completa"
                    className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded bg-surface-container-high/90 text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change"
                  >
                    <Icon name="fullscreen" className="text-title-md sm:text-title-lg" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Información de la Lección, Barra de Progreso y Botón "Marcar lección como completada" */}
          <div className="rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs max-w-2xl">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span
                    className={`px-2.5 py-0.5 rounded font-label text-label-md uppercase tracking-wider ${
                      activeEpisode.completed
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-primary-container text-on-primary-container'
                    }`}
                  >
                    Módulo {activeEpisode.number} •{' '}
                    {activeEpisode.completed ? 'Completado' : 'En curso'}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    Guardado en {formatTime(currentTime)}
                  </span>
                </div>
                <h1 className="font-headline text-headline-md text-on-surface text-balance">
                  Lección {activeEpisode.number}: {activeEpisode.title}
                </h1>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {activeEpisode.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => onToggleEpisodeComplete(activeEpisode.id)}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-3 rounded font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface shadow-lg transition-colors duration-state-change shrink-0 ${
                    activeEpisode.completed
                      ? 'bg-success text-on-success'
                      : 'bg-primary text-on-primary hover:bg-primary-container'
                  }`}
                >
                  <Icon name="check_circle" className="text-title-lg" />
                  <span>
                    {activeEpisode.completed
                      ? 'Lección completada'
                      : 'Marcar lección como completada'}
                  </span>
                </button>
              </div>
            </div>

            {/* Barra de progreso de la lección */}
            <div className="pt-gutter-sm border-t border-outline-variant flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-on-surface">
                  Progreso de la lección
                </span>
                <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                  {progressPct}% completado •{' '}
                  {activeEpisode.completed ? activeEpisode.duration : formatTime(currentTime)} de{' '}
                  {activeEpisode.duration}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-surface-enter ${
                    activeEpisode.completed ? 'bg-success' : 'bg-primary'
                  }`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Panel Lateral Compacto: Episodios, Recursos y Chat rápido */}
        <aside
          aria-label="Panel de lección"
          className="xl:col-span-4 rounded bg-surface-container border border-outline-variant flex flex-col overflow-hidden"
        >
          {/* Pestañas del Panel Lateral */}
          <div
            role="tablist"
            aria-label="Secciones del panel lateral"
            className="grid grid-cols-3 border-b border-outline-variant bg-surface-container-high"
          >
            <button
              type="button"
              role="tab"
              aria-selected={panelTab === 'episodios'}
              onClick={() => setPanelTab('episodios')}
              className={`py-3 px-gutter-sm border-b-2 font-label text-label-md flex items-center justify-center gap-1.5 transition-colors duration-state-change ${
                panelTab === 'episodios'
                  ? 'border-primary text-on-surface'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon name="playlist_play" className="text-body-lg" />
              <span>Episodios</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={panelTab === 'recursos'}
              onClick={() => setPanelTab('recursos')}
              className={`py-3 px-gutter-sm border-b-2 font-label text-label-md flex items-center justify-center gap-1.5 transition-colors duration-state-change ${
                panelTab === 'recursos'
                  ? 'border-primary text-on-surface'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon name="folder_open" className="text-body-lg" />
              <span>Recursos</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={panelTab === 'chat'}
              onClick={() => setPanelTab('chat')}
              className={`py-3 px-gutter-sm border-b-2 font-label text-label-md flex items-center justify-center gap-1.5 transition-colors duration-state-change ${
                panelTab === 'chat'
                  ? 'border-primary text-on-surface'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon name="forum" className="text-body-lg" />
              <span>Chat rápido</span>
            </button>
          </div>

          {/* Tab 1: Lista de Episodios */}
          {panelTab === 'episodios' && (
            <div role="tabpanel" className="p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between pb-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">
                  Taller 4 • {episodes.length} episodios
                </span>
                <span className="font-mono text-mono-sm text-success tabular-nums">
                  {completedCount}/{episodes.length} listos
                </span>
              </div>

              {episodes.map((ep) => {
                const isActive = ep.id === activeEpisode.id;
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => onSelectEpisode(ep.id)}
                    className={`w-full text-left p-gutter-sm rounded bg-surface-container-high flex items-center justify-between gap-gutter-sm transition-colors duration-state-change ${
                      isActive
                        ? 'border border-primary'
                        : 'border border-outline-variant hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      {isActive ? (
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-on-primary shrink-0">
                          <Icon name="play_arrow" filled className="text-body-md" />
                        </span>
                      ) : ep.completed ? (
                        <Icon name="check_circle" className="text-title-md text-success shrink-0" />
                      ) : (
                        <Icon
                          name="play_circle"
                          className="text-title-md text-on-surface-variant shrink-0"
                        />
                      )}
                      <div className="flex flex-col min-w-0">
                        <span
                          className={`truncate ${
                            isActive
                              ? 'font-label text-label-md text-on-surface'
                              : 'font-body text-body-md text-on-surface'
                          }`}
                        >
                          {ep.number}. {ep.title}
                        </span>
                        <span
                          className={`tabular-nums ${
                            isActive
                              ? 'font-mono text-mono-sm text-on-primary-container'
                              : 'font-body text-body-sm text-on-surface-variant'
                          }`}
                        >
                          {isActive
                            ? `En ${formatTime(currentTime)} • ${ep.duration}`
                            : ep.duration}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-xs py-2.5 rounded bg-surface-container-high border border-primary/50 text-on-surface hover:bg-primary hover:text-on-primary font-label text-label-md transition-colors"
              >
                <Icon name="psychology" className="text-title-md" />
                <span>Realizar Evaluación Rápida IA</span>
              </button>
            </div>
          )}

          {/* Tab 2: Recursos */}
          {panelTab === 'recursos' && (
            <div role="tabpanel" className="p-gutter-md flex flex-col gap-gutter-sm">
              <p className="font-label text-label-md text-on-surface-variant pb-gutter-xs">
                Materiales de la Lección {activeEpisode.number}
              </p>

              <button
                type="button"
                onClick={() => setResourcePreview('yml')}
                className="w-full text-left p-gutter-sm rounded bg-surface-container-high border border-outline-variant hover:border-primary/50 flex items-center justify-between gap-gutter-sm transition-colors duration-state-change"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <Icon name="code" className="text-title-lg text-primary shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-body text-body-md text-on-surface truncate">
                      docker-compose-aula.yml
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Configuración base • 4.2 KB
                    </span>
                  </div>
                </div>
                <Icon name="open_in_new" className="text-title-md text-on-surface-variant shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => setResourcePreview('pdf')}
                className="w-full text-left p-gutter-sm rounded bg-surface-container-high border border-outline-variant hover:border-primary/50 flex items-center justify-between gap-gutter-sm transition-colors duration-state-change"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <Icon name="description" className="text-title-lg text-primary shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-body text-body-md text-on-surface truncate">
                      Guía de Microservicios PLN
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Documento PDF • 18 páginas
                    </span>
                  </div>
                </div>
                <Icon name="open_in_new" className="text-title-md text-on-surface-variant shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => setResourcePreview('repo')}
                className="w-full text-left p-gutter-sm rounded bg-surface-container-high border border-outline-variant hover:border-primary/50 flex items-center justify-between gap-gutter-sm transition-colors duration-state-change"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <Icon name="terminal" className="text-title-lg text-success shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-body text-body-md text-on-surface truncate">
                      Repositorio Taller 4
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Rama main • Actualizado hoy
                    </span>
                  </div>
                </div>
                <Icon name="open_in_new" className="text-title-md text-on-surface-variant shrink-0" />
              </button>

              {resourcePreview && (
                <div className="mt-gutter-xs p-gutter-sm rounded bg-surface-ground border border-outline-variant flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-primary">
                      {resourcePreview === 'yml'
                        ? 'docker-compose-aula.yml'
                        : resourcePreview === 'pdf'
                          ? 'Resumen: Guía Microservicios PLN'
                          : 'Comandos Repositorio Taller 4'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setResourcePreview(null)}
                      className="text-on-surface-variant hover:text-on-surface"
                    >
                      <Icon name="close" className="text-title-md" />
                    </button>
                  </div>
                  <pre className="font-mono text-mono-sm text-on-surface-variant overflow-x-auto whitespace-pre-wrap">
                    {resourcePreview === 'yml'
                      ? `services:\n  pln-inference:\n    image: profeflix/pln-engine:latest\n    healthcheck:\n      test: ["CMD", "curl", "-f", "http://localhost:8000/health"]\n  aula-api:\n    depends_on:\n      pln-inference:\n        condition: service_healthy`
                      : resourcePreview === 'pdf'
                        ? 'Capítulo 4: Orquestación resiliente de pipelines de inferencia educativa, balanceo de carga y trazabilidad de pausas estudiantiles.'
                        : 'git clone https://git.profeflix.edu/taller4-pln\ndocker compose up --build -d'}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Chat rápido */}
          {panelTab === 'chat' && (
            <div role="tabpanel" className="p-gutter-md flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm max-h-80 overflow-y-auto">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-gutter-sm rounded bg-surface-container-high border border-outline-variant flex flex-col gap-gutter-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-label text-label-md ${
                          msg.isTutor ? 'text-success' : 'text-on-surface'
                        }`}
                      >
                        {msg.sender}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {msg.time}
                      </span>
                    </div>
                    <p
                      className={`font-body text-body-sm ${
                        msg.isTutor ? 'text-on-surface' : 'text-on-surface-variant'
                      }`}
                    >
                      {msg.text}
                    </p>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleChatSubmit}
                className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  aria-label="Escribir pregunta rápida"
                  placeholder="Pregunta al tutor o cohorte..."
                  className="flex-1 rounded bg-surface-container-high border border-outline-variant px-gutter-sm py-2 text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-0"
                />
                <button
                  type="submit"
                  aria-label="Enviar mensaje"
                  className="inline-flex items-center justify-center w-9 h-9 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change shrink-0"
                >
                  <Icon name="send" className="text-title-md" />
                </button>
              </form>
            </div>
          )}
        </aside>
      </main>
    </div>
  );
};
