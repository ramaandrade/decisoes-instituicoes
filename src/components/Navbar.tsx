import React from 'react';
import { Landmark, Award, RotateCcw, HelpCircle } from 'lucide-react';
import { ActType, Badge } from '../types/simulation';
import { playClickSound } from '../utils/soundEffects';

interface NavbarProps {
  currentAct: ActType;
  onNavigate: (act: ActType) => void;
  badges: Badge[];
  onOpenBadges: () => void;
  onOpenGlossary: () => void;
  onReset: () => void;
  audioEnabled: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentAct,
  onNavigate,
  badges,
  onOpenBadges,
  onOpenGlossary,
  onReset,
  audioEnabled
}) => {
  const steps: Array<{ id: ActType; label: string; shortLabel: string; num: string }> = [
    { id: 'intro', label: 'Introdução', shortLabel: 'Início', num: '0' },
    { id: 'act1', label: 'Ato 1: Termômetro', shortLabel: 'Ato 1', num: '1' },
    { id: 'act2', label: 'Ato 2: Roda das Crises', shortLabel: 'Ato 2', num: '2' },
    { id: 'act3', label: 'Ato 3: Painel Institucional', shortLabel: 'Ato 3', num: '3' },
    { id: 'report', label: 'Relatório Síntese', shortLabel: 'Relatório', num: '4' },
  ];

  const unlockedBadgesCount = badges.filter(b => b.unlocked).length;

  return (
    <header className="bg-slate-900/95 border-b border-slate-800 sticky top-0 z-40 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo & Product Name */}
          <button
            type="button"
            onClick={() => {
              playClickSound(audioEnabled);
              onNavigate('intro');
            }}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-indigo-600 p-0.5 shadow-md shadow-emerald-950/40 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Landmark className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div>
              <div className="font-extrabold text-sm sm:text-base text-slate-100 group-hover:text-emerald-400 transition-colors tracking-tight flex items-center gap-1.5">
                <span>Decisões & Instituições</span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-300">
                  Simulador Crítico
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Finanças Populares, Vieses & Economia Institucional
              </p>
            </div>
          </button>

          {/* Stepper Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-950/70 p-1 rounded-xl border border-slate-800" aria-label="Etapas da simulação">
            {steps.map(step => {
              const isActive = currentAct === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    playClickSound(audioEnabled);
                    onNavigate(step.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-950'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                  aria-current={isActive ? 'step' : undefined}
                >
                  <span className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center ${isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}`}>
                    {step.num}
                  </span>
                  <span>{step.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Actions & Badges */}
          <div className="flex items-center gap-2">
            {/* Badges button */}
            <button
              type="button"
              onClick={() => {
                playClickSound(audioEnabled);
                onOpenBadges();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
              title="Ver selos e conquistas"
            >
              <Award className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Selos:</span>
              <span className="font-bold text-amber-300">{unlockedBadgesCount}/{badges.length}</span>
            </button>

            {/* Glossary button */}
            <button
              type="button"
              onClick={() => {
                playClickSound(audioEnabled);
                onOpenGlossary();
              }}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-indigo-950/70 hover:bg-indigo-900 text-indigo-300 text-xs font-medium border border-indigo-700/50 transition-colors flex items-center gap-1"
              title="Abrir Glossário Teórico"
            >
              <HelpCircle className="w-4 h-4" />
              <span className="hidden md:inline">Glossário</span>
            </button>

            {/* Reset simulation */}
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Deseja reiniciar a simulação desde o início? Suas respostas serão resetadas.')) {
                  onReset();
                }
              }}
              className="p-1.5 text-slate-400 hover:text-rose-400 rounded-xl hover:bg-slate-800 transition-colors"
              title="Reiniciar Simulação"
              aria-label="Reiniciar Simulação"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Step Bar */}
        <div className="flex lg:hidden overflow-x-auto py-2 gap-1 border-t border-slate-800 no-scrollbar" aria-label="Etapas da simulação (Mobile)">
          {steps.map(step => {
            const isActive = currentAct === step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  playClickSound(audioEnabled);
                  onNavigate(step.id);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium shrink-0 transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white font-bold'
                    : 'bg-slate-950/60 text-slate-400 border border-slate-800'
                }`}
              >
                {step.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
