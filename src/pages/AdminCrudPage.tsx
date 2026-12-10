import React, { useMemo, useState } from 'react';
import {
  CrudCourse,
  CrudEntityType,
  CrudModule,
  CrudUser,
  CrudVideo,
} from '../types';
import { Icon } from '../components/Icon';

interface AdminCrudPageProps {
  courses: CrudCourse[];
  modules: CrudModule[];
  videos: CrudVideo[];
  users: CrudUser[];
  searchQuery: string;
  onSaveCourse: (item: CrudCourse) => void;
  onDeleteCourse: (id: string) => void;
  onSaveModule: (item: CrudModule) => void;
  onDeleteModule: (id: string) => void;
  onSaveVideo: (item: CrudVideo) => void;
  onDeleteVideo: (id: string) => void;
  onSaveUser: (item: CrudUser) => void;
  onDeleteUser: (id: string) => void;
}

export const AdminCrudPage: React.FC<AdminCrudPageProps> = ({
  courses,
  modules,
  videos,
  users,
  searchQuery,
  onSaveCourse,
  onDeleteCourse,
  onSaveModule,
  onDeleteModule,
  onSaveVideo,
  onDeleteVideo,
  onSaveUser,
  onDeleteUser,
}) => {
  const [activeTab, setActiveTab] = useState<CrudEntityType>('courses');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form fields for modal
  const [field1, setField1] = useState('');
  const [field2, setField2] = useState('');
  const [field3, setField3] = useState('');
  const [field4, setField4] = useState('');

  const q = searchQuery.trim().toLowerCase();

  const filteredCourses = useMemo(
    () =>
      courses.filter(
        (c) =>
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.modulesSummary.toLowerCase().includes(q) ||
          c.status.toLowerCase().includes(q)
      ),
    [courses, q]
  );

  const filteredModules = useMemo(
    () =>
      modules.filter(
        (m) =>
          !q ||
          m.title.toLowerCase().includes(q) ||
          m.courseName.toLowerCase().includes(q)
      ),
    [modules, q]
  );

  const filteredVideos = useMemo(
    () =>
      videos.filter(
        (v) =>
          !q ||
          v.title.toLowerCase().includes(q) ||
          v.moduleName.toLowerCase().includes(q)
      ),
    [videos, q]
  );

  const filteredUsers = useMemo(
    () =>
      users.filter(
        (u) =>
          !q ||
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.role.toLowerCase().includes(q)
      ),
    [users, q]
  );

  const openCreateModal = () => {
    setEditingId(null);
    if (activeTab === 'courses') {
      setField1('');
      setField2('4 módulos • 12 videos');
      setField3('0% • 0 h');
      setField4('Publicado');
    } else if (activeTab === 'modules') {
      setField1('');
      setField2('Procesamiento del Lenguaje Natural (PLN)');
      setField3('4 lecciones');
      setField4('Publicado');
    } else if (activeTab === 'videos') {
      setField1('');
      setField2('Módulo 4: Microservicios y Docker');
      setField3('18:00');
      setField4('Publicado');
    } else {
      setField1('');
      setField2('');
      setField3('Estudiante');
      setField4('Activo');
    }
    setModalOpen(true);
  };

  const openEditCourse = (c: CrudCourse) => {
    setEditingId(c.id);
    setField1(c.title);
    setField2(c.modulesSummary);
    setField3(c.viewsSummary);
    setField4(c.status);
    setModalOpen(true);
  };

  const openEditModule = (m: CrudModule) => {
    setEditingId(m.id);
    setField1(m.title);
    setField2(m.courseName);
    setField3(m.lessonsCount);
    setField4(m.status);
    setModalOpen(true);
  };

  const openEditVideo = (v: CrudVideo) => {
    setEditingId(v.id);
    setField1(v.title);
    setField2(v.moduleName);
    setField3(v.duration);
    setField4(v.status);
    setModalOpen(true);
  };

  const openEditUser = (u: CrudUser) => {
    setEditingId(u.id);
    setField1(u.name);
    setField2(u.email);
    setField3(u.role);
    setField4(u.status);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!field1.trim()) return;

    const id = editingId || `${activeTab}-${Date.now()}`;

    if (activeTab === 'courses') {
      onSaveCourse({
        id,
        title: field1.trim(),
        modulesSummary: field2.trim() || '4 módulos • 12 videos',
        viewsSummary: field3.trim() || '75% • 95 h',
        status: field4 === 'En revisión' ? 'En revisión' : 'Publicado',
      });
    } else if (activeTab === 'modules') {
      onSaveModule({
        id,
        title: field1.trim(),
        courseName: field2.trim() || 'Curso general',
        lessonsCount: field3.trim() || '4 lecciones',
        completionRate: '80%',
        status: field4 === 'En revisión' ? 'En revisión' : 'Publicado',
      });
    } else if (activeTab === 'videos') {
      onSaveVideo({
        id,
        title: field1.trim(),
        moduleName: field2.trim() || 'Módulo principal',
        duration: field3.trim() || '15:00',
        retention: '85% • 64 h',
        status: field4 === 'En revisión' ? 'En revisión' : 'Publicado',
      });
    } else {
      onSaveUser({
        id,
        name: field1.trim(),
        email: field2.trim() || `${field1.trim().toLowerCase().replace(/\s+/g, '.')}@maestria-ia.edu`,
        role: field3 === 'Administrador' ? 'Administrador' : 'Estudiante',
        progress: field3 === 'Administrador' ? 'Docente Titular' : '0% (0/18 cr.)',
        status: field4 === 'Pendiente' ? 'Pendiente' : 'Activo',
      });
    }
    setModalOpen(false);
  };

  const studentCount = users.filter((u) => u.role === 'Estudiante').length;
  const adminCount = users.filter((u) => u.role === 'Administrador').length;

  return (
    <div className="px-gutter-md sm:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-lg">
      {/* Encabezado y Botón Crear */}
      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-on-surface text-balance">
            Administración de Plataforma (CRUD)
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant">
            Gestiona usuarios, cursos, módulos y videos junto con su retención estudiantil
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-state-change"
        >
          <Icon name="add" className="text-title-lg" />
          <span>Nuevo registro</span>
        </button>
      </section>

      {/* Resumen de Entidades y Visualización Estudiantil */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <article className="rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface-variant">
            Usuarios Activos
          </span>
          <span className="font-headline text-headline-lg text-on-surface tabular-nums">
            {74 + users.length}
          </span>
          <span className="font-body text-body-sm text-success tabular-nums">
            {71 + studentCount} estudiantes • {3 + adminCount} admin
          </span>
        </article>
        <article className="rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface-variant">
            Cursos Publicados
          </span>
          <span className="font-headline text-headline-lg text-on-surface tabular-nums">
            {8 + courses.length}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {44 + modules.length} módulos totales
          </span>
        </article>
        <article className="rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface-variant">
            Videos en Catálogo
          </span>
          <span className="font-headline text-headline-lg text-on-surface tabular-nums">
            {180 + videos.length}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            1,428 h reproducidas
          </span>
        </article>
        <article className="rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface-variant">
            Retención Promedio
          </span>
          <span className="font-headline text-headline-lg text-success tabular-nums">81.4%</span>
          <span className="font-body text-body-sm text-on-surface-variant">
            Por video completado
          </span>
        </article>
      </section>

      {/* Pestañas CRUD: Cursos, Módulos, Videos, Usuarios */}
      <section className="rounded bg-surface-container border border-outline-variant overflow-hidden flex flex-col">
        <div
          role="tablist"
          aria-label="Entidades CRUD"
          className="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm bg-surface-container-high border-b border-outline-variant"
        >
          <div className="flex flex-wrap items-center gap-gutter-xs">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'courses'}
              onClick={() => setActiveTab('courses')}
              className={`px-gutter-md py-2 rounded font-label text-label-md tabular-nums transition-colors ${
                activeTab === 'courses'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Cursos ({courses.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'modules'}
              onClick={() => setActiveTab('modules')}
              className={`px-gutter-md py-2 rounded font-label text-label-md tabular-nums transition-colors ${
                activeTab === 'modules'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Módulos ({modules.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'videos'}
              onClick={() => setActiveTab('videos')}
              className={`px-gutter-md py-2 rounded font-label text-label-md tabular-nums transition-colors ${
                activeTab === 'videos'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Videos ({videos.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'users'}
              onClick={() => setActiveTab('users')}
              className={`px-gutter-md py-2 rounded font-label text-label-md tabular-nums transition-colors ${
                activeTab === 'users'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Usuarios ({users.length})
            </button>
          </div>
        </div>

        {/* Tabla Responsiva CRUD */}
        <div className="overflow-x-auto">
          {activeTab === 'courses' && (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant text-on-surface-variant">
                  <th className="py-3 px-gutter-md font-label text-label-md">Curso / Recurso</th>
                  <th className="py-3 px-gutter-md font-label text-label-md">Módulos / Videos</th>
                  <th className="py-3 px-gutter-md font-label text-label-md">Visualización</th>
                  <th className="py-3 px-gutter-md font-label text-label-md">Estado</th>
                  <th className="py-3 px-gutter-md font-label text-label-md text-right">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filteredCourses.map((c) => (
                  <tr key={c.id} className="hover:bg-surface-container-high/50">
                    <td className="py-3 px-gutter-md">
                      <span className="font-title text-title-md text-on-surface">{c.title}</span>
                    </td>
                    <td className="py-3 px-gutter-md font-body text-body-sm text-on-surface-variant tabular-nums">
                      {c.modulesSummary}
                    </td>
                    <td className="py-3 px-gutter-md font-mono text-mono-sm text-success tabular-nums">
                      {c.viewsSummary}
                    </td>
                    <td className="py-3 px-gutter-md">
                      <span
                        className={`px-2 py-0.5 rounded font-label text-label-md ${
                          c.status === 'Publicado'
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-primary-container text-on-primary-container'
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 px-gutter-md text-right">
                      <div className="inline-flex items-center gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => openEditCourse(c)}
                          aria-label={`Editar ${c.title}`}
                          className="p-1.5 rounded bg-surface-container-high hover:bg-surface-container-highest text-on-surface"
                        >
                          <Icon name="edit" className="text-title-md" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteCourse(c.id)}
                          aria-label={`Eliminar ${c.title}`}
                          className="p-1.5 rounded bg-surface-container-high hover:bg-primary text-on-surface"
                        >
                          <Icon name="delete" className="text-title-md" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'modules' && (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant text-on-surface-variant">
                  <th className="py-3 px-gutter-md font-label text-label-md">Módulo</th>
                  <th className="py-3 px-gutter-md font-label text-label-md">Curso asociado</th>
                  <th className="py-3 px-gutter-md font-label text-label-md">Lecciones / Avance</th>
                  <th className="py-3 px-gutter-md font-label text-label-md">Estado</th>
                  <th className="py-3 px-gutter-md font-label text-label-md text-right">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filteredModules.map((m) => (
                  <tr key={m.id} className="hover:bg-surface-container-high/50">
                    <td className="py-3 px-gutter-md font-title text-title-md text-on-surface">
                      {m.title}
                    </td>
                    <td className="py-3 px-gutter-md font-body text-body-sm text-on-surface-variant">
                      {m.courseName}
                    </td>
                    <td className="py-3 px-gutter-md font-mono text-mono-sm text-on-surface tabular-nums">
                      {m.lessonsCount} • {m.completionRate}
                    </td>
                    <td className="py-3 px-gutter-md">
                      <span
                        className={`px-2 py-0.5 rounded font-label text-label-md ${
                          m.status === 'Publicado'
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-primary-container text-on-primary-container'
                        }`}
                      >
                        {m.status}
                      </span>
                    </td>
                    <td className="py-3 px-gutter-md text-right">
                      <div className="inline-flex items-center gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => openEditModule(m)}
                          aria-label={`Editar ${m.title}`}
                          className="p-1.5 rounded bg-surface-container-high hover:bg-surface-container-highest text-on-surface"
                        >
                          <Icon name="edit" className="text-title-md" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteModule(m.id)}
                          aria-label={`Eliminar ${m.title}`}
                          className="p-1.5 rounded bg-surface-container-high hover:bg-primary text-on-surface"
                        >
                          <Icon name="delete" className="text-title-md" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'videos' && (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant text-on-surface-variant">
                  <th className="py-3 px-gutter-md font-label text-label-md">Título del Video</th>
                  <th className="py-3 px-gutter-md font-label text-label-md">Módulo</th>
                  <th className="py-3 px-gutter-md font-label text-label-md">Duración / Retención</th>
                  <th className="py-3 px-gutter-md font-label text-label-md">Estado</th>
                  <th className="py-3 px-gutter-md font-label text-label-md text-right">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filteredVideos.map((v) => (
                  <tr key={v.id} className="hover:bg-surface-container-high/50">
                    <td className="py-3 px-gutter-md font-title text-title-md text-on-surface">
                      {v.title}
                    </td>
                    <td className="py-3 px-gutter-md font-body text-body-sm text-on-surface-variant">
                      {v.moduleName}
                    </td>
                    <td className="py-3 px-gutter-md font-mono text-mono-sm text-on-surface tabular-nums">
                      {v.duration} • {v.retention}
                    </td>
                    <td className="py-3 px-gutter-md">
                      <span
                        className={`px-2 py-0.5 rounded font-label text-label-md ${
                          v.status === 'Publicado'
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-primary-container text-on-primary-container'
                        }`}
                      >
                        {v.status}
                      </span>
                    </td>
                    <td className="py-3 px-gutter-md text-right">
                      <div className="inline-flex items-center gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => openEditVideo(v)}
                          aria-label={`Editar ${v.title}`}
                          className="p-1.5 rounded bg-surface-container-high hover:bg-surface-container-highest text-on-surface"
                        >
                          <Icon name="edit" className="text-title-md" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteVideo(v.id)}
                          aria-label={`Eliminar ${v.title}`}
                          className="p-1.5 rounded bg-surface-container-high hover:bg-primary text-on-surface"
                        >
                          <Icon name="delete" className="text-title-md" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'users' && (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant text-on-surface-variant">
                  <th className="py-3 px-gutter-md font-label text-label-md">Nombre</th>
                  <th className="py-3 px-gutter-md font-label text-label-md">Correo</th>
                  <th className="py-3 px-gutter-md font-label text-label-md">Rol / Avance</th>
                  <th className="py-3 px-gutter-md font-label text-label-md">Estado</th>
                  <th className="py-3 px-gutter-md font-label text-label-md text-right">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-surface-container-high/50">
                    <td className="py-3 px-gutter-md font-title text-title-md text-on-surface">
                      {u.name}
                    </td>
                    <td className="py-3 px-gutter-md font-body text-body-sm text-on-surface-variant">
                      {u.email}
                    </td>
                    <td className="py-3 px-gutter-md font-mono text-mono-sm text-on-surface tabular-nums">
                      {u.role} • {u.progress}
                    </td>
                    <td className="py-3 px-gutter-md">
                      <span
                        className={`px-2 py-0.5 rounded font-label text-label-md ${
                          u.status === 'Activo'
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-primary-container text-on-primary-container'
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="py-3 px-gutter-md text-right">
                      <div className="inline-flex items-center gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => openEditUser(u)}
                          aria-label={`Editar ${u.name}`}
                          className="p-1.5 rounded bg-surface-container-high hover:bg-surface-container-highest text-on-surface"
                        >
                          <Icon name="edit" className="text-title-md" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteUser(u.id)}
                          aria-label={`Eliminar ${u.name}`}
                          className="p-1.5 rounded bg-surface-container-high hover:bg-primary text-on-surface"
                        >
                          <Icon name="delete" className="text-title-md" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      {/* Modal Crear / Editar Registro CRUD */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="crud-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/80 p-gutter-md"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg rounded bg-surface-container border border-outline-variant shadow-2xl p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 id="crud-modal-title" className="font-headline text-headline-md text-on-surface">
                {editingId ? 'Editar registro' : 'Nuevo registro'} (
                {activeTab === 'courses'
                  ? 'Curso'
                  : activeTab === 'modules'
                    ? 'Módulo'
                    : activeTab === 'videos'
                      ? 'Video'
                      : 'Usuario'}
                )
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Cerrar modal"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container-high text-on-surface"
              >
                <Icon name="close" className="text-title-md" />
              </button>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-on-surface">
                {activeTab === 'users' ? 'Nombre completo' : 'Título'}
              </label>
              <input
                type="text"
                required
                value={field1}
                onChange={(e) => setField1(e.target.value)}
                className="w-full rounded bg-surface-container-high border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-on-surface">
                {activeTab === 'courses'
                  ? 'Módulos / Videos'
                  : activeTab === 'modules'
                    ? 'Curso asociado'
                    : activeTab === 'videos'
                      ? 'Módulo asociado'
                      : 'Correo institucional'}
              </label>
              <input
                type="text"
                value={field2}
                onChange={(e) => setField2(e.target.value)}
                className="w-full rounded bg-surface-container-high border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-md text-on-surface">
                  {activeTab === 'courses'
                    ? 'Visualización'
                    : activeTab === 'modules'
                      ? 'Cantidad de lecciones'
                      : activeTab === 'videos'
                        ? 'Duración'
                        : 'Rol'}
                </label>
                {activeTab === 'users' ? (
                  <select
                    value={field3}
                    onChange={(e) => setField3(e.target.value)}
                    className="w-full rounded bg-surface-container-high border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface"
                  >
                    <option value="Estudiante">Estudiante</option>
                    <option value="Administrador">Administrador</option>
                  </select>
                ) : (
                  <input
                    type="text"
                    value={field3}
                    onChange={(e) => setField3(e.target.value)}
                    className="w-full rounded bg-surface-container-high border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                  />
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-md text-on-surface">Estado</label>
                <select
                  value={field4}
                  onChange={(e) => setField4(e.target.value)}
                  className="w-full rounded bg-surface-container-high border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface"
                >
                  {activeTab === 'users' ? (
                    <>
                      <option value="Activo">Activo</option>
                      <option value="Pendiente">Pendiente</option>
                    </>
                  ) : (
                    <>
                      <option value="Publicado">Publicado</option>
                      <option value="En revisión">En revisión</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-gutter-md py-2 rounded bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label text-label-md"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-gutter-lg py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-md"
              >
                Guardar cambios
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
