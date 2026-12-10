import {
  ChatMessage,
  CourseItem,
  CrudCourse,
  CrudModule,
  CrudUser,
  CrudVideo,
  EpisodeItem,
  NotificationItem,
  QuizQuestion,
  UserProfile,
} from '../types';

export const IMAGES = {
  avatarStudent:
    'https://lh3.googleusercontent.com/aida/ALJJyrBpjIQFVocI_4mIVGFp7C0h6U2DMHN7Do8MQdL-3-VeYFa4NE1NYSKG2IBtLuLH98gYiLYHl8Sv8x99HpLcB-wuXuHWmDfbFwRYq43hTAKlAYHPWm7GuE61SZB-6g1FtevlqWA-QTK85j2D7aXhvdIFsr1nLB185j9Htor80CQhUpYtyoTJ1s58fUVTKOhzvSth14QHbjGeoaf1ceSPHwPKeiKs4eA7PbEy1xWgHuDoB7zlvotC4ABi',
  heroPlnBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrDxbQVX6vAQUYOenb3H9P9ebPVJPMhN5ot8spLNx1ewO2xTwKMfMpBLS684xe2p3sxos1fLRsqrZvmLXCDh6ZikvPvGX4aKw8RLau7CqmiHFNoq0DtHssyQhWofYxJdbH8xbtjHUgmWivPzouXbOJjmuOChSK3WsryUdKTBe4yQBxCNL0hVnR4cJr9IAYJaIM5TEa0g5QKms-8s5dvvWSE6IsBZ6OufzXyzzWZMJd-LsaTWsYxhuW5ukw',
  courseDocker:
    'https://lh3.googleusercontent.com/aida/ALJJyrChlsAxj2vJBum63YASm4MOYjGgErGtw7_7-76kMXBQ-qNkykoYaNIE6X-JIMovUjJOoVe0bCRR6cN338XwrSMHC3sQpDct0Y1-31K1SYzPYqdQ9R2cVRHPV1ItL9vV5stDuNIhl1vezGiAbOlGD9xyrnlGcy5M1PbdX-XuKf4lFmG8mQu_dkSgm8LXoP7FYopNfjkxTvpygxubC_e72HQW6JzeB1UlzwP5Qc5cbU495foNlWEHJ5kLe3Qyj_HVu1i1BnNd',
  courseLlm:
    'https://lh3.googleusercontent.com/aida/ALJJyrAneaD7ZXHpUs5RK00HVWzHdj3ohpLLG5xASkY_EwobhI10kWQwPKwq3Eks7jgChgCgcHTuKUANWtLxfU5_V4kgNVQj92Wqr0Rkap-Cyy3JsxjW2RMAWd8WbQd4-NRhkwdWSENRhBIiTpdJuGsrdm9QZDzxnzW3c37q7aKF6AqVvVj4hzjG1vgLQSiHSnRUNc2ctnoTzJBBD1QxrTy2eqgLkiuwACHC_7s8y5Wp5B4FAM7uYh-J-cUdCsvMyha3cPsw',
  courseNeuro:
    'https://lh3.googleusercontent.com/aida/ALJJyrAV8SIkHq_PfLZaFzB-OBdovPQBAOB5hFTgP_7B1sCj3m7Ox2G3tDY7DGE7W8ea8hgibhAt-eFQxxqyLrN49SQM-SkY1j1WBcLTyLoFS-uO-bQ4_kt7vLFtytcydBBslF2p93osW9WORPoXdQNA78bUNS27q_uiqScsiWfbl-ZKSSQJTnzWFMfvDeerWzYBLGE4a6dFRrSSlfcSJVweY-Xv5YIEMFdFdkKht5_Bk85JCkbvPe_n9EWBNasHwKKNlw',
  courseAdaptiveEval:
    'https://lh3.googleusercontent.com/aida/ALJJyrDeiBOIsq6c-hXX86Ukh2W2AfsauQZlV3X21JV9dcyIDgOCyhX_A-xVL5GNCdUqPWh5QXEiRK7eGZc5yp_sMMDG5iNtfdnhmCTRxH8SYErhSSDCYrJPZp8WxeBdpJEeMWuEm1Vke-IUdq_pSh5T-a3cteoOIxuU20DkOXwC2O671h8tnGq3pIcJxAFlEF1c_Nsi_YfZdOBfeKnf-wLp8nHk5Ez_JL9v4xqTkUiXylTQxt_60ZH0lDwzMfUfuZY',
  courseEthics:
    'https://lh3.googleusercontent.com/aida/ALJJyrA3eQxZ02QIXg33JkcdzmwGv3IDBhzPbHOXjzFBJMig0dIzWvhRI563M0osH6XocMaFj-4lPd1tCXwl3ciWG3rCNkIAqVUaBCwXLUz4B0vgT7fUMl2eXcDeKlD_xvZW4JSoozJ4w6kYSB3hM_WxzwAKw38d7wReOjZ_KjYWjXl0M9YkomFwfLssNTeKn4Dy0VX1_GRyrfhT6hcUm8dJ-a4dsLJRDNSUdmTAsi60tfIoGP4Rm5XfuImAp1E',
  coursePcMaintenance:
    'https://lh3.googleusercontent.com/aida/ALJJyrC7TUv-CpKqQ4zyex9S9VTw1QyHKnXp_28NNEan_RwtFc_z0T_G7xvQ2nZTaYowASs22UJ2xVEFDOSC-94s-0TAMiJht2cAAEQE2BO0lbjFScv7C80o-NEO1I9JPNOldptjJmNhbScifXsBtKG4nsxvtPJ24drGxZsnzjXKro6qNxBOeenduZKYX--cWolGrUCSDIC8g4V0k0vblAjOoQCwHGcu6QY6CNGWpuFpx6EmWFoj4IMfBnkaohHoIOV-pQ',
};

