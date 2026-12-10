import React, { useState } from 'react';
import { AppRoute } from '../types';
import { Icon } from '../components/Icon';

interface MetricsPageProps {
  onNavigate: (route: AppRoute) => void;
}

const BY_LESSON = [
  { label: 'L4: Microservicios y Docker', value: '312 h', width: '92%', accent: 'bg-primary' },
  { label: 'L7: Transformers y LLMs', value: '284 h', width: '80%', accent: 'bg-primary' },
  { label: 'L3: Etiquetas Semánticas RAG', value: '246 h', width: '75%', accent: 'bg-on-surface' },
  { label: 'L2: Sinopsis con LLMs', value: '198 h', width: '60%', accent: 'bg-on-surface-variant' },
  { label: 'L5: Evaluación Adaptativa', value: '175 h', width: '50%', accent: 'bg-on-surface-variant' },
];

const BY_STUDENT = [
  { label: 'Camila Rojas', value: '28.5 h', width: '92%', accent: 'bg-primary' },
  { label: 'Mateo Silva', value: '26.2 h', width: '80%', accent: 'bg-primary' },
  { label: 'Valeria Gómez', value: '24.8 h', width: '75%', accent: 'bg-on-surface' },
  { label: 'Andrés Mejía', value: '22.1 h', width: '66%', accent: 'bg-on-surface-variant' },
  { label: 'Sofía Pardo', value: '19.7 h', width: '60%', accent: 'bg-on-surface-variant' },
];

const RETENTION_POINTS = [
  { time: '00:00', x: 36, y: 24, retention: '98%', note: 'Inicio de Lección 4' },
  { time: '07:10', x: 165, y: 34, retention: '91%', note: 'Arquitectura de contenedores' },
  { time: '14:20', x: 315, y: 78, retention: '62%', note: 'Docker Compose • 38% pausas' },
  { time: '19:05', x: 430, y: 96, retention: '48%', note: 'Cierre práctico • 14% abandono' },
  { time: '22:05', x: 500, y: 112, retention: '41%', note: 'Finalización y quiz' },
];

