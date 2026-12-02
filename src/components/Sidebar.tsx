import React from 'react';
import {
  LayoutDashboard,
  Building2,
  BookOpen,
  Calendar,
  Coffee,
  Crown,
  Gift,
  Mic,
  Users,
  Sparkles,
} from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { useLanguage } from '../utils/i18n';

export type PlatformTab =
  | 'plan'
  | 'city'
  | 'challenges'
  | 'wonder'
  | 'schedule'
  | 'focus'
  | 'shop';

interface SidebarProps {
  currentTab: PlatformTab;
  setCurrentTab: (tab: PlatformTab) => void;
  onOpenAiForge: () => void;
  onOpenDuel?: () => void;
  onOpenCases?: () => void;
  onOpenVoice?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  setCurrentTab,
  onOpenAiForge,
  onOpenDuel,
  onOpenVoice,
}) => {
  const { t } = useLanguage();

  const mainNavItems = [
    {
      id: 'plan' as const,
      label: t.tabPlan,
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'city' as const,
      label: t.tabCity,
      icon: <Building2 className="w-4 h-4" />,
    },
    {
      id: 'challenges' as const,
      label: t.tabChallenges,
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: 'schedule' as const,
      label: t.tabSchedule,
      icon: <Calendar className="w-4 h-4" />,
    },
    {
      id: 'focus' as const,
      label: t.tabFocus,
      icon: <Coffee className="w-4 h-4" />,
    },
    {
      id: 'wonder' as const,
      label: t.tabWonder,
      icon: <Crown className="w-4 h-4" />,
    },
    {
      id: 'shop' as const,
      label: t.tabShop,
      icon: <Gift className="w-4 h-4" />,
    },
  ];

  return (
    <aside className="w-16 md:w-60 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between py-5 px-3 shrink-0 z-30 select-none transition-colors duration-200">
      <div className="space-y-6">
        {/* Top Logo (Simple & Sober) */}
        <button
          onClick={() => {
            soundEngine.playClick();
            setCurrentTab('plan');
          }}
          className="w-full flex items-center gap-3 px-2 py-1 text-left group"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-600 dark:bg-emerald-500 flex items-center justify-center text-white shrink-0 shadow-xs">
            <BookOpen className="w-4 h-4 text-white" />
          </div>

          <div className="hidden md:block min-w-0">
            <span className="text-base font-bold text-slate-900 dark:text-white tracking-tight leading-none block group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              Study
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
              Apprentissage & Langues
            </span>
          </div>
        </button>

        {/* Primary Navigation Links */}
        <nav className="space-y-1">
          {mainNavItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  soundEngine.playClick();
                  setCurrentTab(item.id);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 font-semibold border border-emerald-200 dark:border-emerald-800/60'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
                title={item.label}
              >
                <div
                  className={`shrink-0 ${
                    isActive ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {item.icon}
                </div>
                <span className="hidden md:inline truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Secondary Quick Practice Modals */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1">
          <div className="hidden md:block px-3 py-1 text-[10px] uppercase font-semibold text-slate-400 dark:text-slate-500">
            Ateliers
          </div>

          {onOpenVoice && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenVoice();
              }}
              className="w-full flex items-center justify-center md:justify-start gap-2.5 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 text-xs transition-colors"
              title="Atelier oral & prononciation"
            >
              <Mic className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="hidden md:inline truncate">Atelier oral</span>
            </button>
          )}

          {onOpenDuel && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenDuel();
              }}
              className="w-full flex items-center justify-center md:justify-start gap-2.5 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 text-xs transition-colors"
              title="Quiz révision à deux"
            >
              <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="hidden md:inline truncate">Quiz à deux</span>
            </button>
          )}
        </div>
      </div>

      {/* Bottom Action: Create Custom Exercise */}
      <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={() => {
            soundEngine.playClick();
            onOpenAiForge();
          }}
          className="w-full flex items-center justify-center md:justify-start gap-2 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-medium border border-slate-200 dark:border-slate-700 transition-colors"
          title="Créer un exercice sur-mesure"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="hidden md:inline truncate">Exercice sur-mesure</span>
        </button>
      </div>
    </aside>
  );
};
