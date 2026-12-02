import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Play,
  ArrowRight,
  BookOpen,
  Calendar,
  Mic,
  Users,
  FileText,
  Award,
  Film,
  MapPin,
  Sparkles,
  ChevronRight,
  Eye,
  EyeOff,
  Trophy,
  Flame,
  RotateCcw,
  Check,
} from 'lucide-react';
import {
  ConstructionChallenge,
  ArchipelagoStats,
  SubjectCity,
  SubjectCityId,
  AmbientTimeOfDay,
  StudyLanguage,
} from '../types/game';
import { soundEngine } from '../utils/audio';
import { SUPPORTED_LANGUAGES, useLanguage } from '../utils/i18n';

interface PlatformPlanViewProps {
  challenges: ConstructionChallenge[];
  archipelago: ArchipelagoStats;
  cities: SubjectCity[];
  onSelectChallenge: (challenge: ConstructionChallenge) => void;
  onOpenCity: (cityId: SubjectCityId) => void;
  onStartWonder: () => void;
  timeOfDay?: AmbientTimeOfDay;
  setTimeOfDay?: (t: AmbientTimeOfDay) => void;
  onOpenJournal?: () => void;
  onOpenMentors?: () => void;
  onOpenCertificate?: () => void;
  onOpenMiniGames?: () => void;
  onOpenHomework?: () => void;
  onOpenPassport?: () => void;
  onOpenPrint?: () => void;
  onOpenVideoDemo?: () => void;
  onOpenDuel?: () => void;
  onOpenCases?: () => void;
  onOpenVoice?: () => void;
  selectedStudyLanguage?: StudyLanguage;
  onSelectStudyLanguage?: (lang: StudyLanguage) => void;
}

interface StepConfig {
  id: string;
  code: string;
  name: string;
  subject: string;
  cityId: SubjectCityId;
  challengeId: string;
  description: string;
  rewardPoints: number;
}

const PROGRAM_STEPS: StepConfig[] = [
  {
    id: 'step_1',
    code: 'Étape 1',
    name: 'Bibliothèque des Grands Textes',
    subject: 'Français',
    cityId: 'francais',
    challengeId: 'chal_fr_1',
    description: 'Lecture, compréhension et découverte des œuvres fondatrices.',
    rewardPoints: 60,
  },
  {
    id: 'step_2',
    code: 'Étape 2',
    name: 'Grande Serre Botanique & Vivant',
    subject: 'Sciences Naturelles',
    cityId: 'sciences',
    challengeId: 'chal_sc_1',
    description: 'Observation du monde vivant, écosystèmes et photosynthèse.',
    rewardPoints: 65,
  },
  {
    id: 'step_3',
    code: 'Étape 3',
    name: 'Institut de Géométrie & Nombres',
    subject: 'Mathématiques',
    cityId: 'maths',
    challengeId: 'chal_ma_1',
    description: 'Calcul réfléchi, figures géométriques et résolution de problèmes.',
    rewardPoints: 65,
  },
  {
    id: 'step_4',
    code: 'Étape 4',
    name: 'Musée des Civilisations',
    subject: 'Histoire',
    cityId: 'histoire',
    challengeId: 'chal_hi_1',
    description: 'Chronologie, inventions majeures et repères historiques.',
    rewardPoints: 65,
  },
  {
    id: 'step_5',
    code: 'Étape 5',
    name: 'Het Nederlands Paviljoen 🇳🇱',
    subject: 'Néerlandais',
    cityId: 'langues',
    challengeId: 'chal_la_nl',
    description: 'Vocabulaire essentiel, formules de politesse et expressions courantes.',
    rewardPoints: 75,
  },
  {
    id: 'step_6',
    code: 'Étape 6',
    name: 'Atelier d’Algorithmique & Logique',
    subject: 'Informatique',
    cityId: 'informatique',
    challengeId: 'chal_in_1',
    description: 'Déduction, suites logiques et pensée algorithmique.',
    rewardPoints: 65,
  },
  {
    id: 'step_7',
    code: 'Étape 7',
    name: 'Pavillon des Figures de Style',
    subject: 'Français & Expression',
    cityId: 'francais',
    challengeId: 'chal_fr_2',
    description: 'Métaphores, comparaisons et enrichissement du vocabulaire.',
    rewardPoints: 65,
  },
  {
    id: 'step_8',
    code: 'Étape 8',
    name: 'Grand Défi Transversal de Synthèse',
    subject: 'Toutes matières',
    cityId: 'francais',
    challengeId: 'chal_grand_wonder',
    description: 'Épreuve finale réunissant sciences, langues, calcul et histoire.',
    rewardPoints: 100,
  },
];