export const MetricsPage: React.FC<MetricsPageProps> = ({ onNavigate }) => {
  const [timeGroup, setTimeGroup] = useState<'leccion' | 'estudiante'>('leccion');
  const [selectedPointIndex, setSelectedPointIndex] = useState<number>(2); // 14:20 default

  const activePoint = RETENTION_POINTS[selectedPointIndex];
  const bars = timeGroup === 'leccion' ? BY_LESSON : BY_STUDENT;

  return (
    <div className="px-gutter-md sm:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-xl">
      {/* Encabezado */}
      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-on-surface text-balance">
            Métricas de Visualización de Contenido
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Telemetría de reproducción, retención por minuto y avance de módulos en la Maestría en IA
          </p>
        </div>
        <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded bg-surface-container border border-outline-variant">
          <Icon name="date_range" className="text-title-md text-on-surface-variant" />
          <span className="font-label text-label-md text-on-surface">
            Últimos 30 días • Cohorte 2026
          </span>
        </div>
      </section>

      {/* 1. Tarjetas KPI Principales */}
      <section
        aria-label="Indicadores clave de visualización"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"
      >
        <article className="h-full rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              Tiempo Total Visualizado
            </span>
            <Icon name="schedule" className="text-title-lg text-primary" />
          </div>
          <div className="flex items-baseline gap-gutter-sm">
            <span className="font-headline text-headline-lg text-on-surface tabular-nums">
              1,428 h
            </span>
            <span className="font-mono text-mono-sm text-success tabular-nums">+14.2%</span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            Promedio: 18.4 h por estudiante
          </p>
        </article>

        <article className="h-full rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              Promedio Video Completado
            </span>
            <Icon name="donut_large" className="text-title-lg text-primary" />
          </div>
          <div className="flex items-baseline gap-gutter-sm">
            <span className="font-headline text-headline-lg text-on-surface tabular-nums">
              81.4%
            </span>
            <span className="font-mono text-mono-sm text-success tabular-nums">+5.1%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-primary" />
          </div>
        </article>

        <article className="h-full rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              Punto Crítico de Pausa
            </span>
            <Icon name="pause_circle" className="text-title-lg text-primary" />
          </div>
          <div className="flex items-baseline gap-gutter-sm">
            <span className="font-headline text-headline-lg text-on-surface tabular-nums">
              14:20
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">Lección 4</span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            38% realiza pausa o repetición
          </p>
        </article>

        <article className="h-full rounded bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              Módulos Completados
            </span>
            <Icon name="task_alt" className="text-title-lg text-success" />
          </div>
          <div className="flex items-baseline gap-gutter-sm">
            <span className="font-headline text-headline-lg text-on-surface tabular-nums">74%</span>
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              148 / 200
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            78 estudiantes activos en cohorte
          </p>
        </article>
      </section>

      {/* 2. Gráfica de Tiempo Total + Curva de Retención */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Tiempo total de visualización */}
        <article className="xl:col-span-6 rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">
                Tiempo total de visualización
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Horas acumuladas en el último mes
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Agrupar tiempo por"
              className="inline-flex items-center gap-gutter-xs p-1 rounded bg-surface-container-high border border-outline-variant"
            >
              <button
                type="button"
                role="tab"
                aria-selected={timeGroup === 'leccion'}
                onClick={() => setTimeGroup('leccion')}
                className={`px-gutter-sm py-1 rounded font-label text-label-md transition-colors duration-state-change ${
                  timeGroup === 'leccion'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Por Lección
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={timeGroup === 'estudiante'}
                onClick={() => setTimeGroup('estudiante')}
                className={`px-gutter-sm py-1 rounded font-label text-label-md transition-colors duration-state-change ${
                  timeGroup === 'estudiante'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Por Estudiante
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md pt-gutter-xs">
            {bars.map((bar) => (
              <div key={bar.label} className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-on-surface">{bar.label}</span>
                  <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                    {bar.value}
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-highest overflow-hidden">
                  <div
                    className={`h-full rounded-full ${bar.accent} transition-all duration-surface-enter`}
                    style={{ width: bar.width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* Puntos donde se pausa o abandona el video */}
        <article className="xl:col-span-6 rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">
                Puntos de pausa y abandono
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Retención de audiencia por minuto — Lección 4
              </p>
            </div>
            <span className="px-2.5 py-1 rounded bg-primary-container text-on-primary-container font-mono text-mono-sm tabular-nums">
              {activePoint.time} • {activePoint.retention} retención
            </span>
          </div>

          {/* Gráfico SVG interactivo */}
          <div className="w-full">
            <svg
              viewBox="0 0 520 180"
              className="w-full h-44 overflow-visible"
              role="img"
              aria-label="Curva de retención de video mostrando picos de pausa en 14:20"
            >
              <defs>
                <linearGradient id="retentionFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E50914" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#E50914" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {/* Líneas guía horizontales */}
              <line x1="36" y1="20" x2="500" y2="20" stroke="#313030" strokeWidth="1" />
              <line x1="36" y1="65" x2="500" y2="65" stroke="#313030" strokeWidth="1" />
              <line x1="36" y1="110" x2="500" y2="110" stroke="#313030" strokeWidth="1" />
              <line x1="36" y1="150" x2="500" y2="150" stroke="#313030" strokeWidth="1" />

              {/* Etiquetas Y */}
              <text x="0" y="24" fill="#AAAAAA" fontSize="11" fontFamily="Red Hat Mono">
                100%
              </text>
              <text x="6" y="69" fill="#AAAAAA" fontSize="11" fontFamily="Red Hat Mono">
                75%
              </text>
              <text x="6" y="114" fill="#AAAAAA" fontSize="11" fontFamily="Red Hat Mono">
                50%
              </text>
              <text x="6" y="154" fill="#AAAAAA" fontSize="11" fontFamily="Red Hat Mono">
                25%
              </text>

              {/* Área bajo curva */}
              <path
                d="M36,24 L120,30 L210,38 L315,78 L360,72 L430,96 L500,112 L500,150 L36,150 Z"
                fill="url(#retentionFill)"
              />
              {/* Línea de retención */}
              <path
                d="M36,24 L120,30 L210,38 L315,78 L360,72 L430,96 L500,112"
                fill="none"
                stroke="#E50914"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Línea vertical marcador activo */}
              <line
                x1={activePoint.x}
                y1="20"
                x2={activePoint.x}
                y2="150"
                stroke="#FFFFFF"
                strokeDasharray="4 4"
                strokeOpacity="0.4"
              />

              {/* Puntos interactivos */}
              {RETENTION_POINTS.map((pt, idx) => {
                const isSelected = idx === selectedPointIndex;
                return (
                  <g
                    key={pt.time}
                    className="cursor-pointer"
                    onClick={() => setSelectedPointIndex(idx)}
                  >
                    <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 6 : 4.5}
                      fill={isSelected ? '#E50914' : '#FFFFFF'}
                      stroke={isSelected ? '#FFFFFF' : '#E50914'}
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x - 16}
                      y="170"
                      fill={isSelected ? '#FFFFFF' : '#AAAAAA'}
                      fontSize="11"
                      fontFamily="Red Hat Mono"
                    >
                      {pt.time}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs border-t border-outline-variant">
            <button
              type="button"
              onClick={() => setSelectedPointIndex(2)}
              className={`p-gutter-sm rounded flex items-center justify-between gap-gutter-sm text-left transition-colors ${
                selectedPointIndex === 2
                  ? 'bg-surface-container-highest border border-primary/50'
                  : 'bg-surface-container-high'
              }`}
            >
              <span className="font-body text-body-sm text-on-surface">14:20 • Docker Compose</span>
              <span className="font-mono text-mono-sm text-on-primary-container tabular-nums">
                38% pausas
              </span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedPointIndex(3)}
              className={`p-gutter-sm rounded flex items-center justify-between gap-gutter-sm text-left transition-colors ${
                selectedPointIndex === 3
                  ? 'bg-surface-container-highest border border-primary/50'
                  : 'bg-surface-container-high'
              }`}
            >
              <span className="font-body text-body-sm text-on-surface">19:05 • Cierre práctico</span>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                14% abandono
              </span>
            </button>
          </div>
        </article>
      </section>

      {/* 3. Lecciones más vistas + Estado de avance por módulo */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Lecciones más vistas */}
        <article className="xl:col-span-6 rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-on-surface">Lecciones más vistas</h2>
            <span className="font-label text-label-md text-on-surface-variant">Top 4</span>
          </div>

          <div className="divide-y divide-outline-variant">
            {[
              {
                rank: 1,
                title: 'Microservicios y Docker para Aulas',
                meta: '412 reproducciones • 86% completado',
                hours: '312 h',
                highlight: true,
              },
              {
                rank: 2,
                title: 'Arquitectura de Transformers y LLMs',
                meta: '389 reproducciones • 89% completado',
                hours: '284 h',
                highlight: false,
              },
              {
                rank: 3,
                title: 'Etiquetas Semánticas y RAG',
                meta: '340 reproducciones • 79% completado',
                hours: '246 h',
                highlight: false,
              },
              {
                rank: 4,
                title: 'Evaluación Adaptativa con PLN',
                meta: '295 reproducciones • 92% completado',
                hours: '175 h',
                highlight: false,
              },
            ].map((item) => (
              <button
                key={item.rank}
                type="button"
                onClick={() => onNavigate('player')}
                className="w-full text-left py-gutter-sm flex items-center justify-between gap-gutter-md hover:bg-surface-container-high/40 px-1 rounded transition-colors"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span
                    className={`inline-flex items-center justify-center w-6 h-6 rounded font-mono text-mono-sm tabular-nums shrink-0 ${
                      item.highlight
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-high text-on-surface'
                    }`}
                  >
                    {item.rank}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-title-md text-on-surface truncate">
                      {item.title}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {item.meta}
                    </span>
                  </div>
                </div>
                <span
                  className={`font-mono text-mono-sm tabular-nums shrink-0 ${
                    item.highlight ? 'text-success' : 'text-on-surface'
                  }`}
                >
                  {item.hours}
                </span>
              </button>
            ))}
          </div>
        </article>

        {/* Estado de avance por módulo */}
        <article className="xl:col-span-6 rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-on-surface">
              Estado de avance por módulo
            </h2>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-on-surface" aria-hidden="true" />
                <span className="font-body text-body-sm text-on-surface-variant">Completado</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" aria-hidden="true" />
                <span className="font-body text-body-sm text-on-surface-variant">En progreso</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-outline" aria-hidden="true" />
                <span className="font-body text-body-sm text-on-surface-variant">Iniciado</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {[
              {
                name: 'Módulo 1: Fundamentos PLN',
                stats: '90% completado • 8% prog. • 2% inic.',
                c: 90,
                p: 8,
                i: 2,
              },
              {
                name: 'Módulo 2: LLMs y Prompts',
                stats: '75% completado • 18% prog. • 7% inic.',
                c: 75,
                p: 18,
                i: 7,
              },
              {
                name: 'Módulo 3: Neurociencia Inmersiva',
                stats: '58% completado • 28% prog. • 14% inic.',
                c: 58,
                p: 28,
                i: 14,
              },
              {
                name: 'Módulo 4: Microservicios y Docker',
                stats: '34% completado • 48% prog. • 18% inic.',
                c: 34,
                p: 48,
                i: 18,
              },
            ].map((mod) => (
              <div key={mod.name} className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-body text-body-md text-on-surface">{mod.name}</span>
                  <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    {mod.stats}
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container-highest overflow-hidden flex">
                  <div className="h-full bg-on-surface" style={{ width: `${mod.c}%` }} />
                  <div className="h-full bg-primary" style={{ width: `${mod.p}%` }} />
                  <div className="h-full bg-outline" style={{ width: `${mod.i}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
};