export const INITIAL_PROFILES: UserProfile[] = [
  {
    id: 'profile-camila',
    name: 'Camila Rojas',
    email: 'camila.rojas@maestria-ia.edu',
    role: 'student',
    cohort: 'Maestría en IA • Cohorte 2026',
    avatarUrl: IMAGES.avatarStudent,
  },
  {
    id: 'profile-mateo',
    name: 'Mateo Silva',
    email: 'mateo.silva@maestria-ia.edu',
    role: 'student',
    cohort: 'Maestría en IA • Cohorte 2026',
  },
  {
    id: 'profile-carlos',
    name: 'Dr. Carlos Mendoza',
    email: 'carlos.mendoza@maestria-ia.edu',
    role: 'admin',
    cohort: 'Dirección Académica',
  },
];

export const INITIAL_COURSES: CourseItem[] = [
  {
    id: 'curso-docker',
    title: 'Microservicios y Docker para Aulas',
    subtitle: 'Contenedores escalables para servicios de inferencia PLN en tiempo real.',
    description:
      'Orquestación de contenedores para desplegar modelos de Procesamiento del Lenguaje Natural (PLN) y servicios de retroalimentación en tiempo real.',
    category: 'Microservicios',
    imageUrl: IMAGES.courseDocker,
    progress: 65,
    status: 'in-progress',
    lessonLabel: 'Lección 4 • 18 min restantes',
    remainingLabel: 'Módulo 4 • Lección 4 de 6 • 18 min restantes',
    nextLabel: 'Lab Compose',
    modulesCount: 4,
    targetRoute: 'player',
    featuredInContinue: true,
  },
  {
    id: 'curso-transformers',
    title: 'Arquitectura de Transformers y LLMs',
    subtitle: 'Ajuste fino con LoRA para tutores académicos especializados.',
    description:
      'Domina los mecanismos de atención, embeddings contextuales y adaptación eficiente de LLMs para entornos universitarios.',
    category: 'PLN & LLMs',
    imageUrl: IMAGES.courseLlm,
    progress: 82,
    status: 'in-progress',
    lessonLabel: 'Lección 7 • 11 min restantes',
    remainingLabel: 'Módulo 7 • Lección 7 de 8 • 11 min restantes',
    nextLabel: 'Ajuste LoRA',
    modulesCount: 8,
    targetRoute: 'player',
    featuredInContinue: true,
  },
  {
    id: 'curso-neurociencia',
    title: 'Neurociencia del Aprendizaje Inmersivo',
    subtitle: 'Carga cognitiva, memoria de trabajo y estímulos audiovisuales adaptativos.',
    description:
      'Diseño instruccional fundamentado en neurociencia cognitiva y atención sostenida en experiencias educativas digitales.',
    category: 'Neurociencia',
    imageUrl: IMAGES.courseNeuro,
    progress: 35,
    status: 'in-progress',
    lessonLabel: 'Lección 2 • 34 min restantes',
    remainingLabel: 'Módulo 2 • Lección 2 de 6 • 34 min restantes',
    nextLabel: 'Carga cognitiva',
    modulesCount: 6,
    targetRoute: 'player',
    featuredInContinue: true,
  },
  {
    id: 'curso-evaluacion',
    title: 'Evaluación Adaptativa con PLN',
    subtitle: 'Rúbricas semánticas automatizadas y detección temprana de brechas.',
    description:
      'Implementación de rúbricas dinámicas y sistemas de retroalimentación instantánea con modelos de lenguaje.',
    category: 'PLN & LLMs',
    imageUrl: IMAGES.courseAdaptiveEval,
    progress: 90,
    status: 'completed',
    lessonLabel: 'Lección 5 • 5 min restantes',
    remainingLabel: '6 de 6 lecciones • Nota final: 96 / 100',
    nextLabel: 'Repasar',
    modulesCount: 6,
    finalGrade: 96,
    targetRoute: 'quiz',
    featuredInContinue: true,
  },
  {
    id: 'curso-pln',
    title: 'Procesamiento del Lenguaje Natural en la Educación',
    subtitle: 'De la teoría a la automatización de aulas virtuales inteligentes.',
    description:
      'Aprende a automatizar la generación de sinopsis, etiquetas semánticas y retroalimentación adaptativa mediante modelos de lenguaje (LLMs).',
    category: 'PLN & LLMs',
    imageUrl: IMAGES.heroPlnBanner,
    progress: 65,
    status: 'in-progress',
    lessonLabel: 'Taller 4 • 22 min restantes',
    remainingLabel: 'Taller 4 • Lección 4 de 6 • 22 min restantes',
    nextLabel: 'Sinopsis LLM',
    modulesCount: 6,
    targetRoute: 'player',
  },
  {
    id: 'curso-etica',
    title: 'Ética y Gobernanza de IA en el Aula',
    subtitle: 'Mitigación de sesgos algorítmicos y privacidad de datos estudiantiles.',
    description:
      'Marco regulatorio, transparencia algorítmica y resguardo de datos académicos en plataformas de aprendizaje con IA.',
    category: 'Ética IA',
    imageUrl: IMAGES.courseEthics,
    progress: 100,
    status: 'completed',
    lessonLabel: '6 módulos',
    remainingLabel: '6 de 6 lecciones • Nota final: 92 / 100',
    nextLabel: 'Repasar',
    modulesCount: 6,
    affinity: 98,
    finalGrade: 92,
    targetRoute: 'player',
    featuredInRecommended: true,
  },
  {
    id: 'curso-sinopsis',
    title: 'Generación de Sinopsis y Etiquetas RAG',
    subtitle: 'Indexación semántica de videoclases con bases vectoriales.',
    description:
      'Construye pipelines RAG para transcribir, resumir y etiquetar automáticamente módulos educativos multimedia.',
    category: 'PLN & LLMs',
    imageUrl: IMAGES.courseLlm,
    progress: 15,
    status: 'in-progress',
    lessonLabel: '8 módulos',
    remainingLabel: 'Módulo 1 • Lección 2 de 8 • 25 min restantes',
    nextLabel: 'Embeddings',
    modulesCount: 8,
    affinity: 95,
    targetRoute: 'player',
    featuredInRecommended: true,
  },
  {
    id: 'curso-analitica',
    title: 'Analítica Predictiva de Deserción',
    subtitle: 'Modelos de series temporales sobre telemetría de aprendizaje.',
    description:
      'Detecta puntos críticos de pausa y abandono en videoclases para intervenir oportunamente con tutores virtuales.',
    category: 'Microservicios',
    imageUrl: IMAGES.courseAdaptiveEval,
    progress: 20,
    status: 'in-progress',
    lessonLabel: '5 módulos',
    remainingLabel: 'Módulo 1 • Lección 2 de 5 • 19 min restantes',
    nextLabel: 'Curvas de retención',
    modulesCount: 5,
    affinity: 92,
    targetRoute: 'metrics',
    featuredInRecommended: true,
  },
  {
    id: 'curso-tutores',
    title: 'Tutores Conversacionales Socráticos',
    subtitle: 'Diseño de prompts pedagógicos que guían el razonamiento crítico.',
    description:
      'Estrategias avanzadas de prompting socrático para acompañar al estudiante sin entregar respuestas directas.',
    category: 'Neurociencia',
    imageUrl: IMAGES.courseNeuro,
    progress: 100,
    status: 'completed',
    lessonLabel: '7 módulos',
    remainingLabel: '7 de 7 lecciones • Completado',
    nextLabel: 'Repasar',
    modulesCount: 7,
    finalGrade: 95,
    targetRoute: 'player',
    featuredInRecommended: true,
  },
  {
    id: 'microcurso-pc',
    title: 'Mantenimiento Preventivo y Correctivo de PCs',
    subtitle: 'Diagnóstico físico, limpieza interna, optimización y fallas de hardware.',
    description:
      'Domina el mantenimiento preventivo y correctivo de PCs desde cero: diagnostica fallas, limpia hardware crítico, optimiza el sistema y devuelve la máxima velocidad a cualquier equipo.',
    category: 'Soporte Técnico',
    imageUrl: IMAGES.coursePcMaintenance,
    progress: 40,
    status: 'in-progress',
    lessonLabel: '3 lecciones prácticas • Nivel Técnico',
    remainingLabel: 'Microcurso • Lección 1 de 3 • 15 min restantes',
    nextLabel: 'Ver microcurso',
    modulesCount: 3,
    affinity: 96,
    targetRoute: 'microcourse-pc',
  },
];

