import React, { useMemo, useState } from 'react';
import { AppRoute, CourseItem } from '../types';
import { IMAGES } from '../data/mockData';
import { Icon } from '../components/Icon';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  courses: CourseItem[];
  searchQuery: string;
  onClearSearch: () => void;
  onOpenCourse: (course: CourseItem) => void;
  onNavigate: (route: AppRoute) => void;
  lesson4Progress: number;
}

const CATEGORIES = [
  'Todas',
  'PLN & LLMs',
  'Microservicios',
  'Neurociencia',
  'Ética IA',
  'Soporte Técnico',
] as const;

export const HomePage: React.FC<HomePageProps> = ({
  courses,
  searchQuery,
  onClearSearch,
  onOpenCourse,
  onNavigate,
  lesson4Progress,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [temarioOpen, setTemarioOpen] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesFilter = (c: CourseItem) => {
    const matchesCat = selectedCategory === 'Todas' || c.category === selectedCategory;
    const matchesQuery =
      !normalizedQuery ||
      c.title.toLowerCase().includes(normalizedQuery) ||
      c.subtitle.toLowerCase().includes(normalizedQuery) ||
      c.category.toLowerCase().includes(normalizedQuery) ||
      c.description.toLowerCase().includes(normalizedQuery);
    return matchesCat && matchesQuery;
  };

  const continueCourses = useMemo(() => {
    const list = courses.filter((c) => c.featuredInContinue && matchesFilter(c));
    return list;
  }, [courses, selectedCategory, normalizedQuery]);

  const recommendedCourses = useMemo(() => {
    return courses.filter(
      (c) => (c.featuredInRecommended || c.id === 'microcurso-pc') && matchesFilter(c)
    );
  }, [courses, selectedCategory, normalizedQuery]);

  const allFiltered = useMemo(() => courses.filter(matchesFilter), [
    courses,
    selectedCategory,
    normalizedQuery,
  ]);

  return (
    <div className="flex flex-col gap-section pb-gutter-xl">
      {/* 2. Sección Hero (Banner Principal Dinámico 16:9) */}
      <section aria-label="Clase destacada en vivo" className="relative w-full overflow-hidden bg-surface-ground">
        <div className="relative w-full min-h-[500px] lg:aspect-video lg:max-h-[580px] flex items-end lg:items-center">
          <ResilientImage
            src={IMAGES.heroPlnBanner}
            alt="Visualización inmersiva de Procesamiento del Lenguaje Natural y aulas virtuales inteligentes"
            className="absolute inset-0 w-full h-full object-cover"
            fallbackIcon="auto_awesome"
          />
          <div className="absolute inset-0 hero-scrim-left" aria-hidden="true" />
          <div className="absolute inset-0 hero-scrim-bottom" aria-hidden="true" />

          {/* Contenido Hero */}
          <div className="relative z-10 w-full max-w-4xl px-gutter-md sm:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-md">
            {/* Contexto del Taller + Badges */}
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-primary text-on-primary font-label text-label-md uppercase tracking-wider"
              >
                TENDENCIA
              </span>

              <span
                role="status"
                className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-surface-container-high/90 border border-primary/50 text-on-surface font-label text-label-md uppercase tracking-wider"
              >
                <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
                EN VIVO
              </span>

              <span className="inline-flex items-center px-2.5 py-1 rounded bg-surface-container-high/90 border border-outline-variant text-on-surface-variant font-label text-label-md uppercase tracking-wider">
                MAESTRÍA EN IA
              </span>
            </div>

            <p className="font-label text-label-lg text-on-surface-variant">
              Taller 4: Desarrollo de Aula Virtual Inmersiva — Proyecto PROFEFLIX
            </p>

            {/* Título Hero */}
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Procesamiento del Lenguaje Natural (PLN) en la Educación: De la Teoría a la Automatización de Aulas Virtuales
            </h1>

            {/* Descripción corta asistida por PLN */}
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Aprende a automatizar la generación de sinopsis, etiquetas semánticas y retroalimentación adaptativa mediante modelos de lenguaje (LLMs) y neurociencia del aprendizaje inmersivo.
            </p>

            {/* Botones CTA Principales */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('player')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface shadow-xl transition-colors duration-state-change"
              >
                <Icon name="play_arrow" filled className="text-title-lg" />
                <span>Continuar viendo / Unirse a la clase en vivo</span>
              </button>

              <button
                type="button"
                onClick={() => setTemarioOpen(true)}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface-container-high/80 border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-container-highest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface transition-colors duration-state-change"
              >
                <Icon name="info" className="text-title-lg" />
                <span>Más información / Ver Temario</span>
              </button>
            </div>

            {/* Indicador de estado y barra de progreso roja */}
            <div className="max-w-lg pt-gutter-sm flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-sm text-on-surface">
                  Continuar Lección 4: Microservicios y Docker
                </span>
                <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                  {lesson4Progress}% completado
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-surface-enter"
                  style={{ width: `${lesson4Progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Filas de Cursos estilo Streaming */}
      <div className="px-gutter-md sm:px-gutter-xl flex flex-col gap-section">
        {/* Filtros por Asignatura */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div aria-label="Filtros por asignatura" className="flex flex-wrap items-center gap-gutter-sm">
            <span className="font-label text-label-md text-on-surface-variant pr-1">Asignatura:</span>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-gutter-md py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {normalizedQuery && (
            <div className="flex items-center gap-gutter-sm">
              <span className="font-body text-body-sm text-on-surface-variant">
                Resultados para &ldquo;{searchQuery}&rdquo; ({allFiltered.length})
              </span>
              <button
                type="button"
                onClick={onClearSearch}
                className="font-label text-label-md text-primary hover:underline"
              >
                Limpiar
              </button>
            </div>
          )}
        </div>

        {/* Estado vacío si filtro/búsqueda no coincide */}
        {allFiltered.length === 0 ? (
          <div className="rounded bg-surface-container border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <Icon name="search_off" className="text-display-lg text-on-surface-variant" />
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-on-surface">
                No encontramos cursos para tu búsqueda
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Prueba con términos como PLN, Docker, LLMs, Neurociencia o Mantenimiento PC.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todas');
                onClearSearch();
              }}
              className="px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container"
            >
              Mostrar todo el catálogo
            </button>
          </div>
        ) : (
          <>
            {/* Fila 1: Continuar viendo */}
            {continueCourses.length > 0 && (
              <section aria-labelledby="row-continue-title" className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-md">
                  <h2 id="row-continue-title" className="font-headline text-headline-md text-on-surface">
                    Continuar viendo
                  </h2>
                  <button
                    type="button"
                    onClick={() => onNavigate('my-courses')}
                    className="inline-flex items-center gap-1 text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change"
                  >
                    <span>Ver todos</span>
                    <Icon name="chevron_right" className="text-body-lg" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
                  {continueCourses.map((course) => {
                    const isCompleted = course.progress >= 90;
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
                          <div
                            className={`absolute top-2 right-2 px-2 py-0.5 rounded font-mono text-mono-sm tabular-nums ${
                              isCompleted
                                ? 'bg-success-container text-on-success-container border border-success/40'
                                : 'bg-surface/90 text-on-surface'
                            }`}
                          >
                            {course.progress}%
                          </div>
                          <div className="absolute bottom-0 inset-x-0 h-1 bg-surface-container-highest">
                            <div
                              className={`h-full ${isCompleted ? 'bg-success' : 'bg-primary'}`}
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                        </div>
                        <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
                          <div className="flex flex-col gap-gutter-xs">
                            <h3 className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors duration-state-change">
                              {course.title}
                            </h3>
                            <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                              {course.lessonLabel}
                            </p>
                          </div>
                          <p className="font-body text-body-md text-on-surface-variant">
                            {course.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Fila 2: Recomendados por IA para tu Maestría */}
            {recommendedCourses.length > 0 && (
              <section aria-labelledby="row-recommended-title" className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-md">
                  <h2 id="row-recommended-title" className="font-headline text-headline-md text-on-surface">
                    Recomendados por IA para tu Maestría
                  </h2>
                  <button
                    type="button"
                    onClick={() => onNavigate('quiz')}
                    className="inline-flex items-center gap-1 text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change"
                  >
                    <span>Explorar evaluaciones IA</span>
                    <Icon name="chevron_right" className="text-body-lg" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
                  {recommendedCourses.map((course) => (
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
                      </div>
                      <div className="p-gutter-md flex flex-col gap-gutter-sm flex-1">
                        <div className="flex items-center justify-between gap-gutter-sm">
                          {course.status === 'completed' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-success-container text-on-success-container border border-success/40 font-label text-label-md">
                              <Icon name="check_circle" className="text-body-md" />
                              <span>Completado</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-success-container text-on-success-container border border-success/40 font-label text-label-md tabular-nums">
                              {course.affinity || 94}% afinidad
                            </span>
                          )}
                          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                            {course.modulesCount} módulos
                          </span>
                        </div>
                        <h3 className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors duration-state-change">
                          {course.title}
                        </h3>
                        <p className="font-body text-body-md text-on-surface-variant">
                          {course.subtitle}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      {/* Modal de Temario */}
      {temarioOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="temario-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/80 p-gutter-md"
          onClick={() => setTemarioOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded bg-surface-container border border-outline-variant shadow-2xl p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-primary uppercase tracking-wider">
                  Temario del Taller 4
                </span>
                <h2 id="temario-modal-title" className="font-headline text-headline-md text-on-surface">
                  Procesamiento del Lenguaje Natural (PLN) en la Educación
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setTemarioOpen(false)}
                aria-label="Cerrar temario"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface transition-colors duration-state-change"
              >
                <Icon name="close" className="text-title-lg" />
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md">
              <div className="flex items-center justify-between p-gutter-sm rounded bg-surface-container-high">
                <span className="font-body text-body-md text-on-surface">
                  1. Fundamentos de PLN y Tokenización Semántica
                </span>
                <span className="font-label text-label-md text-success">Completado</span>
              </div>
              <div className="flex items-center justify-between p-gutter-sm rounded bg-surface-container-high">
                <span className="font-body text-body-md text-on-surface">
                  2. Generación de Sinopsis y Etiquetas con LLMs
                </span>
                <span className="font-label text-label-md text-success">Completado</span>
              </div>
              <div className="flex items-center justify-between p-gutter-sm rounded bg-surface-container-high">
                <span className="font-body text-body-md text-on-surface">
                  3. Etiquetas Semánticas y RAG en Videoclases
                </span>
                <span className="font-label text-label-md text-success">Completado</span>
              </div>
              <div className="flex items-center justify-between p-gutter-sm rounded bg-surface-container-high border border-primary/50">
                <span className="font-body text-body-md text-on-surface">
                  4. Microservicios y Docker para Aulas Virtuales
                </span>
                <span className="font-mono text-mono-sm text-primary tabular-nums">
                  {lesson4Progress}% en curso
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() => setTemarioOpen(false)}
                className="px-gutter-md py-2 rounded bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label text-label-md"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => {
                  setTemarioOpen(false);
                  onNavigate('player');
                }}
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-md"
              >
                <Icon name="play_arrow" filled className="text-title-md" />
                <span>Ir al Reproductor</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
