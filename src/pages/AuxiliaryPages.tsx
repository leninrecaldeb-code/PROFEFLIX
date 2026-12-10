import React, { useState } from 'react';
import { AppRoute, UserProfile } from '../types';
import { Icon } from '../components/Icon';

interface CalendarPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const CalendarPage: React.FC<CalendarPageProps> = ({ onNavigate }) => {
  const [bookedIds, setBookedIds] = useState<string[]>(['ev-1', 'ev-3']);

  const toggleBook = (id: string) => {
    setBookedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const sessions = [
    {
      id: 'ev-1',
      day: 'Hoy • 19:00',
      title: 'Taller 4 En Vivo: Microservicios y Docker para Aulas',
      instructor: 'Dr. Carlos Mendoza',
      type: 'Transmisión En Vivo',
      route: 'player' as AppRoute,
    },
    {
      id: 'ev-2',
      day: 'Jueves • 20:00',
      title: 'Evaluación IA: Ajuste Fino de LLMs Educativos',
      instructor: 'Evaluación Adaptativa',
      type: 'Cuestionario Sincrónico',
      route: 'quiz' as AppRoute,
    },
    {
      id: 'ev-3',
      day: 'Viernes • 19:00',
      title: 'Seminario: Neurociencia y Retroalimentación Adaptativa',
      instructor: 'Dra. Elena Vargas',
      type: 'Seminario Interactivo',
      route: 'player' as AppRoute,
    },
    {
      id: 'ev-4',
      day: 'Sábado • 10:30',
      title: 'Laboratorio Práctico: Mantenimiento Preventivo de PCs',
      instructor: 'Ing. Roberto Díaz',
      type: 'Microcurso Técnico',
      route: 'microcourse-pc' as AppRoute,
    },
  ];

  return (
    <div className="px-gutter-md sm:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-lg max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-on-surface">
            Calendario de Clases y Sesiones en Vivo
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant">
            Agenda académica de la Maestría en IA • Cohorte 2026
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('player')}
          className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container"
        >
          <Icon name="sensors" className="text-title-md" />
          <span>Ir a clase en vivo</span>
        </button>
      </div>

      <div className="flex flex-col gap-gutter-md">
        {sessions.map((s) => {
          const isBooked = bookedIds.includes(s.id);
          return (
            <article
              key={s.id}
              className="rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-primary">{s.day}</span>
                <h2 className="font-title text-title-lg text-on-surface">{s.title}</h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  {s.instructor} • {s.type}
                </p>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => toggleBook(s.id)}
                  className={`px-gutter-md py-2 rounded font-label text-label-md border transition-colors ${
                    isBooked
                      ? 'bg-success-container text-on-success-container border-success/40'
                      : 'bg-surface-container-high text-on-surface border-outline-variant hover:border-primary/60'
                  }`}
                >
                  {isBooked ? 'Cupo confirmado' : 'Reservar cupo'}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(s.route)}
                  className="px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container"
                >
                  Abrir
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

interface CertificatesPageProps {
  activeProfile: UserProfile;
  onNavigate: (route: AppRoute) => void;
}

export const CertificatesPage: React.FC<CertificatesPageProps> = ({
  activeProfile,
  onNavigate,
}) => {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const certificates = [
    {
      id: 'cert-1',
      title: 'Evaluación Adaptativa con PLN',
      grade: '96 / 100',
      hours: '24 horas académicas',
      code: 'PFX-2026-PLN-8842',
    },
    {
      id: 'cert-2',
      title: 'Ética y Gobernanza de IA en el Aula',
      grade: '92 / 100',
      hours: '18 horas académicas',
      code: 'PFX-2026-ETH-7319',
    },
    {
      id: 'cert-3',
      title: 'Tutores Conversacionales Socráticos',
      grade: '95 / 100',
      hours: '22 horas académicas',
      code: 'PFX-2026-TUT-5190',
    },
  ];

  return (
    <div className="px-gutter-md sm:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-lg max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-on-surface">
            Certificados Académicos Verificados
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant">
            Credenciales emitidas para {activeProfile.name} • {activeProfile.cohort}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('my-courses')}
          className="px-gutter-md py-2 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-md hover:border-primary/60"
        >
          Ver mis cursos
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
        {certificates.map((cert) => (
          <article
            key={cert.id}
            className="h-full rounded bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <Icon name="workspace_premium" filled className="text-headline-lg text-success" />
                <span className="px-2 py-0.5 rounded bg-success-container text-on-success-container font-mono text-mono-sm tabular-nums">
                  {cert.grade}
                </span>
              </div>
              <h2 className="font-headline text-title-lg text-on-surface text-balance">
                {cert.title}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">{cert.hours}</p>
              <span className="font-mono text-mono-sm text-on-surface-variant">{cert.code}</span>
            </div>

            <button
              type="button"
              onClick={() => setDownloadedId(cert.id)}
              className="w-full inline-flex items-center justify-center gap-gutter-xs py-2.5 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-md transition-colors"
            >
              <Icon name={downloadedId === cert.id ? 'check_circle' : 'download'} className="text-title-md" />
              <span>
                {downloadedId === cert.id ? 'Credencial validada' : 'Descargar certificado'}
              </span>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};