export const INITIAL_EPISODES: EpisodeItem[] = [
  {
    id: 'ep-1',
    number: 1,
    title: 'Fundamentos de PLN Educativo',
    duration: '16:40',
    durationSeconds: 1000,
    savedSeconds: 1000,
    description:
      'Introducción a pipelines de Procesamiento del Lenguaje Natural aplicados a transcripción y análisis semántico de clases.',
    completed: true,
  },
  {
    id: 'ep-2',
    number: 2,
    title: 'Sinopsis Automáticas con LLMs',
    duration: '19:15',
    durationSeconds: 1155,
    savedSeconds: 1155,
    description:
      'Uso de modelos de lenguaje para sintetizar objetivos de aprendizaje, sinopsis cortas y guías de estudio automáticas.',
    completed: true,
  },
  {
    id: 'ep-3',
    number: 3,
    title: 'Etiquetas Semánticas y RAG',
    duration: '24:00',
    durationSeconds: 1440,
    savedSeconds: 1440,
    description:
      'Indexación vectorial de segmentos de video y recuperación aumentada por generación para búsqueda semántica.',
    completed: true,
  },
  {
    id: 'ep-4',
    number: 4,
    title: 'Microservicios y Docker para Aulas Virtuales',
    duration: '22:05',
    durationSeconds: 1325,
    savedSeconds: 860, // 14:20
    description:
      'Orquestación de contenedores para desplegar modelos de Procesamiento del Lenguaje Natural (PLN) y servicios de retroalimentación en tiempo real.',
    completed: false,
  },
  {
    id: 'ep-5',
    number: 5,
    title: 'Orquestación con Compose',
    duration: '18:30',
    durationSeconds: 1110,
    savedSeconds: 0,
    description:
      'Configuración avanzada de redes aisladas, volúmenes persistentes y healthchecks para servicios de inferencia.',
    completed: false,
  },
  {
    id: 'ep-6',
    number: 6,
    title: 'Telemetría y Despliegue Cloud',
    duration: '21:10',
    durationSeconds: 1270,
    savedSeconds: 0,
    description:
      'Monitoreo de latencia, registro de puntos de pausa y despliegue escalable en infraestructura en la nube.',
    completed: false,
  },
];

