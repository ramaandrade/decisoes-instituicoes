import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { X, Award, CheckCircle2, Lock, Shield, Anchor, ZapOff, Building2 } from 'lucide-react';
import { Badge } from '../types/simulation';

interface BadgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  badges: Badge[];
  newlyUnlockedBadge?: Badge | null;
}

export const BadgeModal: React.FC<BadgeModalProps> = ({
  isOpen,
  onClose,
  badges,
  newlyUnlockedBadge
}) => {
  useEffect(() => {
    if (isOpen && newlyUnlockedBadge) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore confetti errors
      }
    }
  }, [isOpen, newlyUnlockedBadge]);

  if (!isOpen) return null;

  const renderIcon = (iconName: string, unlocked: boolean) => {
    const props = { className: `w-6 h-6 ${unlocked ? 'text-amber-400' : 'text-slate-600'}` };
    switch (iconName) {
      case 'ShieldCheck':
        return <Shield {...props} />;
      case 'Anchor':
        return <Anchor {...props} />;
      case 'ZapOff':
        return <ZapOff {...props} />;
      case 'Building2':
        return <Building2 {...props} />;
      default:
        return <Award {...props} />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badge-modal-title"
    >
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 id="badge-modal-title" className="font-bold text-slate-100 text-base sm:text-lg">
                Conquistas & Selos Conceituais
              </h3>
              <p className="text-xs text-slate-400">
                Evidências de aprendizagem crítica em Finanças e Economia Institucional
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Fechar modal de conquistas"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Highlight for Newly Unlocked Badge */}
        {newlyUnlockedBadge && (
          <div className="p-4 bg-emerald-950/40 border-b border-emerald-500/30 flex items-center gap-3">
            <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-400 animate-bounce">
              <Award className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block">
                🎉 Novo Selo Desbloqueado Nesta Rodada!
              </span>
              <h4 className="font-bold text-white text-base">
                {newlyUnlockedBadge.name}
              </h4>
              <p className="text-xs text-emerald-200/90">
                {newlyUnlockedBadge.description}
              </p>
            </div>
          </div>
        )}

        {/* Badges Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3.5 flex-1">
          {badges.map(b => (
            <div
              key={b.id}
              className={`p-4 rounded-xl border transition-all ${
                b.unlocked
                  ? 'bg-slate-800/80 border-amber-500/40 shadow-md shadow-amber-950/20'
                  : 'bg-slate-950/40 border-slate-800/80 opacity-60'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`p-2.5 rounded-xl border shrink-0 ${
                    b.unlocked
                      ? 'bg-amber-500/10 border-amber-500/30'
                      : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  {renderIcon(b.icon, b.unlocked)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                    <h4 className="font-bold text-sm text-slate-100 flex items-center gap-2">
                      {b.name}
                      {b.unlocked && (
                        <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Desbloqueado
                        </span>
                      )}
                    </h4>
                    <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-slate-900 text-indigo-300 border border-slate-700">
                      {b.pillar}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                    {b.description}
                  </p>

                  <div className="p-2 rounded-lg bg-slate-950/70 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-1.5">
                    <span className="font-semibold text-slate-300">Chave Didática:</span>
                    <span>{b.didacticKey}</span>
                  </div>
                </div>

                {!b.unlocked && (
                  <div className="p-2 text-slate-600">
                    <Lock className="w-4 h-4" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors"
          >
            Continuar Simulação
          </button>
        </div>
      </div>
    </div>
  );
};