export const PlatformPlanView: React.FC<PlatformPlanViewProps> = ({
  challenges,
  archipelago,
  cities,
  onSelectChallenge,
  onOpenCity,
  onStartWonder,
  onOpenJournal,
  onOpenCertificate,
  onOpenHomework,
  onOpenPrint,
  onOpenVideoDemo,
  onOpenDuel,
  onOpenVoice,
  selectedStudyLanguage = 'nl',
  onSelectStudyLanguage,
}) => {
  const { t } = useLanguage();
  const [showIllustration, setShowIllustration] = useState(false);
  const [filterMode, setFilterMode] = useState<'all' | 'pending' | 'completed'>('all');

  const completedCount = archipelago.completedChallengeIds.length;
  const totalSteps = PROGRAM_STEPS.length;
  const progressPercent = Math.min(100, Math.round((completedCount / totalSteps) * 100));

  // Daily study goal tracking (2 sessions/exercises target per day)
  const todayDateStr = new Date().toISOString().slice(0, 10);
  const dailyGoalKey = `study_daily_completed_${todayDateStr}`;
  const dailyGoalTarget = 2;

  const [dailyGoalCompleted, setDailyGoalCompleted] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(dailyGoalKey);
      if (saved !== null) {
        return parseInt(saved, 10) || 0;
      }
    } catch {}
    return Math.min(dailyGoalTarget, completedCount);
  });

  const [isGoalCelebrated, setIsGoalCelebrated] = useState<boolean>(false);
  const hasTriggeredAnimationRef = useRef<boolean>(false);

  const dailyGoalPercent = Math.min(
    100,
    Math.round((dailyGoalCompleted / dailyGoalTarget) * 100)
  );

  // Trigger subtle, tasteful completion animation
  const triggerSubtleCelebration = (isManual = false) => {
    soundEngine.playSuccess();
    setIsGoalCelebrated(true);

    // Subtle, elegant confetti burst
    confetti({
      particleCount: 38,
      spread: 60,
      origin: { y: 0.65 },
      colors: ['#10B981', '#34D399', '#6EE7B7', '#F59E0B'],
      disableForReducedMotion: true,
      scalar: 0.9,
    });
  };

  // Automatically trigger subtle animation when hitting 100%
  useEffect(() => {
    if (dailyGoalPercent === 100 && !hasTriggeredAnimationRef.current) {
      hasTriggeredAnimationRef.current = true;
      triggerSubtleCelebration(false);
    }
  }, [dailyGoalPercent]);

  const handleIncrementDailyGoal = () => {
    soundEngine.playClick();
    const nextCount = Math.min(dailyGoalTarget, dailyGoalCompleted + 1);
    setDailyGoalCompleted(nextCount);
    try {
      localStorage.setItem(dailyGoalKey, nextCount.toString());
    } catch {}
    if (nextCount === dailyGoalTarget) {
      triggerSubtleCelebration(true);
    }
  };

  const handleResetDailyGoal = () => {
    soundEngine.playClick();
    setDailyGoalCompleted(0);
    hasTriggeredAnimationRef.current = false;
    setIsGoalCelebrated(false);
    try {
      localStorage.setItem(dailyGoalKey, '0');
    } catch {}
  };

  const handleStepClick = (step: StepConfig) => {
    soundEngine.playClick();
    if (step.challengeId === 'chal_grand_wonder') {
      onStartWonder();
      return;
    }
    const chal = challenges.find((c) => c.id === step.challengeId);
    if (chal) {
      onSelectChallenge(chal);
    }
  };

  const filteredSteps = PROGRAM_STEPS.filter((step) => {
    const isDone = archipelago.completedChallengeIds.includes(step.challengeId);
    if (filterMode === 'pending') return !isDone;
    if (filterMode === 'completed') return isDone;
    return true;
  });

  const activeLangInfo =
    SUPPORTED_LANGUAGES.find((l) => l.code === selectedStudyLanguage) || SUPPORTED_LANGUAGES[0];

  return (
    <div className="space-y-8 max-w-6xl mx-auto font-sans text-slate-800 dark:text-slate-100">
      {/* 1. En-tête sobre & accueillant */}
      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Bonjour, {archipelago.mayorName || 'Élève'}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Bienvenue sur Study. Révisez sereinement vos cours, progressez étape par étape et pratiquez les langues à votre rythme.
            </p>
          </div>

          {/* Indicateurs sobres (sans fioritures) */}
          <div className="flex items-center gap-4 sm:gap-6 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {completedCount} <span className="text-sm font-normal text-slate-400">/ {totalSteps}</span>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Étapes validées</div>
            </div>

            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />

            <div>
              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {archipelago.streakDays || 0}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Jours de suite</div>
            </div>

            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />

            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {activeLangInfo.flag} <span className="text-sm font-medium uppercase">{activeLangInfo.code}</span>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Langue d’étude</div>
            </div>
          </div>
        </div>

        {/* Objectif d'étude quotidien avec animation de complétion subtile à 100% */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                dailyGoalPercent === 100
                  ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}>
                {dailyGoalPercent === 100 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Trophy className="w-4 h-4" />
                )}
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>Objectif d’étude du jour</span>
                  <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full font-medium ${
                    dailyGoalPercent === 100
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}>
                    {dailyGoalCompleted} / {dailyGoalTarget} exercices
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {dailyGoalPercent === 100
                    ? 'Objectif quotidien accompli avec succès !'
                    : '2 sessions ou exercices pour maintenir votre régularité.'}
                </div>
              </div>
            </div>

            {/* Actions rapides sur l'objectif quotidien */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              {dailyGoalPercent < 100 ? (
                <button
                  onClick={handleIncrementDailyGoal}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 transition-colors shadow-xs active:scale-95 inline-flex items-center gap-1.5"
                >
                  <span>+ Valider une session</span>
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => triggerSubtleCelebration(true)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-emerald-800 dark:text-emerald-200 bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 transition-colors inline-flex items-center gap-1 active:scale-95"
                    title="Rejouer la célébration subtile"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Rejouer l’animation</span>
                  </button>
                  <button
                    onClick={handleResetDailyGoal}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    title="Réinitialiser l’objectif du jour pour tester à nouveau"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Barre de progression de l'objectif quotidien */}
          <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                dailyGoalPercent === 100
                  ? 'bg-emerald-500 shadow-xs'
                  : 'bg-emerald-600 dark:bg-emerald-500'
              }`}
              style={{ width: `${dailyGoalPercent}%` }}
            />
          </div>

          {/* Bannière de célébration subtile à 100% */}
          {dailyGoalPercent === 100 && (
            <div
              role="status"
              aria-live="polite"
              className="p-4 rounded-xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700/60 shadow-xs flex items-center justify-between gap-3 animate-subtle-celebrate animate-subtle-glow"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
                    Objectif quotidien atteint à 100% !
                  </div>
                  <div className="text-xs text-emerald-700 dark:text-emerald-300/90 truncate">
                    Félicitations pour votre régularité et vos progrès d'aujourd'hui.
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 hidden sm:inline">
                  +50 Points bonus
                </span>
                <button
                  onClick={() => triggerSubtleCelebration(true)}
                  className="px-2.5 py-1 rounded-md text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors"
                >
                  Célébrer ✨
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Barre de progression discrète du programme général */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
            <span>Progression globale du programme</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">{progressPercent}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-slate-700 dark:bg-slate-300 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* 2. Choix rapide de la langue d'étude */}
      <section className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <span>Langue d’étude active :</span>
          <span className="text-emerald-700 dark:text-emerald-400 font-bold">
            {activeLangInfo.flag} {activeLangInfo.name}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {SUPPORTED_LANGUAGES.map((l) => {
            const isSelected = selectedStudyLanguage === l.code;
            return (
              <button
                key={l.code}
                onClick={() => {
                  soundEngine.playClick();
                  onSelectStudyLanguage?.(l.code);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-emerald-600 text-white font-semibold shadow-xs'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                }`}
              >
                <span>{l.flag}</span>
                <span>{l.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Parcours des 8 Étapes du Programme */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Parcours d’apprentissage
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              8 étapes progressives pour couvrir les matières fondamentales et les langues.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1 rounded-md transition-colors ${
                filterMode === 'all'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-medium shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Tous ({totalSteps})
            </button>
            <button
              onClick={() => setFilterMode('pending')}
              className={`px-3 py-1 rounded-md transition-colors ${
                filterMode === 'pending'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-medium shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              À faire ({totalSteps - completedCount})
            </button>
            <button
              onClick={() => setFilterMode('completed')}
              className={`px-3 py-1 rounded-md transition-colors ${
                filterMode === 'completed'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-medium shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Terminés ({completedCount})
            </button>
          </div>
        </div>

        {/* Liste claire et sobre des étapes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredSteps.map((step) => {
            const isCompleted = archipelago.completedChallengeIds.includes(step.challengeId);
            return (
              <div
                key={step.id}
                className={`p-4 rounded-xl border transition-colors flex items-start justify-between gap-3 ${
                  isCompleted
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-500/50'
                }`}
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-500 dark:text-slate-400 font-mono">
                      {step.code}
                    </span>
                    <span className="text-slate-300 dark:text-slate-600">·</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                      {step.subject}
                    </span>
                  </div>

                  <h3 className="font-semibold text-slate-900 dark:text-white text-sm leading-snug truncate">
                    {step.name}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="shrink-0 flex flex-col items-end justify-between h-full pt-0.5">
                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/50">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Terminé</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => handleStepClick(step)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 transition-colors shadow-xs active:scale-95"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Commencer</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Outils d'apprentissage rapides & sobres */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Ateliers & Outils complémentaires
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Pratiquez l’élocution au micro, révisez vos fiches ou organisez vos devoirs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Atelier Oral */}
          {onOpenVoice && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenVoice();
              }}
              className="p-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-left transition-colors space-y-2 group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Mic className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  Atelier Oral
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Prononciation au micro en néerlandais et langues
                </div>
              </div>
            </button>
          )}

          {/* Fiches Flashcards */}
          {onOpenPrint && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenPrint();
              }}
              className="p-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-left transition-colors space-y-2 group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  Fiches Imprimables
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Fiches mémo de poche prêtes à découper
                </div>
              </div>
            </button>
          )}

          {/* Agenda des Devoirs */}
          {onOpenHomework && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenHomework();
              }}
              className="p-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-left transition-colors space-y-2 group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  Cahier de Devoirs
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Noter et cocher vos devoirs scolaires
                </div>
              </div>
            </button>
          )}

          {/* Quiz amical à deux */}
          {onOpenDuel && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenDuel();
              }}
              className="p-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-left transition-colors space-y-2 group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  Quiz à Deux
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Révision chronométrée et amicale à deux joueurs
                </div>
              </div>
            </button>
          )}

          {/* Carnet de cours */}
          {onOpenJournal && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenJournal();
              }}
              className="p-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-left transition-colors space-y-2 group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  Carnet de Notes
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Astuces méthodologiques et mémos de cours
                </div>
              </div>
            </button>
          )}

          {/* Attestation d'Étude */}
          {onOpenCertificate && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenCertificate();
              }}
              className="p-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-left transition-colors space-y-2 group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  Attestation d’Étude
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Consulter et imprimer votre brevet officiel
                </div>
              </div>
            </button>
          )}

          {/* Vidéo Démo */}
          {onOpenVideoDemo && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenVideoDemo();
              }}
              className="p-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-left transition-colors space-y-2 group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Film className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  Démo 1 minute
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Visite guidée rapide de l’application
                </div>
              </div>
            </button>
          )}

          {/* Option Carte Illustrée */}
          <button
            onClick={() => {
              soundEngine.playClick();
              setShowIllustration((prev) => !prev);
            }}
            className="p-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-left transition-colors space-y-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              {showIllustration ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </div>
            <div>
              <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {showIllustration ? 'Masquer la carte' : 'Carte illustrée'}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Afficher le panorama illustré de la montagne
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* 5. Carte Illustrée (Dépliable proprement à la demande) */}
      {showIllustration && (
        <section className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium">Panorama illustré du parcours d’apprentissage</span>
            <button
              onClick={() => setShowIllustration(false)}
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Fermer
            </button>
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 max-h-[460px]">
            <img
              src="/assets/aistudio/image_1dd7a2b3.png"
              alt="Carte du parcours Study"
              className="w-full h-full object-cover"
            />
          </div>
        </section>
      )}
    </div>
  );
};
