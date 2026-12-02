import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Film,
  Globe,
  ChevronDown,
  Check,
  BookOpen,
} from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { ArchipelagoStats, SubjectCity } from '../types/game';
import { PlatformTab } from './Sidebar';
import { SUPPORTED_LANGUAGES, StudyLanguage, useLanguage } from '../utils/i18n';

interface NavbarProps {
  currentTab: PlatformTab;
  setCurrentTab: (tab: PlatformTab) => void;
  archipelago: ArchipelagoStats;
  currentCity: SubjectCity;
  onOpenProfile: () => void;
  onOpenAiForge: () => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  onOpenVideoDemo?: () => void;
  onOpenDuel?: () => void;
  onOpenCases?: () => void;
  onOpenVoice?: () => void;
  selectedStudyLanguage?: StudyLanguage;
  onSelectStudyLanguage?: (lang: StudyLanguage) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  archipelago,
  currentCity,
  onOpenProfile,
  isMuted,
  setIsMuted,
  theme = 'dark',
  onToggleTheme,
  onOpenVideoDemo,
  selectedStudyLanguage = 'nl',
  onSelectStudyLanguage,
}) => {
  const { lang: currentLang, t, setLanguage: handleSetLang } = useLanguage();
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    if (isLangMenuOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isLangMenuOpen]);

  const activeLangInfo =
    SUPPORTED_LANGUAGES.find((l) => l.code === (selectedStudyLanguage || currentLang)) ||
    SUPPORTED_LANGUAGES[0];

  const handleSelectLanguage = (langCode: StudyLanguage) => {
    soundEngine.playClick();
    handleSetLang(langCode);
    onSelectStudyLanguage?.(langCode);
    setIsLangMenuOpen(false);
  };

  const handleToggleSound = () => {
    if (!isMuted) {
      soundEngine.playClick();
    }
    const newState = soundEngine.toggleMute();
    setIsMuted(newState);
  };

  const navItems = [
    { id: 'plan' as PlatformTab, label: t.tabPlan },
    { id: 'city' as PlatformTab, label: t.tabCity },
    { id: 'challenges' as PlatformTab, label: t.tabChallenges },
    { id: 'schedule' as PlatformTab, label: t.tabSchedule },
    { id: 'focus' as PlatformTab, label: t.tabFocus },
    { id: 'wonder' as PlatformTab, label: t.tabWonder },
    { id: 'shop' as PlatformTab, label: t.tabShop },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3 text-slate-800 dark:text-slate-100 select-none transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Zone 1: Clean, sober Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => {
              soundEngine.playClick();
              setCurrentTab('plan');
            }}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-600 dark:bg-emerald-500 flex items-center justify-center text-white shrink-0 shadow-xs">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white block leading-none font-sans group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                Study
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-sans tracking-tight block mt-0.5">
                Espace d’apprentissage & de langues
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Simple & Sober Study Language Selector (Desktop) */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 text-xs">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 pr-1">
            Étudier :
          </span>
          {SUPPORTED_LANGUAGES.map((l) => {
            const isSelected = (selectedStudyLanguage || currentLang) === l.code;
            return (
              <button
                key={l.code}
                onClick={() => handleSelectLanguage(l.code)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950 shadow-xs font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-700/60'
                }`}
                title={`Étudier en ${l.name} (${l.description})`}
              >
                <span>{l.flag}</span>
                <span>{l.name}</span>
              </button>
            );
          })}
        </div>

        {/* Zone 3: Essential Controls (Demo, Audio, Theme, Profile) */}
        <div className="flex items-center gap-2 shrink-0">
          {/* 1-Minute Video Demo Button (Simple & discreet) */}
          {onOpenVideoDemo && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenVideoDemo();
              }}
              aria-label="Voir la vidéo démo de 1 minute"
              title="Regarder la vidéo démo de 1 minute sur l'utilisation de Study"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors"
            >
              <Film className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Démo 1 min</span>
            </button>
          )}

          {/* Audio Mute Button */}
          <button
            onClick={handleToggleSound}
            aria-pressed={isMuted}
            aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
            title={isMuted ? 'Son coupé. Cliquez pour activer.' : 'Couper le son.'}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
              isMuted
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-rose-500" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
            )}
            <span className="hidden lg:inline">{isMuted ? 'Muet' : 'Audio'}</span>
          </button>

          {/* Bouton 'Mode Sombre' / 'Mode Clair' avec animation fluide */}
          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre'}
              title={theme === 'dark' ? 'Passer en Mode Clair ☀️' : 'Passer en Mode Sombre 🌙'}
              className="group flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all duration-300 ease-out active:scale-95 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 shadow-xs cursor-pointer shrink-0"
            >
              {/* Indicateur à glissière tactile et fluide */}
              <div
                className={`relative w-8 h-4 rounded-full transition-colors duration-300 flex items-center p-0.5 ${
                  theme === 'dark' ? 'bg-emerald-600/80 dark:bg-emerald-500/30' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-3 h-3 rounded-full shadow-xs transition-transform duration-300 ease-out flex items-center justify-center ${
                    theme === 'dark'
                      ? 'translate-x-4 bg-emerald-400 text-slate-950'
                      : 'translate-x-0 bg-white text-amber-500'
                  }`}
                >
                  {theme === 'dark' ? (
                    <Moon className="w-2 h-2 fill-current" />
                  ) : (
                    <Sun className="w-2 h-2 fill-current" />
                  )}
                </div>
              </div>

              {/* Libellé clair : 'Mode Sombre' en mode clair pour inciter à l'activation, 'Mode Clair' en mode sombre */}
              <span className="whitespace-nowrap font-medium text-xs select-none">
                {theme === 'dark' ? 'Mode Clair' : 'Mode Sombre'}
              </span>
            </button>
          )}

          {/* Language Dropdown for smaller screens */}
          <div className="relative md:hidden" ref={langMenuRef}>
            <button
              onClick={() => {
                soundEngine.playClick();
                setIsLangMenuOpen((prev) => !prev);
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200"
              title="Choisir la langue d'étude"
            >
              <span>{activeLangInfo.flag}</span>
              <span className="uppercase text-[11px] font-semibold">{activeLangInfo.code}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {isLangMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-1.5 z-50 space-y-1">
                <div className="px-2 py-1 text-[10px] uppercase font-semibold text-slate-400">
                  Langue d’étude
                </div>
                {SUPPORTED_LANGUAGES.map((lang) => {
                  const isSelected = lang.code === selectedStudyLanguage;
                  return (
                    <button
                      key={lang.code}
                      onClick={() => handleSelectLanguage(lang.code)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors text-left ${
                        isSelected
                          ? 'bg-emerald-600 text-white font-medium'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Student Profile (Simple & Sober) */}
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenProfile();
            }}
            className="flex items-center gap-2 p-1 sm:px-2.5 sm:py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-xs transition-colors shrink-0 group"
            title="Consulter le profil élève"
          >
            <div className="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-900/60 border border-emerald-300 dark:border-emerald-700 flex items-center justify-center text-emerald-800 dark:text-emerald-200 font-semibold text-xs shrink-0">
              {archipelago.mayorName?.charAt(0) || 'E'}
            </div>
            <div className="hidden xl:block text-left leading-none">
              <div className="text-xs font-semibold text-slate-900 dark:text-white truncate max-w-[100px]">
                {archipelago.mayorName || 'Élève'}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                Niveau {archipelago.level}
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Tab Navigation */}
      <div className="md:hidden flex items-center gap-1 overflow-x-auto pt-2 mt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              soundEngine.playClick();
              setCurrentTab(item.id);
            }}
            className={`px-3 py-1 rounded-md whitespace-nowrap shrink-0 transition-colors ${
              currentTab === item.id
                ? 'bg-emerald-600 text-white font-medium'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
};