export const INITIAL_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    question:
      '¿Cuál es la ventaja principal de aislar el servicio de inferencia PLN en su propio contenedor Docker?',
    options: [
      {
        letter: 'A',
        text: 'Eliminar la necesidad de definir puertos de red en el servidor',
        isCorrect: false,
      },
      {
        letter: 'B',
        text: 'Escalar GPU/CPU y gestionar dependencias de Python sin afectar la API web',
        isCorrect: true,
      },
      {
        letter: 'C',
        text: 'Evitar que el navegador almacene caché de video HTML5',
        isCorrect: false,
      },
      {
        letter: 'D',
        text: 'Reemplazar por completo las bases de datos relacionales del aula',
        isCorrect: false,
      },
    ],
    correctFeedback:
      '¡Correcto! Separar el motor de inferencia permite asignar recursos de cómputo específicos y evitar conflictos de librerías.',
    incorrectFeedback:
      'Piensa en el aislamiento de dependencias: los modelos PLN requieren librerías pesadas y recursos independientes a la API.',
    reviewTimestamp: '07:10',
  },
  {
    id: 'q-2',
    question:
      'Al desplegar un modelo de PLN dentro de Docker Compose para el aula virtual, ¿qué directiva garantiza que la API espere a que el servicio de inferencia esté listo?',
    options: [
      {
        letter: 'A',
        text: 'Reiniciar el contenedor cada 60 segundos con restart: always',
        isCorrect: false,
      },
      {
        letter: 'B',
        text: 'Definir un healthcheck y usar depends_on con condition: service_healthy',
        isCorrect: true,
      },
      {
        letter: 'C',
        text: 'Exponer todos los puertos internos en el mismo volumen compartido',
        isCorrect: false,
      },
      {
        letter: 'D',
        text: 'Ejecutar el modelo de lenguaje sin límites de memoria RAM',
        isCorrect: false,
      },
    ],
    correctFeedback:
      'Exacto. Combinar healthcheck con service_healthy evita errores de conexión mientras se cargan los pesos del modelo PLN en memoria (visto en el minuto 14:20).',
    incorrectFeedback:
      'Recuerda que depends_on por sí solo no espera a que el modelo PLN termine de cargar; necesitas healthcheck + condition: service_healthy.',
    reviewTimestamp: '14:20',
  },
  {
    id: 'q-3',
    question:
      '¿Qué métrica resulta más útil para detectar si un segmento de videoclase requiere refuerzo adaptativo con Tutor IA?',
    options: [
      {
        letter: 'A',
        text: 'El tamaño total en megabytes del archivo de video original',
        isCorrect: false,
      },
      {
        letter: 'B',
        text: 'El porcentaje de estudiantes que pausan o retroceden en un mismo minuto',
        isCorrect: true,
      },
      {
        letter: 'C',
        text: 'La cantidad de pestañas abiertas en el navegador del docente',
        isCorrect: false,
      },
      {
        letter: 'D',
        text: 'El nombre de la rama principal en el repositorio de código',
        isCorrect: false,
      },
    ],
    correctFeedback:
      '¡Excelente criterio! Los picos de pausa y repetición (como el minuto 14:20) indican alta carga cognitiva donde el Tutor IA puede intervenir.',
    incorrectFeedback:
      'Observa la curva de retención: los picos de pausa y repetición revelan exactamente dónde los estudiantes encuentran mayor dificultad.',
    reviewTimestamp: '19:05',
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'Tutor IA PROFEFLIX',
    isTutor: true,
    time: '14:18',
    text: '¿Necesitas ayuda con el puerto del contenedor de inferencia PLN en el minuto 14:20?',
  },
  {
    id: 'msg-2',
    sender: 'Mateo Silva',
    time: '14:20',
    text: 'Usar healthcheck en Docker Compose resolvió el arranque del modelo.',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Clase en vivo activa',
    detail: 'Taller 4: Microservicios y Docker está transmitiendo ahora.',
    time: 'Hace 5 min',
    unread: true,
    targetRoute: 'player',
  },
  {
    id: 'notif-2',
    title: 'Nueva Evaluación IA disponible',
    detail: 'Cuestionario rápido de Lección 4 listo para completar.',
    time: 'Hace 22 min',
    unread: true,
    targetRoute: 'quiz',
  },
  {
    id: 'notif-3',
    title: 'Microcurso recomendado',
    detail: 'Mantenimiento Preventivo y Correctivo de PCs (3 lecciones).',
    time: 'Hoy',
    unread: true,
    targetRoute: 'microcourse-pc',
  },
];

