import React, { useEffect, useRef, useState } from 'react';
import { AppRoute, NotificationItem, UserProfile } from '../types';
import { Icon } from './Icon';
import { ResilientImage } from './ResilientImage';

interface AppShellProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  activeProfile: UserProfile;
  onLogout: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  semesterProgress: number;
  completedCredits: number;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  currentRoute,
  onNavigate,
  activeProfile,
  onLogout,
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  semesterProgress,
  completedCredits,
  children,
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<'profile' | 'ai-prefs' | null>(null);
  const [aiPrefs, setAiPrefs] = useState({
    autoSynopsis: true,
    socraticHints: true,
    adaptiveDifficulty: 'Intermedio / Avanzado',
    captionsDefault: true,
  });

  const profileMenuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggleSidebar = () => {
    if (window.innerWidth >= 1024) {
      setSidebarCollapsed((prev) => !prev);
    } else {
      setMobileMenuOpen((prev) => !prev);
    }
  };

  const handleNavClick = (route: AppRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentRoute !== 'home' && currentRoute !== 'my-courses' && currentRoute !== 'admin') {
      onNavigate('home');
    }
  };

  const navItems: {
    route: AppRoute;
    label: string;
    icon: string;
    isLive?: boolean;
  }[] = [
    { route: 'home', label: 'Inicio', icon: 'home' },
    { route: 'my-courses', label: 'Mis Cursos', icon: 'school' },
    { route: 'calendar', label: 'Calendario de Clases', icon: 'calendar_month' },
    { route: 'quiz', label: 'Evaluaciones IA', icon: 'psychology' },
    { route: 'player', label: 'En Vivo', icon: 'sensors', isLive: true },
    { route: 'certificates', label: 'Certificados', icon: 'workspace_premium' },
  ];

  const isAdminSection = currentRoute === 'admin' || currentRoute === 'metrics';

  return (
    <div className="min-h-screen flex flex-col bg-surface-ground text-on-surface">
      {/* Header Superior Fijo */}
      <header className="sticky top-0 z-40 h-16 bg-surface/95 backdrop-blur-sm border-b border-outline-variant px-gutter-md lg:px-gutter-lg flex items-center justify-between gap-gutter-md">
        {/* Izquierda: Botón Menú + Logo PROFEFLIX */}
        <div className="flex items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={handleToggleSidebar}
            aria-label="Alternar barra lateral"
            aria-expanded={!sidebarCollapsed}
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
          >
            <Icon name="menu" className="text-title-lg" />
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
          >
            <Icon name="play_circle" filled className="text-headline-lg text-primary" />
            <span className="font-display text-headline-md text-primary tracking-tight whitespace-nowrap shrink-0">
              PROFEFLIX
            </span>
          </button>
        </div>

        {/* Centro: Barra de búsqueda semántica global */}
        <div className="hidden md:flex flex-1 max-w-xl">
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="relative flex items-center w-full rounded bg-surface-container border border-outline-variant focus-within:border-primary transition-colors duration-state-change"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Búsqueda semántica global"
              placeholder="¿Qué quieres aprender hoy? (Ej. PLN, LLMs, Docker, Mantenimiento PC)"
              className="w-full bg-transparent border-0 py-2 pl-gutter-md pr-10 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-9 inline-flex items-center justify-center w-7 h-7 rounded text-on-surface-variant hover:text-on-surface"
              >
                <Icon name="close" className="text-title-md" />
              </button>
            )}
            <button
              type="submit"
              aria-label="Buscar"
              className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
            >
              <Icon name="search" className="text-title-lg" />
            </button>
          </form>
        </div>

        {/* Derecha: Panel de Métricas, Notificaciones y Perfil */}
        <div className="flex items-center gap-gutter-sm lg:gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('metrics')}
            aria-current={currentRoute === 'metrics' ? 'page' : undefined}
            className={`hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ${
              currentRoute === 'metrics'
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary/60 hover:bg-surface-container-highest'
            }`}
          >
            <Icon
              name="analytics"
              className={`text-title-md ${currentRoute === 'metrics' ? 'text-on-primary' : 'text-primary'}`}
            />
            <span>Panel de Métricas</span>
          </button>

          {/* Notificaciones con Badge Rojo */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label={`Notificaciones, ${unreadCount} alertas sin leer`}
              aria-expanded={notifOpen}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
            >
              <Icon name="notifications" className="text-title-lg" />
            </button>
            {unreadCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-primary text-on-primary font-mono text-mono-sm tabular-nums pointer-events-none"
              >
                {unreadCount}
              </span>
            )}

            {notifOpen && (
              <div
                role="dialog"
                aria-label="Notificaciones recientes"
                className="absolute right-0 mt-2 w-80 rounded bg-surface-container border border-outline-variant shadow-2xl p-gutter-sm z-50 flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between px-gutter-sm py-2 border-b border-outline-variant">
                  <span className="font-title text-title-md text-on-surface">Notificaciones</span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="font-label text-label-md text-primary hover:underline"
                    >
                      Marcar leídas
                    </button>
                  )}
                </div>
                <div className="flex flex-col gap-1 max-h-72 overflow-y-auto">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        handleNavClick(n.targetRoute);
                      }}
                      className={`text-left p-gutter-sm rounded hover:bg-surface-container-high transition-colors duration-state-change flex flex-col gap-0.5 ${
                        n.unread ? 'bg-surface-container-high/60 border border-primary/30' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-md text-on-surface truncate">
                          {n.title}
                        </span>
                        <span className="font-mono text-mono-sm text-on-surface-variant shrink-0">
                          {n.time}
                        </span>
                      </div>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {n.detail}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Avatar con Menú Desplegable */}
          <div ref={profileMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setProfileMenuOpen((prev) => !prev)}
              aria-haspopup="true"
              aria-expanded={profileMenuOpen}
              aria-label="Menú de perfil"
              className="inline-flex items-center gap-gutter-sm p-1 pr-2 rounded-full bg-surface-container border border-outline-variant hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
            >
              {activeProfile.avatarUrl ? (
                <ResilientImage
                  src={activeProfile.avatarUrl}
                  alt={activeProfile.name}
                  className="w-8 h-8 rounded-full object-cover"
                  fallbackIcon="person"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                  <Icon
                    name={activeProfile.role === 'admin' ? 'admin_panel_settings' : 'person'}
                    className="text-title-md"
                  />
                </div>
              )}
              <Icon
                name="expand_more"
                className="text-body-lg text-on-surface-variant hidden sm:inline-block"
              />
            </button>

            {profileMenuOpen && (
              <div
                role="menu"
                aria-label="Opciones de cuenta"
                className="absolute right-0 mt-2 w-64 rounded bg-surface-container border border-outline-variant shadow-2xl p-gutter-sm z-50"
              >
                <div className="px-gutter-sm py-2 border-b border-outline-variant mb-1">
                  <p className="font-title text-title-md text-on-surface">{activeProfile.name}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {activeProfile.cohort}
                  </p>
                </div>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    setActiveModal('profile');
                  }}
                  className="w-full flex items-center gap-gutter-sm px-gutter-sm py-2 rounded text-body-md text-on-surface hover:bg-surface-container-high transition-colors duration-state-change"
                >
                  <Icon name="person" className="text-title-md text-on-surface-variant" />
                  <span>Mi Perfil Académico</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    setActiveModal('ai-prefs');
                  }}
                  className="w-full flex items-center gap-gutter-sm px-gutter-sm py-2 rounded text-body-md text-on-surface hover:bg-surface-container-high transition-colors duration-state-change"
                >
                  <Icon name="tune" className="text-title-md text-on-surface-variant" />
                  <span>Preferencias de IA</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center gap-gutter-sm px-gutter-sm py-2 rounded text-body-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors duration-state-change"
                >
                  <Icon name="logout" className="text-title-md" />
                  <span>Cambiar perfil / Cerrar sesión</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Contenedor Principal: Sidebar + Contenido */}
      <div className="flex flex-1 min-h-0 relative">
        {/* Backdrop mobile drawer */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 top-16 bg-scrim/70 z-30 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar Lateral Izquierdo */}
        <aside
          aria-label="Navegación principal"
          className={`${
            mobileMenuOpen
              ? 'flex fixed inset-y-16 left-0 z-40 w-64 shadow-2xl'
              : 'hidden lg:flex'
          } flex-col justify-between shrink-0 bg-surface border-r border-outline-variant p-gutter-md transition-all duration-surface-enter ease-surface-enter ${
            sidebarCollapsed && !mobileMenuOpen ? 'lg:w-20' : 'lg:w-64'
          }`}
        >
          <nav className="flex flex-col gap-gutter-xs">
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`flex items-center ${
                    item.isLive ? 'justify-between' : ''
                  } gap-gutter-md px-gutter-md py-3 rounded text-left transition-colors duration-state-change ${
                    isActive
                      ? 'bg-surface-container-high text-on-surface border border-primary/30'
                      : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                  }`}
                >
                  <span className="flex items-center gap-gutter-md min-w-0">
                    <Icon
                      name={item.icon}
                      filled={isActive}
                      className="text-title-lg text-primary shrink-0"
                    />
                    {(!sidebarCollapsed || mobileMenuOpen) && (
                      <span className="font-label text-label-lg whitespace-nowrap truncate">
                        {item.label}
                      </span>
                    )}
                  </span>
                  {item.isLive && (!sidebarCollapsed || mobileMenuOpen) && (
                    <span
                      className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse shrink-0"
                      aria-label="Clase activa"
                    />
                  )}
                </button>
              );
            })}

            <div className="my-gutter-sm border-t border-outline-variant" />

            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              aria-current={isAdminSection ? 'page' : undefined}
              title={sidebarCollapsed ? 'Panel Admin (CRUD / Métricas)' : undefined}
              className={`flex items-center gap-gutter-md px-gutter-md py-3 rounded text-left transition-colors duration-state-change ${
                isAdminSection
                  ? 'bg-surface-container-high text-on-surface border border-primary/30'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              <Icon
                name="admin_panel_settings"
                filled={isAdminSection}
                className="text-title-lg text-primary shrink-0"
              />
              {(!sidebarCollapsed || mobileMenuOpen) && (
                <span className="flex flex-col min-w-0">
                  <span className="font-label text-label-lg whitespace-nowrap">Panel Admin</span>
                  <span className="font-body text-body-sm text-on-surface-variant whitespace-nowrap">
                    CRUD / Métricas
                  </span>
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('microcourse-pc')}
              aria-current={currentRoute === 'microcourse-pc' ? 'page' : undefined}
              title={sidebarCollapsed ? 'Microcurso PCs' : undefined}
              className={`flex items-center gap-gutter-md px-gutter-md py-3 rounded text-left transition-colors duration-state-change ${
                currentRoute === 'microcourse-pc'
                  ? 'bg-surface-container-high text-on-surface border border-primary/30'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              <Icon
                name="computer"
                filled={currentRoute === 'microcourse-pc'}
                className="text-title-lg text-primary shrink-0"
              />
              {(!sidebarCollapsed || mobileMenuOpen) && (
                <span className="flex flex-col min-w-0">
                  <span className="font-label text-label-lg whitespace-nowrap">Microcurso PCs</span>
                  <span className="font-body text-body-sm text-on-surface-variant whitespace-nowrap">
                    Mantenimiento Técnico
                  </span>
                </span>
              )}
            </button>
          </nav>

          {/* Estado de Cohorte o Rol en Sidebar */}
          {(!sidebarCollapsed || mobileMenuOpen) && (
            currentRoute === 'admin' || activeProfile.role === 'admin' ? (
              <div className="rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  Rol: {activeProfile.role === 'admin' ? 'Administrador' : 'Estudiante'}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {activeProfile.role === 'admin'
                    ? 'Permisos completos CRUD y métricas'
                    : 'Acceso a consola de pruebas'}
                </span>
              </div>
            ) : (
              <div className="rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface">
                    Avance del Semestre
                  </span>
                  <span className="font-mono text-mono-sm text-success tabular-nums">
                    {semesterProgress}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                  <div
                    className="h-full rounded-full bg-success transition-all duration-surface-enter"
                    style={{ width: `${semesterProgress}%` }}
                  />
                </div>
                <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  {completedCredits} de 18 créditos completados
                </p>
              </div>
            )
          )}
        </aside>

        {/* Área Principal de Contenido */}
        <main className="flex-1 min-w-0 flex flex-col">
          {/* Búsqueda móvil */}
          <div className="md:hidden px-gutter-md pt-gutter-md">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="relative flex items-center w-full rounded bg-surface-container border border-outline-variant focus-within:border-primary"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Búsqueda semántica global"
                placeholder="¿Qué quieres aprender hoy? (PLN, LLMs, PC)"
                className="w-full bg-transparent border-0 py-2 pl-gutter-md pr-10 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                aria-label="Buscar"
                className="absolute right-2 inline-flex items-center justify-center w-8 h-8 text-on-surface-variant"
              >
                <Icon name="search" className="text-title-lg" />
              </button>
            </form>
          </div>

          {children}
        </main>
      </div>

      {/* Modal Mi Perfil Académico */}
      {activeModal === 'profile' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-profile-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/80 p-gutter-md"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full max-w-lg rounded bg-surface-container border border-outline-variant shadow-2xl p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                {activeProfile.avatarUrl ? (
                  <ResilientImage
                    src={activeProfile.avatarUrl}
                    alt={activeProfile.name}
                    className="w-14 h-14 rounded-full object-cover border border-outline-variant"
                    fallbackIcon="person"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                    <Icon name="person" className="text-headline-md" />
                  </div>
                )}
                <div>
                  <h2 id="modal-profile-title" className="font-headline text-headline-md text-on-surface">
                    {activeProfile.name}
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {activeProfile.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Cerrar perfil"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface"
              >
                <Icon name="close" className="text-title-lg" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm border-t border-outline-variant pt-gutter-md">
              <div className="p-gutter-sm rounded bg-surface-container-high">
                <p className="font-body text-body-sm text-on-surface-variant">Programa</p>
                <p className="font-title text-title-md text-on-surface">Maestría en IA Educativa</p>
              </div>
              <div className="p-gutter-sm rounded bg-surface-container-high">
                <p className="font-body text-body-sm text-on-surface-variant">Créditos</p>
                <p className="font-mono text-title-md text-success tabular-nums">
                  {completedCredits} / 18 ({semesterProgress}%)
                </p>
              </div>
              <div className="p-gutter-sm rounded bg-surface-container-high">
                <p className="font-body text-body-sm text-on-surface-variant">Rol en plataforma</p>
                <p className="font-title text-title-md text-on-surface">
                  {activeProfile.role === 'admin' ? 'Administrador' : 'Estudiante'}
                </p>
              </div>
              <div className="p-gutter-sm rounded bg-surface-container-high">
                <p className="font-body text-body-sm text-on-surface-variant">Promedio Evaluaciones</p>
                <p className="font-mono text-title-md text-on-surface tabular-nums">94 / 100</p>
              </div>
            </div>

            <div className="flex justify-end gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() => {
                  setActiveModal(null);
                  onLogout();
                }}
                className="px-gutter-md py-2 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-md hover:bg-surface-container-highest"
              >
                Cambiar de perfil
              </button>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container"
              >
                Listo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Preferencias de IA */}
      {activeModal === 'ai-prefs' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-aiprefs-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/80 p-gutter-md"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full max-w-lg rounded bg-surface-container border border-outline-variant shadow-2xl p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-gutter-md">
              <div>
                <h2 id="modal-aiprefs-title" className="font-headline text-headline-md text-on-surface">
                  Preferencias del Tutor IA
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Personaliza el comportamiento adaptativo de PROFEFLIX durante tus clases.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Cerrar preferencias"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface"
              >
                <Icon name="close" className="text-title-lg" />
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md">
              <label className="flex items-center justify-between p-gutter-sm rounded bg-surface-container-high cursor-pointer">
                <div>
                  <span className="block font-title text-title-md text-on-surface">
                    Sinopsis automáticas con PLN
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Resumir conceptos clave al finalizar cada segmento
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={aiPrefs.autoSynopsis}
                  onChange={(e) => setAiPrefs({ ...aiPrefs, autoSynopsis: e.target.checked })}
                  className="w-5 h-5 rounded accent-primary"
                />
              </label>

              <label className="flex items-center justify-between p-gutter-sm rounded bg-surface-container-high cursor-pointer">
                <div>
                  <span className="block font-title text-title-md text-on-surface">
                    Pistas socráticas en evaluaciones
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Mostrar retroalimentación guiada antes de revelar la solución
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={aiPrefs.socraticHints}
                  onChange={(e) => setAiPrefs({ ...aiPrefs, socraticHints: e.target.checked })}
                  className="w-5 h-5 rounded accent-primary"
                />
              </label>

              <div className="flex items-center justify-between p-gutter-sm rounded bg-surface-container-high">
                <span className="font-title text-title-md text-on-surface">
                  Nivel de dificultad adaptativa
                </span>
                <select
                  value={aiPrefs.adaptiveDifficulty}
                  onChange={(e) => setAiPrefs({ ...aiPrefs, adaptiveDifficulty: e.target.value })}
                  className="rounded bg-surface-container border border-outline-variant px-3 py-1.5 text-body-sm text-on-surface"
                >
                  <option>Inicial / Guiado</option>
                  <option>Intermedio / Avanzado</option>
                  <option>Investigación Doctoral</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-gutter-xs">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-gutter-lg py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container"
              >
                Guardar preferencias
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
