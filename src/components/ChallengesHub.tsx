import React, { useState } from 'react';
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { ConstructionChallenge, SubjectCity, ArchipelagoStats, SubjectCityId, StudyLanguage } from '../types/game';
import { soundEngine } from '../utils/audio';

interface ChallengesHubProps {
  challenges: ConstructionChallenge[];
  cities: SubjectCity[];
  archipelago: ArchipelagoStats;
  selectedStudyLanguage?: StudyLanguage;
  onSelectStudyLanguage?: (lang: StudyLanguage) => void;
  onSelectChallenge: (challenge: ConstructionChallenge) => void;
  onOpenAiForge: () => void;
}

export const ChallengesHub: React.FC<ChallengesHubProps> = ({
  challenges,
  cities,
  archipelago,
  selectedStudyLanguage = 'nl',
  onSelectStudyLanguage,
  onSelectChallenge,
  onOpenAiForge,
}) => {
  const [selectedCityId, setSelectedCityId] = useState<SubjectCityId | 'all'>('all');
  const [targetLangFilter, setTargetLangFilter] = useState<StudyLanguage | 'all'>(selectedStudyLanguage);

  const filtered = challenges.filter((c) => {
    if (selectedCityId !== 'all' && c.cityId !== selectedCityId) {
      return false;
    }
    if (targetLangFilter !== 'all') {
      if (targetLangFilter === 'fr') {
        return c.cityId === 'francais' || c.language === 'fr';
      }
      return c.language === targetLangFilter;
    }
    return true;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto font-sans text-slate-800 dark:text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Centre des Exercices & Pratique
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
            Choisissez la langue ou la matière que vous souhaitez étudier pour accéder aux séries de questions correspondantes.
          </p>
        </div>

        <button
          onClick={() => {
            soundEngine.playClick();
            onOpenAiForge();
          }}
          className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 rounded-lg transition-colors shrink-0 shadow-xs active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Exercice sur-mesure</span>
        </button>
      </div>

      {/* Target Study Language Filter Bar */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Filtrer par langue ou matière :
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            {filtered.length} exercice{filtered.length > 1 ? 's' : ''} disponible{filtered.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: 'nl' as StudyLanguage, label: 'Néerlandais', flag: '🇳🇱' },
            { id: 'en' as StudyLanguage, label: 'Anglais', flag: '🇬🇧' },
            { id: 'es' as StudyLanguage, label: 'Espagnol', flag: '🇪🇸' },
            { id: 'fr' as StudyLanguage, label: 'Français', flag: '🇫🇷' },
            { id: 'all' as const, label: 'Toutes les matières', flag: '🌐' },
          ].map((item) => {
            const isSelected = targetLangFilter === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  soundEngine.playClick();
                  setTargetLangFilter(item.id);
                  if (item.id !== 'all') {
                    onSelectStudyLanguage?.(item.id);
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 shrink-0 border ${
                  isSelected
                    ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold border-transparent shadow-xs'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <span>{item.flag}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Secondary Subject Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
        <button
          onClick={() => {
            soundEngine.playClick();
            setSelectedCityId('all');
          }}
          className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors border ${
            selectedCityId === 'all'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-transparent'
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Toutes les matières ({challenges.length})
        </button>

        {cities.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              soundEngine.playClick();
              setSelectedCityId(c.id);
            }}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors flex items-center gap-1.5 border ${
              selectedCityId === c.id
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-transparent'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span>{c.name}</span>
          </button>
        ))}
      </div>

      {/* Challenges List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((chal) => {
          const isCompleted = archipelago.completedChallengeIds.includes(chal.id);
          const cityInfo = cities.find((c) => c.id === chal.cityId);

          return (
            <div
              key={chal.id}
              className={`rounded-xl border p-5 flex flex-col justify-between transition-colors shadow-xs ${
                isCompleted
                  ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    {cityInfo && (
                      <span className="font-medium text-emerald-700 dark:text-emerald-400">
                        {cityInfo.name}
                      </span>
                    )}
                    {chal.language && (
                      <>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="text-slate-500 dark:text-slate-400 uppercase text-[11px] font-mono">
                          {chal.language === 'nl' && '🇳🇱 NL'}
                          {chal.language === 'en' && '🇬🇧 EN'}
                          {chal.language === 'es' && '🇪🇸 ES'}
                          {chal.language === 'fr' && '🇫🇷 FR'}
                        </span>
                      </>
                    )}
                  </div>

                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Validé</span>
                    </span>
                  ) : (
                    <span className="text-slate-400 text-xs">
                      {chal.questions.length} questions
                    </span>
                  )}
                </div>

                <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-snug">
                  {chal.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {chal.description}
                </p>

                {/* Monument & Mentor info */}
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs">
                  <span className="text-lg">{chal.buildingEmoji}</span>
                  <div className="min-w-0">
                    <span className="text-slate-700 dark:text-slate-300 font-medium truncate block">
                      {chal.buildingName}
                    </span>
                    <span className="text-[11px] text-slate-400 truncate block">
                      Guide : {chal.foreman.name}
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  +{chal.rewardBricks} points
                </span>

                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onSelectChallenge(chal);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5 ${
                    isCompleted
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      : 'bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 text-white shadow-xs'
                  }`}
                >
                  <span>{isCompleted ? 'Réviser' : 'Commencer'}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