export const INITIAL_CRUD_COURSES: CrudCourse[] = [
  {
    id: 'c-1',
    title: 'Procesamiento del Lenguaje Natural (PLN)',
    modulesSummary: '6 módulos • 24 videos',
    viewsSummary: '86% • 312 h',
    status: 'Publicado',
  },
  {
    id: 'c-2',
    title: 'Microservicios y Docker para Aulas',
    modulesSummary: '4 módulos • 16 videos',
    viewsSummary: '81% • 284 h',
    status: 'Publicado',
  },
  {
    id: 'c-3',
    title: 'Neurociencia del Aprendizaje Inmersivo',
    modulesSummary: '5 módulos • 18 videos',
    viewsSummary: '64% • 142 h',
    status: 'En revisión',
  },
  {
    id: 'c-4',
    title: 'Mantenimiento Preventivo y Correctivo de PCs',
    modulesSummary: '1 módulo • 3 videos',
    viewsSummary: '91% • 188 h',
    status: 'Publicado',
  },
];

export const INITIAL_CRUD_MODULES: CrudModule[] = [
  {
    id: 'm-1',
    title: 'Módulo 1: Fundamentos PLN y Tokenización',
    courseName: 'Procesamiento del Lenguaje Natural (PLN)',
    lessonsCount: '4 lecciones',
    completionRate: '90%',
    status: 'Publicado',
  },
  {
    id: 'm-2',
    title: 'Módulo 2: LLMs y Prompts Pedagógicos',
    courseName: 'Procesamiento del Lenguaje Natural (PLN)',
    lessonsCount: '6 lecciones',
    completionRate: '75%',
    status: 'Publicado',
  },
  {
    id: 'm-3',
    title: 'Módulo 4: Microservicios y Docker Compose',
    courseName: 'Microservicios y Docker para Aulas',
    lessonsCount: '6 lecciones',
    completionRate: '81%',
    status: 'Publicado',
  },
  {
    id: 'm-4',
    title: 'Módulo 1: Soporte Técnico de Hardware',
    courseName: 'Mantenimiento Preventivo y Correctivo de PCs',
    lessonsCount: '3 lecciones',
    completionRate: '88%',
    status: 'Publicado',
  },
];

