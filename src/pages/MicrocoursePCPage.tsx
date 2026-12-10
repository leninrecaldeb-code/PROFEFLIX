import React, { useState } from 'react';
import { AppRoute, UserProfile } from '../types';
import { IMAGES } from '../data/mockData';
import { Icon } from '../components/Icon';
import { ResilientImage } from '../components/ResilientImage';

interface MicrocoursePCPageProps {
  activeProfile: UserProfile;
  onNavigate: (route: AppRoute) => void;
  onSearchAndGo: (q: string) => void;
}

export const MicrocoursePCPage: React.FC<MicrocoursePCPageProps> = ({
  activeProfile,
  onNavigate,
  onSearchAndGo,
}) => {
  const [localSearch, setLocalSearch] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchAndGo(localSearch);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-ground text-on-surface">
      {/* Header Superior Fijo (Shell contextual de Microcurso) */}
      <header className="sticky top-0 z-40 h-16 bg-surface/95 backdrop-blur-sm border-b border-outline-variant px-gutter-md lg:px-gutter-lg flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('my-courses')}
            aria-label="Volver a Mis Cursos"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Icon name="arrow_back" className="text-title-lg" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-gutter-sm rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Icon name="play_circle" filled className="text-headline-lg text-primary" />
            <span className="font-display text-headline-md text-primary tracking-tight whitespace-nowrap shrink-0">
              PROFEFLIX
            </span>
          </button>
        </div>

        <div className="hidden md:flex flex-1 max-w-xl">
          <form
            onSubmit={handleSearch}
            role="search"
            className="relative flex items-center w-full rounded bg-surface-container border border-outline-variant focus-within:border-primary"
          >
            <input
              type="search"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              aria-label="Búsqueda semántica global"
              placeholder="¿Qué quieres aprender hoy? (Ej. #SoporteTécnico, #MantenimientoPC)"
              className="w-full bg-transparent border-0 py-2 pl-gutter-md pr-10 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              aria-label="Buscar"
              className="absolute right-2 inline-flex items-center justify-center w-8 h-8 text-on-surface-variant hover:text-on-surface"
            >
              <Icon name="search" className="text-title-lg" />
            </button>
          </form>
        </div>

        <div className="flex items-center gap-gutter-sm lg:gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('metrics')}
            className="hidden sm:inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-md hover:border-primary/60 whitespace-nowrap shrink-0"
          >
            <Icon name="analytics" className="text-title-md text-primary" />
            <span>Panel de Métricas</span>
          </button>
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

      {/* Contenido Principal */}
      <main className="flex-1 flex flex-col gap-gutter-xl pb-gutter-xl">
        {/* Hero del Microcurso */}
        <section aria-label="Resumen del microcurso" className="relative w-full overflow-hidden bg-surface-ground">
          <div className="relative w-full min-h-[440px] lg:min-h-[480px] flex items-end lg:items-center">
            <ResilientImage
              src={IMAGES.coursePcMaintenance}
              alt="Mantenimiento preventivo y correctivo de PCs"
              className="absolute inset-0 w-full h-full object-cover"
              fallbackIcon="computer"
            />
            <div className="absolute inset-0 hero-scrim-left" aria-hidden="true" />
            <div className="absolute inset-0 hero-scrim-bottom" aria-hidden="true" />

            <div className="relative z-10 w-full max-w-5xl mx-auto px-gutter-md sm:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-md">
              {/* 3 Etiquetas Temáticas */}
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="px-2.5 py-1 rounded bg-primary text-on-primary font-label text-label-md">
                  #SoporteTécnico
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-container-high/90 border border-outline-variant text-on-surface font-label text-label-md">
                  #HardwareYSoftware
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-container-high/90 border border-outline-variant text-on-surface font-label text-label-md">
                  #MantenimientoPC
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                Mantenimiento Preventivo y Correctivo de PCs
              </h1>

              {/* Sinopsis Corta */}
              <p className="font-body text-body-lg text-on-surface max-w-prose text-pretty">
                Domina el mantenimiento preventivo y correctivo de PCs desde cero: diagnostica fallas, limpia hardware crítico, optimiza el sistema y devuelve la máxima velocidad a cualquier equipo.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('player')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container shadow-xl transition-colors duration-state-change"
                >
                  <Icon name="play_arrow" filled className="text-title-lg" />
                  <span>Iniciar Lección 1</span>
                </button>
                <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  3 lecciones prácticas • Nivel Técnico
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="w-full max-w-5xl mx-auto px-gutter-md sm:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Sinopsis Larga */}
          <section
            aria-labelledby="sinopsis-larga-title"
            className="rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
          >
            <h2 id="sinopsis-larga-title" className="font-headline text-headline-md text-on-surface">
              Descripción del microcurso
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              ¿Tu computadora se calienta, hace ruido o tarda demasiado en encender? En este microcurso práctico aprenderás a diagnosticar, mantener y reparar equipos de cómputo siguiendo protocolos técnicos profesionales. A lo largo de tres lecciones dinámicas dominarás el mantenimiento preventivo físico —incluyendo seguridad antiestática, limpieza interna y renovación de pasta térmica—, la optimización profunda del sistema operativo para maximizar su rendimiento, y la identificación precisa de fallas críticas en memoria RAM, unidades SSD/HDD y fuente de poder mediante señales de BIOS. Ideal para estudiantes y técnicos que buscan prevenir averías costosas y prolongar la vida útil de cualquier PC.
            </p>
          </section>

          {/* 3 Lecciones de PROFEFLIX */}
          <section aria-labelledby="lecciones-title" className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 id="lecciones-title" className="font-headline text-headline-md text-on-surface">
                Lecciones del microcurso
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                3 clases
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
              {/* Lección 1 */}
              <a
                href="https://youtu.be/BCnQGgctQ_Y?si=kXS5rppg21mIb-eC"
                target="_blank"
                rel="noopener noreferrer"
                className="group h-full rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary/60 transition-colors duration-state-change"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-primary text-on-primary font-mono text-mono-sm">
                      Lección 1 • Video
                    </span>
                    <Icon name="play_circle" filled className="text-title-lg text-primary" />
                  </div>
                  <h3 className="font-headline text-title-lg text-on-surface text-balance">
                    Diagnóstico físico y limpieza interna
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Aprende a desensamblar componentes con protección antiestática, eliminar acumulación de polvo, sustituir pasta térmica y optimizar el flujo de aire para evitar el sobrecalentamiento.
                  </p>
                </div>
                <span className="font-label text-label-md text-on-surface group-hover:text-primary transition-colors duration-state-change">
                  Ver video en YouTube →
                </span>
              </a>

              {/* Lección 2 */}
              <a
                href="https://youtu.be/-spFdzUidcs?si=_80Y24-EjuYXm22j"
                target="_blank"
                rel="noopener noreferrer"
                className="group h-full rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary/60 transition-colors duration-state-change"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-surface-container-high text-on-surface font-mono text-mono-sm">
                      Lección 2 • Video
                    </span>
                    <Icon name="play_circle" filled className="text-title-lg text-primary" />
                  </div>
                  <h3 className="font-headline text-title-lg text-on-surface text-balance">
                    Mantenimiento preventivo de software y optimización
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Configura el arranque del sistema, gestiona actualizaciones críticas, libera espacio residual y ejecuta copias de seguridad para mantener el sistema operativo estable y veloz.
                  </p>
                </div>
                <span className="font-label text-label-md text-on-surface group-hover:text-primary transition-colors duration-state-change">
                  Ver video en YouTube →
                </span>
              </a>

              {/* Lección 3 */}
              <button
                type="button"
                onClick={() => onNavigate('player')}
                className="group h-full text-left rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary/60 transition-colors duration-state-change"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-surface-container-high text-on-surface font-mono text-mono-sm">
                      Lección 3
                    </span>
                    <Icon
                      name="play_circle"
                      className="text-title-lg text-on-surface-variant group-hover:text-on-surface"
                    />
                  </div>
                  <h3 className="font-headline text-title-lg text-on-surface text-balance">
                    Detección y solución de fallas comunes de hardware
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Interpreta códigos de error y pitidos de la BIOS, evalúa el estado de salud de módulos RAM, discos SSD/HDD y fuentes de poder, y aplica soluciones correctivas paso a paso.
                  </p>
                </div>
                <span className="font-label text-label-md text-on-surface group-hover:text-primary transition-colors">
                  Ver clase en Aula →
                </span>
              </button>
            </div>
          </section>

          {/* Videos y Documentos en línea del curso */}
          <section aria-labelledby="recursos-linea-title" className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 id="recursos-linea-title" className="font-headline text-headline-md text-on-surface">
                Videos y documentos en línea
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                2 videos • 2 documentos
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
              <a
                href="https://youtu.be/BCnQGgctQ_Y?si=kXS5rppg21mIb-eC"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded bg-surface-container border border-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md hover:border-primary/60 transition-colors duration-state-change"
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <div className="w-12 h-12 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
                    <Icon name="smart_display" filled className="text-headline-md" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-title-md text-on-surface truncate">
                      Video 1: Diagnóstico físico y limpieza
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant truncate">
                      YouTube • youtu.be/BCnQGgctQ_Y
                    </span>
                  </div>
                </div>
                <Icon
                  name="open_in_new"
                  className="text-title-lg text-on-surface-variant group-hover:text-on-surface shrink-0"
                />
              </a>

              <a
                href="https://youtu.be/-spFdzUidcs?si=_80Y24-EjuYXm22j"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded bg-surface-container border border-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md hover:border-primary/60 transition-colors duration-state-change"
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <div className="w-12 h-12 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
                    <Icon name="smart_display" filled className="text-headline-md" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-title-md text-on-surface truncate">
                      Video 2: Optimización y fallas de hardware
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant truncate">
                      YouTube • youtu.be/-spFdzUidcs
                    </span>
                  </div>
                </div>
                <Icon
                  name="open_in_new"
                  className="text-title-lg text-on-surface-variant group-hover:text-on-surface shrink-0"
                />
              </a>

              <a
                href="https://docs.google.com/document/d/1ilS7rXKpXdhzjlvCXkTQFdjMAsr05xgR-gxZJdep9Cw/edit?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded bg-surface-container border border-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md hover:border-success/60 transition-colors duration-state-change"
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <div className="w-12 h-12 rounded bg-surface-container-high border border-outline-variant text-success flex items-center justify-center shrink-0">
                    <Icon name="description" className="text-headline-md" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-title-md text-on-surface truncate">
                      Documento 1: Guía Técnica de Mantenimiento
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant truncate">
                      Google Docs • Lectura en línea
                    </span>
                  </div>
                </div>
                <Icon
                  name="open_in_new"
                  className="text-title-lg text-on-surface-variant group-hover:text-on-surface shrink-0"
                />
              </a>

              <a
                href="https://docs.google.com/document/d/13KZDPO2pWjHRUpDjpkv-XMOo3IxHR-7IqmTl95feHcI/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded bg-surface-container border border-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md hover:border-success/60 transition-colors duration-state-change"
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <div className="w-12 h-12 rounded bg-surface-container-high border border-outline-variant text-success flex items-center justify-center shrink-0">
                    <Icon name="article" className="text-headline-md" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-title-md text-on-surface truncate">
                      Documento 2: Protocolo de Diagnóstico y BIOS
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant truncate">
                      Google Docs • Lectura en línea
                    </span>
                  </div>
                </div>
                <Icon
                  name="open_in_new"
                  className="text-title-lg text-on-surface-variant group-hover:text-on-surface shrink-0"
                />
              </a>
            </div>
          </section>

          {/* 6 Mensajes de Retroalimentación Adaptativa por Nivel de Logro */}
          <section aria-labelledby="feedback-title" className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 id="feedback-title" className="font-headline text-headline-md text-on-surface">
                Retroalimentación adaptativa por nivel de logro
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Mensajes automáticos configurados según el porcentaje de avance y desempeño en evaluaciones.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md items-stretch">
              {/* Nivel Inicial */}
              <article className="h-full rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-on-surface">Nivel Inicial</span>
                  <span className="px-2 py-0.5 rounded bg-primary-container text-on-primary-container font-mono text-mono-sm tabular-nums">
                    0% – 39%
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <div className="p-gutter-sm rounded bg-surface-container-high border border-outline-variant">
                    <p className="font-body text-body-sm text-on-surface text-pretty">
                      &ldquo;¡Buen arranque técnico! Todo diagnóstico empieza por observar con calma: repasa la Lección 1 sobre seguridad antiestática y vuelve a intentarlo.&rdquo;
                    </p>
                  </div>
                  <div className="p-gutter-sm rounded bg-surface-container-high border border-outline-variant">
                    <p className="font-body text-body-sm text-on-surface text-pretty">
                      &ldquo;Vas por buen camino. Antes de pasar al siguiente módulo, revisa los pasos de limpieza interna y flujo de aire para asegurar una base sólida.&rdquo;
                    </p>
                  </div>
                </div>
              </article>

              {/* Nivel En Progreso */}
              <article className="h-full rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-on-surface">Nivel En Progreso</span>
                  <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-mono text-mono-sm tabular-nums">
                    40% – 79%
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <div className="p-gutter-sm rounded bg-surface-container-high border border-outline-variant">
                    <p className="font-body text-body-sm text-on-surface text-pretty">
                      &ldquo;¡Excelente avance! Ya dominas la prevención física y de software; ahora enfócate en interpretar las alertas de hardware de la Lección 3.&rdquo;
                    </p>
                  </div>
                  <div className="p-gutter-sm rounded bg-surface-container-high border border-outline-variant">
                    <p className="font-body text-body-sm text-on-surface text-pretty">
                      &ldquo;Estás a un paso de completar tu ruta de soporte técnico. Refuerza el diagnóstico de almacenamiento y RAM para alcanzar el dominio total.&rdquo;
                    </p>
                  </div>
                </div>
              </article>

              {/* Nivel Avanzado */}
              <article className="h-full rounded bg-surface-container border border-success/40 p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-on-surface">Nivel Avanzado</span>
                  <span className="px-2 py-0.5 rounded bg-success-container text-on-success-container font-mono text-mono-sm tabular-nums">
                    80% – 100%
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <div className="p-gutter-sm rounded bg-success-container/40 border border-success/30">
                    <p className="font-body text-body-sm text-on-surface text-pretty">
                      &ldquo;¡Diagnóstico impecable! Demostraste criterio técnico profesional para prevenir fallas y optimizar equipos con precisión.&rdquo;
                    </p>
                  </div>
                  <div className="p-gutter-sm rounded bg-success-container/40 border border-success/30">
                    <p className="font-body text-body-sm text-on-surface text-pretty">
                      &ldquo;¡Módulo dominado al 100%! Estás listo para aplicar protocolos reales de mantenimiento preventivo y correctivo en cualquier laboratorio o taller.&rdquo;
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
