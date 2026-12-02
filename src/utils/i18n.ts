import { useState, useEffect } from 'react';

export type StudyLanguage = 'fr' | 'nl' | 'en' | 'es';

export interface LanguageInfo {
  code: StudyLanguage;
  name: string;
  nativeName: string;
  flag: string;
  voiceLang: string;
  description: string;
}

export const SUPPORTED_LANGUAGES: LanguageInfo[] = [
  {
    code: 'fr',
    name: 'Français',
    nativeName: 'Français',
    flag: '🇫🇷',
    voiceLang: 'fr-FR',
    description: 'Langue principale d’apprentissage',
  },
  {
    code: 'nl',
    name: 'Néerlandais',
    nativeName: 'Nederlands',
    flag: '🇳🇱',
    voiceLang: 'nl-NL',
    description: 'Woordenschat, zinnen & basis grammatica',
  },
  {
    code: 'en',
    name: 'Anglais',
    nativeName: 'English',
    flag: '🇬🇧',
    voiceLang: 'en-US',
    description: 'Vocabulary, idioms & daily conversation',
  },
  {
    code: 'es',
    name: 'Espagnol',
    nativeName: 'Español',
    flag: '🇪🇸',
    voiceLang: 'es-ES',
    description: 'Vocabulario, expresiones y cultura',
  },
];

export interface TranslationDictionary {
  appName: string;
  appSubtitle: string;
  systemOperational: string;
  muteAll: string;
  unmuteAll: string;
  soundOn: string;
  soundMuted: string;
  searchPlaceholder: string;
  studyLanguage: string;
  switchLanguage: string;
  // Tabs
  tabPlan: string;
  tabCity: string;
  tabChallenges: string;
  tabSchedule: string;
  tabWonder: string;
  tabFocus: string;
  tabShop: string;
  // Plan
  operationalProgress: string;
  waypointsCompleted: string;
  alpineObjective: string;
  interventionsAndSites: string;
  allFilter: string;
  pendingFilter: string;
  discipline: string;
  station: string;
  action: string;
  start: string;
  done: string;
  cityTelemetry: string;
  streakDays: string;
  level: string;
  // Challenges
  incidentHubTitle: string;
  incidentHubDesc: string;
  createCustomDistrict: string;
  allCities: string;
  deployBuilding: string;
  mentor: string;
  questionsCount: string;
  intervene: string;
  review: string;
  // Flashcards
  flashcardsTitle: string;
  flashcardsDesc: string;
  filterAllLang: string;
  filterDutch: string;
  filterFrench: string;
  filterEnglish: string;
  filterSpanish: string;
  listenSpeech: string;
  // Audio
  audioVoiceLang: string;
  // New features
  duel1v1: string;
  caseOpening: string;
  voiceChallenge: string;
  videoDemo: string;
  memoNotebook: string;
  miniGames: string;
  homework: string;
  certificate: string;
  passport: string;
  coins: string;
  bricks: string;
  flowers: string;
  activeMission: string;
  season1: string;
  studyTargetLang: string;
  chooseStudyLang: string;
}