export const INITIAL_CRUD_VIDEOS: CrudVideo[] = [
  {
    id: 'v-1',
    title: 'L4: Microservicios y Docker para Aulas Virtuales',
    moduleName: 'Módulo 4: Microservicios y Docker',
    duration: '22:05',
    retention: '86% • 312 h',
    status: 'Publicado',
  },
  {
    id: 'v-2',
    title: 'L7: Arquitectura de Transformers y LLMs',
    moduleName: 'Módulo 2: LLMs y Prompts',
    duration: '25:40',
    retention: '89% • 284 h',
    status: 'Publicado',
  },
  {
    id: 'v-3',
    title: 'Diagnóstico físico y limpieza interna de PCs',
    moduleName: 'Mantenimiento de PCs',
    duration: '14:50',
    retention: '92% • 128 h',
    status: 'Publicado',
  },
  {
    id: 'v-4',
    title: 'Mantenimiento preventivo de software y optimización',
    moduleName: 'Mantenimiento de PCs',
    duration: '16:15',
    retention: '84% • 110 h',
    status: 'En revisión',
  },
];

export const INITIAL_CRUD_USERS: CrudUser[] = [
  {
    id: 'u-1',
    name: 'Camila Rojas',
    email: 'camila.rojas@maestria-ia.edu',
    role: 'Estudiante',
    progress: '78% (14/18 cr.)',
    status: 'Activo',
  },
  {
    id: 'u-2',
    name: 'Mateo Silva',
    email: 'mateo.silva@maestria-ia.edu',
    role: 'Estudiante',
    progress: '72% (13/18 cr.)',
    status: 'Activo',
  },
  {
    id: 'u-3',
    name: 'Valeria Gómez',
    email: 'valeria.gomez@maestria-ia.edu',
    role: 'Estudiante',
    progress: '84% (15/18 cr.)',
    status: 'Activo',
  },
  {
    id: 'u-4',
    name: 'Dr. Carlos Mendoza',
    email: 'carlos.mendoza@maestria-ia.edu',
    role: 'Administrador',
    progress: 'Docente Titular',
    status: 'Activo',
  },
];
