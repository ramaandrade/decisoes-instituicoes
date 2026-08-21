import React from 'react';
import { Wallet, Utensils, HeartPulse, Award, AlertTriangle } from 'lucide-react';
import { ResilienceMetrics, Badge } from '../types/simulation';

interface ScoreCardProps {
  metrics: ResilienceMetrics;
  badges: Badge[];
  onOpenBadges: () => void;
  variant?: 'floating' | 'inline';
}

export const ScoreCard: React.FC<ScoreCardProps> = ({
  metrics,
  badges,
  onOpenBadges,
  variant = 'floating'
}) => {
  const unlockedCount = badges.filter(b => b.unlocked).length;

  // Derive stress level based on psychological relief and budget
  const getStressLevel = () => {
    if (metrics.psychologicalRelief < 30 || metrics.budget < 200) return { label: 'Crítico', color: 'text-rose-400 bg-rose-950/80 border-rose-700' };
    if (metrics.psychologicalRelief < 55 || metrics.budget < 500) return { label: 'Alto', color: 'text-amber-400 bg-amber-950/80 border-amber-700' };
    if (metrics.psychologicalRelief < 80) return { label: 'Moderado', color: 'text-yellow-300 bg-yellow-950/80 border-yellow-700' };
    return { label: 'Baixo / Resiliente', color: 'text-emerald-400 bg-emerald-950/80 border-emerald-700' };
  };

  const stress = getStressLevel();

  const getBarColor = (val: number) => {
    if (val >= 70) return 'bg-emerald-500';
    if (val >= 40) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <div
      className={`bg-slate-900/95 backdrop-blur border border-slate-700/80 rounded-2xl shadow-xl transition-all ${
        variant === 'floating'
          ? 'p-3.5 sm:p-4 mb-6 ring-1 ring-slate-700/50'
          : 'p-4'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold text-sm">
            🏠
          </div>
          <div>
            <h3 className="font-bold text-sm sm:text-base text-slate-100 flex items-center gap-2">
              Índice de Resiliência Familiar
              <span className="text-[11px] font-normal px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                Família Silva (4 pessoas)
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Métricas dinâmicas impactadas por cada decisão tomada
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Stress badge */}
          <div className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold ${stress.color}`}>
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Estresse: {stress.label}</span>
          </div>

          {/* Badges Counter button */}
          <button
            type="button"
            onClick={onOpenBadges}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-600/50 text-indigo-200 text-xs font-semibold transition-all hover:scale-105"
            title="Ver conquistas conceituais desbloqueadas"
          >
            <Award className="w-4 h-4 text-amber-400" />
            <span>Selos: {unlockedCount}/{badges.length}</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
        {/* Metric 1: Budget */}
        <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-950/60 text-emerald-400">
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">
                Orçamento Disponível
              </span>
              <span className="text-sm sm:text-base font-bold text-emerald-300">
                R$ {metrics.budget.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Metric 2: Food Security */}
        <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="flex items-center gap-1 text-slate-300 font-medium">
              <Utensils className="w-3.5 h-3.5 text-blue-400" />
              Segurança Alimentar
            </span>
            <span className="font-bold text-slate-200">
              {Math.max(0, Math.min(100, metrics.foodSecurity))}%
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${getBarColor(metrics.foodSecurity)}`}
              style={{ width: `${Math.max(0, Math.min(100, metrics.foodSecurity))}%` }}
            />
          </div>
        </div>

        {/* Metric 3: Psychological Relief */}
        <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="flex items-center gap-1 text-slate-300 font-medium">
              <HeartPulse className="w-3.5 h-3.5 text-rose-400" />
              Alívio Psicológico
            </span>
            <span className="font-bold text-slate-200">
              {Math.max(0, Math.min(100, metrics.psychologicalRelief))}%
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${getBarColor(metrics.psychologicalRelief)}`}
              style={{ width: `${Math.max(0, Math.min(100, metrics.psychologicalRelief))}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