export const TRANSLATIONS: Record<StudyLanguage, TranslationDictionary> = {
  fr: {
    appName: 'Study',
    appSubtitle: 'Espace d’apprentissage & de révision',
    systemOperational: '6 matières au programme',
    muteAll: 'Couper le son',
    unmuteAll: 'Activer le son',
    soundOn: 'Son activé',
    soundMuted: 'Son coupé',
    searchPlaceholder: 'Rechercher un cours, une notion, un exercice...',
    studyLanguage: 'Langue de l’interface',
    switchLanguage: 'Changer de langue',
    tabPlan: 'Tableau de bord',
    tabCity: 'Matières',
    tabChallenges: 'Exercices',
    tabSchedule: 'Flashcards',
    tabWonder: 'Grand Défi',
    tabFocus: 'Concentration',
    tabShop: 'Récompenses',
    operationalProgress: 'Progression générale',
    waypointsCompleted: 'étapes validées',
    alpineObjective: 'Programme complet des 8 étapes',
    interventionsAndSites: 'Exercices du programme',
    allFilter: 'Tous',
    pendingFilter: 'À faire',
    discipline: 'Matière',
    station: 'Étape',
    action: 'Action',
    start: 'Commencer',
    done: 'Terminé',
    cityTelemetry: 'Progression par matière',
    streakDays: 'j. de suite',
    level: 'Niveau',
    incidentHubTitle: 'Centre d’entraînement & Exercices',
    incidentHubDesc: 'Sélectionnez une matière ou une langue pour vous entraîner et tester vos connaissances.',
    createCustomDistrict: 'Créer un exercice personnalisé',
    allCities: 'Toutes les matières',
    deployBuilding: 'Valide',
    mentor: 'Professeur & Mentor',
    questionsCount: 'questions',
    intervene: 'S’entraîner',
    review: 'Réviser',
    flashcardsTitle: 'Fiches mémo & Flashcards',
    flashcardsDesc: 'Révisez votre vocabulaire en néerlandais, anglais, espagnol et français.',
    filterAllLang: 'Toutes les langues',
    filterDutch: 'Néerlandais 🇳🇱',
    filterFrench: 'Français 🇫🇷',
    filterEnglish: 'Anglais 🇬🇧',
    filterSpanish: 'Espagnol 🇪🇸',
    listenSpeech: 'Écouter la prononciation',
    audioVoiceLang: 'fr-FR',
    duel1v1: 'Quiz révision à deux',
    caseOpening: 'Récompenses',
    voiceChallenge: 'Atelier oral & micro',
    videoDemo: 'Démo 1 min',
    memoNotebook: 'Carnet de cours',
    miniGames: 'Exercices express (60s)',
    homework: 'Cahier de devoirs',
    certificate: 'Attestation d’étude',
    passport: 'Passeport linguistique',
    coins: 'Points',
    bricks: 'Briques d’étude',
    flowers: 'Étoiles',
    activeMission: 'Étape actuelle',
    season1: 'Année scolaire',
    studyTargetLang: 'Langue d’étude',
    chooseStudyLang: 'Choisir la langue à étudier',
  },
  nl: {
    appName: 'Study',
    appSubtitle: 'Leer- en herhalingsplatform',
    systemOperational: '6 vakken op het programma',
    muteAll: 'Geluid dempen',
    unmuteAll: 'Geluid aan',
    soundOn: 'Geluid aan',
    soundMuted: 'Geluid gedempt',
    searchPlaceholder: 'Zoek een les, begrip of oefening...',
    studyLanguage: 'Interfacetaal',
    switchLanguage: 'Taal wijzigen',
    tabPlan: 'Overzicht',
    tabCity: 'Schoolvakken',
    tabChallenges: 'Oefeningen',
    tabSchedule: 'Woordenlijsten',
    tabWonder: 'Eindopdracht',
    tabFocus: 'Concentratie',
    tabShop: 'Beloningen',
    operationalProgress: 'Algemene voortgang',
    waypointsCompleted: 'stappen voltooid',
    alpineObjective: 'Volledig programma met 8 stappen',
    interventionsAndSites: 'Programmaoefeningen',
    allFilter: 'Alles',
    pendingFilter: 'Te doen',
    discipline: 'Vak',
    station: 'Stap',
    action: 'Actie',
    start: 'Starten',
    done: 'Klaar',
    cityTelemetry: 'Voortgang per vak',
    streakDays: 'dagen reeks',
    level: 'Niveau',
    incidentHubTitle: 'Oefencentrum & Vragen',
    incidentHubDesc: 'Kies een vak of taal om te oefenen en je kennis te testen.',
    createCustomDistrict: 'Aangepaste oefening maken',
    allCities: 'Alle vakken',
    deployBuilding: 'Bouwt',
    mentor: 'Docent & Mentor',
    questionsCount: 'vragen',
    intervene: 'Oefenen',
    review: 'Herhalen',
    flashcardsTitle: 'Geheugenkaarten & Herhaling',
    flashcardsDesc: 'Oefen je woordenschat in het Nederlands, Frans, Engels en Spaans.',
    filterAllLang: 'Alle talen',
    filterDutch: 'Nederlands 🇳🇱',
    filterFrench: 'Frans 🇫🇷',
    filterEnglish: 'Engels 🇬🇧',
    filterSpanish: 'Spaans 🇪🇸',
    listenSpeech: 'Beluister uitspraak',
    audioVoiceLang: 'nl-NL',
    duel1v1: 'Vriendschappelijke quiz',
    caseOpening: 'Beloningen',
    voiceChallenge: 'Mondelinge oefening',
    videoDemo: 'Demo 1 min',
    memoNotebook: 'Lesnotities',
    miniGames: 'Korte oefeningen (60s)',
    homework: 'Huiswerkagenda',
    certificate: 'Officieel getuigschrift',
    passport: 'Talenpaspoort',
    coins: 'Punten',
    bricks: 'Bouwstenen',
    flowers: 'Sterren',
    activeMission: 'Huidige stap',
    season1: 'Schooljaar',
    studyTargetLang: 'Studietaal',
    chooseStudyLang: 'Kies de taal om te studeren',
  },
  en: {
    appName: 'Study',
    appSubtitle: 'Learning & revision platform',
    systemOperational: '6 core subjects',
    muteAll: 'Mute audio',
    unmuteAll: 'Unmute audio',
    soundOn: 'Audio on',
    soundMuted: 'Audio muted',
    searchPlaceholder: 'Search a lesson, topic or exercise...',
    studyLanguage: 'Interface language',
    switchLanguage: 'Switch language',
    tabPlan: 'Dashboard',
    tabCity: 'Subjects',
    tabChallenges: 'Exercises',
    tabSchedule: 'Flashcards',
    tabWonder: 'Final Project',
    tabFocus: 'Focus Room',
    tabShop: 'Rewards',
    operationalProgress: 'Overall progress',
    waypointsCompleted: 'steps completed',
    alpineObjective: 'Complete 8-step curriculum',
    interventionsAndSites: 'Course exercises',
    allFilter: 'All',
    pendingFilter: 'To do',
    discipline: 'Subject',
    station: 'Step',
    action: 'Action',
    start: 'Start',
    done: 'Done',
    cityTelemetry: 'Subject progress',
    streakDays: 'd. streak',
    level: 'Level',
    incidentHubTitle: 'Practice & Exercise Center',
    incidentHubDesc: 'Pick a subject or language to test your understanding and practice at your pace.',
    createCustomDistrict: 'Create custom exercise',
    allCities: 'All subjects',
    deployBuilding: 'Unlocks',
    mentor: 'Teacher & Mentor',
    questionsCount: 'questions',
    intervene: 'Practice',
    review: 'Review',
    flashcardsTitle: 'Revision Flashcards',
    flashcardsDesc: 'Practice vocabulary in Dutch, English, Spanish, and French.',
    filterAllLang: 'All languages',
    filterDutch: 'Dutch 🇳🇱',
    filterFrench: 'French 🇫🇷',
    filterEnglish: 'English 🇬🇧',
    filterSpanish: 'Spanish 🇪🇸',
    listenSpeech: 'Listen to pronunciation',
    audioVoiceLang: 'en-US',
    duel1v1: 'Friendly study quiz',
    caseOpening: 'Rewards',
    voiceChallenge: 'Oral practice & mic',
    videoDemo: '1-min demo',
    memoNotebook: 'Course notes',
    miniGames: 'Quick exercises (60s)',
    homework: 'Homework planner',
    certificate: 'Study Certificate',
    passport: 'Language Passport',
    coins: 'Points',
    bricks: 'Study bricks',
    flowers: 'Stars',
    activeMission: 'Current step',
    season1: 'School year',
    studyTargetLang: 'Study language',
    chooseStudyLang: 'Choose language to study',
  },
  es: {
    appName: 'Study',
    appSubtitle: 'Espacio de aprendizaje y repaso',
    systemOperational: '6 asignaturas del curso',
    muteAll: 'Silenciar sonido',
    unmuteAll: 'Activar sonido',
    soundOn: 'Sonido activo',
    soundMuted: 'Sonido silenciado',
    searchPlaceholder: 'Buscar lección, tema o ejercicio...',
    studyLanguage: 'Idioma de la interfaz',
    switchLanguage: 'Cambiar de idioma',
    tabPlan: 'Panel principal',
    tabCity: 'Asignaturas',
    tabChallenges: 'Ejercicios',
    tabSchedule: 'Tarjetas',
    tabWonder: 'Gran Proyecto',
    tabFocus: 'Concentración',
    tabShop: 'Recompensas',
    operationalProgress: 'Progreso general',
    waypointsCompleted: 'etapas completadas',
    alpineObjective: 'Programa completo de 8 etapas',
    interventionsAndSites: 'Ejercicios del curso',
    allFilter: 'Todos',
    pendingFilter: 'Por hacer',
    discipline: 'Materia',
    station: 'Etapa',
    action: 'Acción',
    start: 'Comenzar',
    done: 'Hecho',
    cityTelemetry: 'Progreso por materia',
    streakDays: 'd. racha',
    level: 'Nivel',
    incidentHubTitle: 'Centro de Práctica y Ejercicios',
    incidentHubDesc: 'Selecciona una materia o idioma para practicar y afianzar tus conocimientos.',
    createCustomDistrict: 'Crear ejercicio personalizado',
    allCities: 'Todas las materias',
    deployBuilding: 'Desbloquea',
    mentor: 'Profesor y Mentor',
    questionsCount: 'preguntas',
    intervene: 'Practicar',
    review: 'Repasar',
    flashcardsTitle: 'Tarjetas de memoria y repaso',
    flashcardsDesc: 'Repasa vocabulario en neerlandés, inglés, español y francés.',
    filterAllLang: 'Todos los idiomas',
    filterDutch: 'Neerlandés 🇳🇱',
    filterFrench: 'Francés 🇫🇷',
    filterEnglish: 'Inglés 🇬🇧',
    filterSpanish: 'Español 🇪🇸',
    listenSpeech: 'Escuchar pronunciación',
    audioVoiceLang: 'es-ES',
    duel1v1: 'Quiz amistoso a dos',
    caseOpening: 'Recompensas',
    voiceChallenge: 'Práctica oral con micro',
    videoDemo: 'Demo 1 min',
    memoNotebook: 'Cuaderno de notas',
    miniGames: 'Ejercicios rápidos (60s)',
    homework: 'Agenda de deberes',
    certificate: 'Certificado oficial',
    passport: 'Pasaporte de idiomas',
    coins: 'Puntos',
    bricks: 'Ladrillos de estudio',
    flowers: 'Estrellas',
    activeMission: 'Etapa actual',
    season1: 'Curso escolar',
    studyTargetLang: 'Idioma de estudio',
    chooseStudyLang: 'Elegir idioma para estudiar',
  },
};

