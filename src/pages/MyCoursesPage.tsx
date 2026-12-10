import React, { useMemo, useState } from 'react';
import { AppRoute, CourseItem } from '../types';
import { Icon } from '../components/Icon';
import { ResilientImage } from '../components/ResilientImage';

interface MyCoursesPageProps {
  courses: CourseItem[];
  searchQuery: string;
  onOpenCourse: (course: CourseItem) => void;
  onNavigate: (route: AppRoute) => void;
  semesterProgress: number;
  completedCredits: number;
}

export const MyCoursesPage: React.FC<MyCoursesPageProps> = ({
  courses,
  searchQuery,
  onOpenCourse,
  onNavigate,
  semesterProgress,
  completedCredits,
}) => {
  const [filter, setFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const enrolledCourses = useMemo(() => {
    const enrolledIds = new Set([
      'curso-pln',
      'curso-docker',
      'curso-transformers',
      'curso-neurociencia',
      'curso-evaluacion',
      'curso-etica',
      'microcurso-pc',
    ]);
    return courses.filter((c) => enrolledIds.has(c.id));
  }, [courses]);

  const counts = useMemo(() => {
    const inProgress = enrolledCourses.filter((c) => c.status === 'in-progress').length;
    const completed = enrolledCourses.filter((c) => c.status === 'completed').length;
    return { all: enrolledCourses.length, inProgress, completed };
  }, [enrolledCourses]);

  const visibleCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrolledCourses.filter((c) => {
      const matchesTab = filter === 'all' || c.status === filter;
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [enrolledCourses, filter, searchQuery]);

  return (
    <div className="px-gutter-md sm:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-xl">
      {/* Encabezado de Página */}
      <section className="flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-on-surface text-balance">
              Mis Cursos y Progreso IA
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Seguimiento adaptativo de tu Maestría en Inteligencia Artificial para la Educación
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('player')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface transition-colors duration-state-change"
          >
            <Icon name="play_arrow" filled className="text-title-lg" />
            <span>Reanudar última lección</span>
          </button>
        </div>
      </section>

      {/* Resumen de Progreso IA (3 KPI Cards) */}
      <section aria-label="Métricas de progreso académico" className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
        <article className="h-full rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-on-surface-variant">
              Progreso Global de Maestría
            </span>
            <Icon name="trending_up" className="text-title-lg text-success" />
          </div>
          <div className="flex items-baseline gap-gutter-sm">
            <span className="font-headline text-headline-lg text-success tabular-nums">
              {semesterProgress}%
            </span>
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              {completedCredits} / 18 créditos
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
            <div
              className="h-full rounded-full bg-success transition-all duration-surface-enter"
              style={{ width: `${semesterProgress}%` }}
            />
          </div>
        </article>

        <article className="h-full rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-on-surface-variant">
              Racha de Estudio Activa
            </span>
            <Icon name="local_fire_department" className="text-title-lg text-primary" />
          </div>
          <div className="flex items-baseline gap-gutter-sm">
            <span className="font-headline text-headline-lg text-on-surface tabular-nums">
              12 días
            </span>
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              +3.5 h esta semana
            </span>
          </div>
          <span className="self-start inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-success-container text-on-success-container border border-success/40 font-label text-label-md">
            <Icon name="check_circle" className="text-body-md" />
            <span>Ritmo óptimo</span>
          </span>
        </article>

        <article className="h-full rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-on-surface-variant">
              Dominio en PLN y LLMs
            </span>
            <Icon name="psychology" className="text-title-lg text-success" />
          </div>
          <div className="flex items-baseline gap-gutter-sm">
            <span className="font-headline text-headline-lg text-success tabular-nums">94%</span>
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              8 / 8 evaluaciones IA
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant text-balance">
            Desempeño destacado en tokenización y ajuste fino.
          </p>
        </article>
      </section>

      {/* Filtros + Grilla de Cursos Inscritos */}
      <section aria-labelledby="enrolled-courses-title" className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <h2 id="enrolled-courses-title" className="font-headline text-headline-md text-on-surface">
            Cursos inscritos
          </h2>

          {/* Tabs de Filtro */}
          <div
            role="tablist"
            aria-label="Filtrar cursos por estado"
            className="inline-flex items-center gap-gutter-xs p-1 rounded bg-surface-container border border-outline-variant"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-gutter-md py-1.5 rounded font-label text-label-md tabular-nums transition-colors duration-state-change ${
                filter === 'all'
                  ? 'bg-surface-container-high text-on-surface'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Todos ({counts.all})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'in-progress'}
              onClick={() => setFilter('in-progress')}
              className={`px-gutter-md py-1.5 rounded font-label text-label-md tabular-nums transition-colors duration-state-change ${
                filter === 'in-progress'
                  ? 'bg-surface-container-high text-on-surface'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              En progreso ({counts.inProgress})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'completed'}
              onClick={() => setFilter('completed')}
              className={`px-gutter-md py-1.5 rounded font-label text-label-md tabular-nums transition-colors duration-state-change ${
                filter === 'completed'
                  ? 'bg-surface-container-high text-on-surface'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Completados ({counts.completed})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter-md items-stretch">
          {visibleCourses.map((course) => {
            const isCompleted = course.status === 'completed';
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => onOpenCourse(course)}
                className="group h-full text-left rounded bg-surface-container border border-outline-variant overflow-hidden flex flex-col hover:scale-[1.03] hover:border-primary/60 card-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all duration-card-hover ease-card-hover"
              >
                <div className="relative aspect-video w-full bg-surface-container-high overflow-hidden">
                  <ResilientImage
                    src={course.imageUrl}
                    alt={course.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={course.title}
                  />
                  {isCompleted ? (
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-success-container text-on-success-container border border-success/40 font-label text-label-md">
                      Completado
                    </div>
                  ) : (
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-surface/90 text-on-surface font-mono text-mono-sm tabular-nums">
                      {course.progress}%
                    </div>
                  )}
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-surface-container-highest">
                    <div
                      className={`h-full ${isCompleted ? 'bg-success' : 'bg-primary'}`}
                      style={{ width: `${isCompleted ? 100 : course.progress}%` }}
                    />
                  </div>
                </div>
                <div className="p-gutter-md flex flex-col justify-between gap-gutter-sm flex-1">
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-md text-on-surface text-balance group-hover:text-primary transition-colors duration-state-change">
                      {course.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {course.remainingLabel}
                    </p>
                  </div>
                  <div className="pt-gutter-xs border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                    {isCompleted ? (
                      <>
                        <span className="font-body text-body-sm text-success">
                          Certificado emitido
                        </span>
                        <span className="font-label text-label-md text-on-surface-variant">
                          Repasar
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          Siguiente: {course.nextLabel}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-primary text-on-primary font-label text-label-md">
                          Continuar
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Ruta de Aprendizaje Recomendada por IA */}
      <section aria-labelledby="ai-roadmap-title" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <h2 id="ai-roadmap-title" className="font-headline text-headline-md text-on-surface">
            Próximos hitos recomendados por IA
          </h2>
          <span className="font-body text-body-sm text-on-surface-variant">Actualizado hoy</span>
        </div>

        <div className="rounded bg-surface-container border border-outline-variant divide-y divide-outline-variant">
          <button
            type="button"
            onClick={() => onNavigate('player')}
            className="w-full text-left p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md hover:bg-surface-container-high/50 transition-colors"
          >
            <div className="flex items-center gap-gutter-md">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary font-mono text-mono-sm tabular-nums">
                1
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">
                  Completar Lección 4: Microservicios y Docker
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Taller 4 • 18 min estimados para desbloquear el laboratorio
                </span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded bg-primary-container text-on-primary-container font-mono text-mono-sm tabular-nums">
              65% completado
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="w-full text-left p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md hover:bg-surface-container-high/50 transition-colors"
          >
            <div className="flex items-center gap-gutter-md">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant font-mono text-mono-sm tabular-nums">
                2
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">
                  Evaluación IA: Ajuste Fino de LLMs Educativos
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Entrega recomendada: Jueves 20:00
                </span>
              </div>
            </div>
            <span className="font-label text-label-md text-on-surface-variant">Pendiente</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('calendar')}
            className="w-full text-left p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md hover:bg-surface-container-high/50 transition-colors"
          >
            <div className="flex items-center gap-gutter-md">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant font-mono text-mono-sm tabular-nums">
                3
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">
                  Seminario en Vivo: Neurociencia y Retroalimentación Adaptativa
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Viernes 19:00 • Transmisión interactiva
                </span>
              </div>
            </div>
            <span className="font-label text-label-md text-success">Cupo confirmado</span>
          </button>
        </div>
      </section>
    </div>
  );
};
