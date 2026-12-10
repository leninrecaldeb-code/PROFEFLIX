import React, { useState } from 'react';
import { AppRoute, UserProfile, UserRole } from '../types';
import { Icon } from '../components/Icon';
import { ResilientImage } from '../components/ResilientImage';

interface AccessProfilesPageProps {
  profiles: UserProfile[];
  onSelectProfile: (profile: UserProfile, targetRoute: AppRoute) => void;
  onAddProfile: (name: string, email: string, role: UserRole) => UserProfile;
}

export const AccessProfilesPage: React.FC<AccessProfilesPageProps> = ({
  profiles,
  onSelectProfile,
  onAddProfile,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<UserRole>('student');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('camila.rojas@maestria-ia.edu');
  const [password, setPassword] = useState('••••••••••••');
  const [resetNotice, setResetNotice] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newProfileName, setNewProfileName] = useState('');
  const [newProfileEmail, setNewProfileEmail] = useState('');
  const [newProfileRole, setNewProfileRole] = useState<UserRole>('student');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'register' && fullName.trim()) {
      const created = onAddProfile(fullName.trim(), email.trim(), role);
      onSelectProfile(created, role === 'admin' ? 'admin' : 'home');
      return;
    }

    const matched =
      profiles.find((p) => p.email.toLowerCase() === email.trim().toLowerCase()) ||
      profiles.find((p) => p.role === role) ||
      profiles[0];

    const effectiveProfile: UserProfile = {
      ...matched,
      role,
    };
    onSelectProfile(effectiveProfile, role === 'admin' ? 'admin' : 'home');
  };

  const handleCreateProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProfileName.trim()) return;
    const created = onAddProfile(
      newProfileName.trim(),
      newProfileEmail.trim() || `${newProfileName.trim().toLowerCase().replace(/\s+/g, '.')}@maestria-ia.edu`,
      newProfileRole
    );
    setShowAddModal(false);
    setNewProfileName('');
    setNewProfileEmail('');
    onSelectProfile(created, created.role === 'admin' ? 'admin' : 'home');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-ground text-on-surface">
      {/* Header limpio de Acceso */}
      <header className="h-16 bg-surface/95 border-b border-outline-variant px-gutter-md lg:px-gutter-xl flex items-center justify-between">
        <div className="flex items-center gap-gutter-sm px-1">
          <Icon name="play_circle" filled className="text-headline-lg text-primary" />
          <span className="font-display text-headline-md text-primary tracking-tight">PROFEFLIX</span>
        </div>
        <span className="font-label text-label-md text-on-surface-variant">
          Maestría en IA para la Educación
        </span>
      </header>

      {/* Contenido Principal */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-xl py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Columna Izquierda: Inicio de Sesión / Registro + Selector de Rol */}
        <section
          aria-label="Autenticación"
          className="lg:col-span-6 rounded bg-surface-container border border-outline-variant p-gutter-lg sm:p-gutter-xl shadow-2xl flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-on-surface text-balance">
              Bienvenido a tu Aula Virtual
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Inicia sesión o crea tu cuenta para continuar con tus módulos de Maestría.
            </p>
          </div>

          {/* Tabs Iniciar sesión / Registrarse */}
          <div
            role="tablist"
            aria-label="Modo de acceso"
            className="grid grid-cols-2 gap-gutter-xs p-1 rounded bg-surface-container-high border border-outline-variant"
          >
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'login'}
              onClick={() => setAuthMode('login')}
              className={`py-2 rounded font-label text-label-md transition-colors duration-state-change ${
                authMode === 'login'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'register'}
              onClick={() => setAuthMode('register')}
              className={`py-2 rounded font-label text-label-md transition-colors duration-state-change ${
                authMode === 'register'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Registrarse
            </button>
          </div>

          {/* Selector de Rol (Estudiante / Administrador) */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface">Selecciona tu rol</span>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                aria-pressed={role === 'student'}
                onClick={() => setRole('student')}
                className={`p-gutter-sm rounded bg-surface-container-high flex items-center justify-center gap-gutter-sm transition-colors duration-state-change ${
                  role === 'student'
                    ? 'border-2 border-primary text-on-surface'
                    : 'border border-outline-variant text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Icon
                  name="school"
                  className={`text-title-lg ${role === 'student' ? 'text-primary' : ''}`}
                />
                <span className="font-label text-label-lg">Estudiante</span>
              </button>

              <button
                type="button"
                aria-pressed={role === 'admin'}
                onClick={() => setRole('admin')}
                className={`p-gutter-sm rounded bg-surface-container-high flex items-center justify-center gap-gutter-sm transition-colors duration-state-change ${
                  role === 'admin'
                    ? 'border-2 border-primary text-on-surface'
                    : 'border border-outline-variant text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Icon
                  name="admin_panel_settings"
                  className={`text-title-lg ${role === 'admin' ? 'text-primary' : ''}`}
                />
                <span className="font-label text-label-lg">Administrador</span>
              </button>
            </div>
          </div>

          {/* Formulario */}
          <form onSubmit={handleFormSubmit} className="flex flex-col gap-gutter-md">
            {authMode === 'register' && (
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="auth-name" className="font-label text-label-md text-on-surface">
                  Nombre completo
                </label>
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ej. Camila Rojas"
                  className="w-full rounded bg-surface-container-high border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-0"
                />
              </div>
            )}

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="auth-email" className="font-label text-label-md text-on-surface">
                Correo institucional
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded bg-surface-container-high border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-0"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <label htmlFor="auth-password" className="font-label text-label-md text-on-surface">
                  Contraseña
                </label>
                <button
                  type="button"
                  onClick={() => setResetNotice(true)}
                  className="font-body text-body-sm text-on-surface-variant hover:text-on-surface"
                >
                  ¿Olvidaste tu clave?
                </button>
              </div>
              <input
                id="auth-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded bg-surface-container-high border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-0"
              />
            </div>

            {resetNotice && (
              <div
                role="status"
                className="p-gutter-sm rounded bg-success-container border border-success/40 text-on-success-container font-body text-body-sm"
              >
                Se ha enviado un enlace de recuperación a {email || 'tu correo institucional'}.
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface transition-colors duration-state-change"
            >
              <span>
                {authMode === 'register'
                  ? 'Crear cuenta y entrar'
                  : role === 'admin'
                    ? 'Ingresar al Panel Admin'
                    : 'Ingresar al Aula Virtual'}
              </span>
            </button>
          </form>
        </section>

        {/* Columna Derecha: Perfiles Visuales estilo Streaming */}
        <section aria-label="Selector de perfiles visuales" className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              ¿Quién está aprendiendo hoy?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Acceso rápido por perfil visual según tu rol en la plataforma.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md items-stretch">
            {profiles.map((profile, idx) => {
              const isHighlighted = idx === 0;
              return (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() =>
                    onSelectProfile(profile, profile.role === 'admin' ? 'admin' : 'home')
                  }
                  className={`group h-full rounded bg-surface-container p-gutter-md flex flex-col items-center text-center gap-gutter-sm hover:scale-[1.03] transition-all duration-card-hover ${
                    isHighlighted
                      ? 'border-2 border-primary'
                      : 'border border-outline-variant hover:border-primary/60'
                  }`}
                >
                  {profile.avatarUrl ? (
                    <ResilientImage
                      src={profile.avatarUrl}
                      alt={profile.name}
                      className="w-20 h-20 rounded object-cover"
                      fallbackIcon="person"
                    />
                  ) : (
                    <div
                      className={`w-20 h-20 rounded flex items-center justify-center ${
                        profile.role === 'admin'
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-surface-container-high text-on-surface'
                      }`}
                    >
                      <Icon
                        name={profile.role === 'admin' ? 'admin_panel_settings' : 'person'}
                        className="text-display-lg"
                      />
                    </div>
                  )}
                  <div className="flex flex-col items-center gap-gutter-xs">
                    <span className="font-title text-title-md text-on-surface">
                      {profile.name}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-label text-label-md ${
                        isHighlighted
                          ? 'bg-primary text-on-primary'
                          : profile.role === 'admin'
                            ? 'bg-primary-container text-on-primary-container'
                            : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {profile.role === 'admin' ? 'Administrador' : 'Estudiante'}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Botón Crear Perfil */}
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="group h-full rounded bg-surface-container border border-dashed border-outline p-gutter-md flex flex-col items-center justify-center text-center gap-gutter-sm hover:border-on-surface transition-colors duration-state-change min-h-[164px]"
            >
              <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center">
                <Icon
                  name="add"
                  className="text-headline-lg text-on-surface-variant group-hover:text-on-surface"
                />
              </div>
              <span className="font-label text-label-lg text-on-surface-variant group-hover:text-on-surface">
                Agregar perfil
              </span>
            </button>
          </div>
        </section>
      </main>

      {/* Modal Agregar Perfil */}
      {showAddModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-profile-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/80 p-gutter-md"
          onClick={() => setShowAddModal(false)}
        >
          <form
            onSubmit={handleCreateProfileSubmit}
            className="w-full max-w-md rounded bg-surface-container border border-outline-variant shadow-2xl p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 id="add-profile-title" className="font-headline text-headline-md text-on-surface">
                Nuevo perfil en PROFEFLIX
              </h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Cerrar modal"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container-high text-on-surface"
              >
                <Icon name="close" className="text-title-md" />
              </button>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="new-prof-name" className="font-label text-label-md text-on-surface">
                Nombre completo
              </label>
              <input
                id="new-prof-name"
                type="text"
                required
                value={newProfileName}
                onChange={(e) => setNewProfileName(e.target.value)}
                placeholder="Ej. Valeria Gómez"
                className="w-full rounded bg-surface-container-high border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="new-prof-email" className="font-label text-label-md text-on-surface">
                Correo institucional
              </label>
              <input
                id="new-prof-email"
                type="email"
                value={newProfileEmail}
                onChange={(e) => setNewProfileEmail(e.target.value)}
                placeholder="valeria.gomez@maestria-ia.edu"
                className="w-full rounded bg-surface-container-high border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">Rol asignado</span>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setNewProfileRole('student')}
                  className={`py-2 rounded font-label text-label-md border ${
                    newProfileRole === 'student'
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-high text-on-surface-variant border-outline-variant'
                  }`}
                >
                  Estudiante
                </button>
                <button
                  type="button"
                  onClick={() => setNewProfileRole('admin')}
                  className={`py-2 rounded font-label text-label-md border ${
                    newProfileRole === 'admin'
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-high text-on-surface-variant border-outline-variant'
                  }`}
                >
                  Administrador
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-gutter-md py-2 rounded bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label text-label-md"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-gutter-lg py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-md"
              >
                Crear e ingresar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
