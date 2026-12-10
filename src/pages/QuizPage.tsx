import React, { useEffect, useState } from 'react';
import { AppRoute, QuizQuestion, QuizResultRecord } from '../types';
import { Icon } from '../components/Icon';

interface QuizPageProps {
  questions: QuizQuestion[];
  savedResult?: QuizResultRecord;
  onSaveResult: (result: Omit<QuizResultRecord, 'id' | 'profileId' | 'completedAt'>) => void;
  onNavigate: (route: AppRoute) => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({
  questions,
  savedResult,
  onSaveResult,
  onNavigate,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedByQuestion, setSelectedByQuestion] = useState<Record<string, string>>(
    () => savedResult?.answers || {}
  );
  const [showSummary, setShowSummary] = useState<boolean>(() => Boolean(savedResult));

  useEffect(() => {
    if (savedResult) {
      setSelectedByQuestion(savedResult.answers || {});
      setShowSummary(true);
    } else {
      setSelectedByQuestion({});
      setCurrentIndex(0);
      setShowSummary(false);
    }
  }, [savedResult?.id]);

  const currentQuestion = questions[currentIndex];
  const selectedLetter = selectedByQuestion[currentQuestion.id];
  const selectedOption = currentQuestion.options.find((o) => o.letter === selectedLetter);

  const correctCount = questions.reduce((acc, q) => {
    const letter = selectedByQuestion[q.id];
    const opt = q.options.find((o) => o.letter === letter);
    return acc + (opt?.isCorrect ? 1 : 0);
  }, 0);

  const answeredCount = Object.keys(selectedByQuestion).length;
  const progressPct = showSummary
    ? 100
    : Math.round(((currentIndex + (selectedLetter ? 1 : 0)) / questions.length) * 100);

  const handleSelectOption = (letter: string) => {
    setSelectedByQuestion((prev) => ({
      ...prev,
      [currentQuestion.id]: letter,
    }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      const finalScorePct = Math.round((correctCount / questions.length) * 100);
      const achievementLevel =
        finalScorePct >= 80
          ? 'Nivel Avanzado (80% – 100%)'
          : finalScorePct >= 40
            ? 'Nivel En Progreso (40% – 79%)'
            : 'Nivel Inicial (0% – 39%)';
      onSaveResult({
        lessonId: 'ep-4',
        scorePct: finalScorePct,
        correctCount,
        totalQuestions: questions.length,
        answers: selectedByQuestion,
        achievementLevel,
      });
      setShowSummary(true);
    }
  };

  const handleRetry = () => {
    setSelectedByQuestion({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  const scorePct = Math.round((correctCount / questions.length) * 100);

  return (
    <div className="px-gutter-md sm:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-lg max-w-4xl">
      {/* Encabezado */}
      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-primary-container bg-primary-container px-2.5 py-0.5 rounded self-start uppercase tracking-wider">
            Evaluación de Fin de Video • Lección 4
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface text-balance">
            Cuestionario Rápido: Microservicios y Docker
          </h1>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <span className="px-gutter-md py-1.5 rounded bg-surface-container border border-outline-variant font-mono text-mono-sm text-on-surface tabular-nums">
            {showSummary ? 'Completado' : `Pregunta ${currentIndex + 1} de ${questions.length}`}
          </span>
          <span className="px-gutter-md py-1.5 rounded bg-success-container text-on-success-container border border-success/40 font-label text-label-md tabular-nums">
            {correctCount} / {Math.max(1, answeredCount)} acierto{correctCount === 1 ? '' : 's'}
          </span>
        </div>
      </section>

      {/* Barra de progreso del cuestionario */}
      <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-surface-enter ${
            showSummary ? 'bg-success' : 'bg-primary'
          }`}
          style={{ width: `${Math.max(15, progressPct)}%` }}
        />
      </div>

      {showSummary ? (
        <section
          aria-label="Resultado de evaluación"
          className="rounded bg-surface-container border border-outline-variant p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-success uppercase tracking-wider">
                Retroalimentación Adaptativa IA
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface tabular-nums">
                Resultado Final: {scorePct}% ({correctCount} de {questions.length} correctas)
              </h2>
            </div>
            <span
              className={`px-gutter-md py-1.5 rounded font-label text-label-md ${
                scorePct >= 80
                  ? 'bg-success-container text-on-success-container border border-success/40'
                  : 'bg-primary-container text-on-primary-container border border-primary/40'
              }`}
            >
              {scorePct >= 80
                ? 'Nivel Avanzado (80% – 100%)'
                : scorePct >= 40
                  ? 'Nivel En Progreso (40% – 79%)'
                  : 'Nivel Inicial (0% – 39%)'}
            </span>
          </div>

          <div className="p-gutter-md rounded bg-surface-container-high border border-outline-variant">
            <p className="font-body text-body-lg text-on-surface text-pretty">
              {scorePct >= 80
                ? '¡Diagnóstico impecable! Demostraste dominio en orquestación de contenedores Docker para servicios PLN en aulas virtuales.'
                : scorePct >= 40
                  ? '¡Buen avance! Ya comprendes la base de microservicios; repasa el minuto 14:20 sobre healthcheck y service_healthy para alcanzar el 100%.'
                  : '¡Buen arranque! Te recomendamos repasar la Lección 4 completa antes de volver a intentar la evaluación.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-outline-variant">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-container-highest transition-colors"
            >
              <Icon name="replay" className="text-title-md" />
              <span>Reintentar cuestionario</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('player')}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors"
            >
              <Icon name="play_arrow" filled className="text-title-lg" />
              <span>Volver al Reproductor</span>
            </button>
          </div>
        </section>
      ) : (
        /* Tarjeta de Pregunta */
        <section
          aria-label="Pregunta de evaluación"
          className="rounded bg-surface-container border border-outline-variant p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg"
        >
          <h2 className="font-headline text-headline-md text-on-surface text-balance">
            {currentQuestion.question}
          </h2>

          <div className="flex flex-col gap-gutter-sm">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedLetter === opt.letter;
              const showCorrectStyle = isSelected && opt.isCorrect;
              const showWrongStyle = isSelected && !opt.isCorrect;

              return (
                <button
                  key={opt.letter}
                  type="button"
                  onClick={() => handleSelectOption(opt.letter)}
                  className={`w-full text-left p-gutter-md rounded bg-surface-container-high flex items-center justify-between gap-gutter-md transition-colors duration-state-change ${
                    showCorrectStyle
                      ? 'border-2 border-success'
                      : showWrongStyle
                        ? 'border-2 border-primary'
                        : 'border border-outline-variant hover:border-on-surface-variant'
                  }`}
                >
                  <span className="flex items-center gap-gutter-md">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded font-mono text-mono-sm shrink-0 ${
                        showCorrectStyle
                          ? 'bg-success text-on-success'
                          : showWrongStyle
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container text-on-surface'
                      }`}
                    >
                      {opt.letter}
                    </span>
                    <span className="font-body text-body-lg text-on-surface">{opt.text}</span>
                  </span>
                  {showCorrectStyle && (
                    <Icon name="check_circle" className="text-title-lg text-success shrink-0" />
                  )}
                  {showWrongStyle && (
                    <Icon name="cancel" className="text-title-lg text-primary shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Retroalimentación Inmediata */}
          {selectedOption && (
            <div
              role="status"
              className={`rounded p-gutter-md flex items-start gap-gutter-md border ${
                selectedOption.isCorrect
                  ? 'bg-success-container border-success/40 text-on-success-container'
                  : 'bg-primary-container border-primary/50 text-on-primary-container'
              }`}
            >
              <Icon name="auto_awesome" className="text-title-lg shrink-0" />
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md">
                  {selectedOption.isCorrect
                    ? '¡Respuesta correcta! Retroalimentación inmediata'
                    : 'Revisa este concepto — Pista del Tutor IA'}
                </span>
                <p className="font-body text-body-md">
                  {selectedOption.isCorrect
                    ? currentQuestion.correctFeedback
                    : currentQuestion.incorrectFeedback}
                </p>
              </div>
            </div>
          )}

          {/* Acciones */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-outline-variant">
            <button
              type="button"
              onClick={() => onNavigate('player')}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-container-highest transition-colors duration-state-change"
            >
              <Icon name="replay" className="text-title-md" />
              <span>Repasar minuto {currentQuestion.reviewTimestamp}</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!selectedOption}
              className={`inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded font-label text-label-lg transition-colors duration-state-change ${
                selectedOption
                  ? 'bg-primary text-on-primary hover:bg-primary-container'
                  : 'bg-surface-container-high text-on-surface-variant cursor-not-allowed'
              }`}
            >
              <span>
                {currentIndex < questions.length - 1
                  ? 'Siguiente pregunta'
                  : 'Finalizar evaluación'}
              </span>
              <Icon name="arrow_forward" className="text-title-lg" />
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