type LanguageListener = (lang: StudyLanguage) => void;

class I18nManager {
  private currentLang: StudyLanguage = 'fr';
  private listeners: Set<LanguageListener> = new Set();

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('studyquest_study_lang') as StudyLanguage;
        if (saved && TRANSLATIONS[saved]) {
          this.currentLang = saved;
        }
      } catch {}
    }
  }

  public getLanguage(): StudyLanguage {
    return this.currentLang;
  }

  public getLanguageInfo(): LanguageInfo {
    return SUPPORTED_LANGUAGES.find((l) => l.code === this.currentLang) || SUPPORTED_LANGUAGES[0];
  }

  public setLanguage(lang: StudyLanguage) {
    if (this.currentLang === lang) return;
    this.currentLang = lang;
    try {
      localStorage.setItem('studyquest_study_lang', lang);
    } catch {}
    this.notify();
  }

  public t(): TranslationDictionary {
    return TRANSLATIONS[this.currentLang] || TRANSLATIONS.fr;
  }

  public subscribe(listener: LanguageListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    for (const listener of this.listeners) {
      try {
        listener(this.currentLang);
      } catch (err) {
        console.error(err);
      }
    }
  }
}

export const i18n = new I18nManager();

/**
 * React hook to reactively consume translations and language updates across components
 */
export function useLanguage() {
  const [lang, setLang] = useState<StudyLanguage>(() => i18n.getLanguage());

  useEffect(() => {
    return i18n.subscribe((newLang) => {
      setLang(newLang);
    });
  }, []);

  return {
    lang,
    t: i18n.t(),
    setLanguage: (newLang: StudyLanguage) => i18n.setLanguage(newLang),
    langInfo: i18n.getLanguageInfo(),
    supportedLanguages: SUPPORTED_LANGUAGES,
  };
}
