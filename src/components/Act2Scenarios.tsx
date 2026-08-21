import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, XCircle, Lightbulb, Landmark, Award } from 'lucide-react';
import { act2Scenarios } from '../data/act2Data';
import { Act2Scenario, Act2Option, ResilienceMetrics, Badge } from '../types/simulation';
import { ScoreCard } from './ScoreCard';
import { TooltipDidatico } from './TooltipDidatico';
import { playClickSound, playSuccessSound, playWarningSound, playBadgeUnlockSound } from '../utils/soundEffects';

interface Act2ScenariosProps {
  currentScenarioIndex: number;
  decisions: Record<string, string>;
  metrics: ResilienceMetrics;
  badges: Badge[];
  onMakeDecision: (scenarioId: string, optionId: string, budgetDelta: number, foodDelta: number, psychDelta: number, badgeId?: string) => void;
  onNavigateScenario: (index: number) => void;
  onOpenBadges: () => void;
  onCompleteAct2: () => void;
  audioEnabled: boolean;
}

export const Act2Scenarios: React.FC<Act2ScenariosProps> = ({
  currentScenarioIndex,
  decisions,
  metrics,
  badges,
  onMakeDecision,
  onNavigateScenario,
  onOpenBadges,
  onCompleteAct2,
  audioEnabled
}) => {
  const currentScenario: Act2Scenario = act2Scenarios[currentScenarioIndex];
  const currentDecisionId = decisions[currentScenario.id];
  const [selectedOption, setSelectedOption] = useState<Act2Option | null>(
    currentDecisionId ? currentScenario.options.find(o => o.id === currentDecisionId) || null : null
  );
  const [isConfirmed, setIsConfirmed] = useState<boolean>(!!currentDecisionId);

  // Update selected option when scenario index changes
  React.useEffect(() => {
    const existing = decisions[currentScenario.id];
    if (existing) {
      setSelectedOption(currentScenario.options.find(o => o.id === existing) || null);
      setIsConfirmed(true);
    } else {
      setSelectedOption(null);
      setIsConfirmed(false);
    }
  }, [currentScenarioIndex, decisions, currentScenario]);

  const isLastScenario = currentScenarioIndex === act2Scenarios.length - 1;

  const handleSelectOption = (opt: Act2Option) => {
    playClickSound(audioEnabled);
    setSelectedOption(opt);
  };

  const handleConfirmDecision = () => {
    if (!selectedOption) return;

    if (selectedOption.isRecommended) {
      if (selectedOption.badgeUnlockId) {
        playBadgeUnlockSound(audioEnabled);
      } else {
        playSuccessSound(audioEnabled);
      }
    } else {
      playWarningSound(audioEnabled);
    }

    onMakeDecision(
      currentScenario.id,
      selectedOption.id,
      selectedOption.budgetDelta,
      selectedOption.foodSecurityDelta,
      selectedOption.psychologicalDelta,
      selectedOption.badgeUnlockId
    );
    setIsConfirmed(true);
  };

  const handleNextScenario = () => {
    playClickSound(audioEnabled);
    if (!isLastScenario) {
      onNavigateScenario(currentScenarioIndex + 1);
    } else {
      onCompleteAct2();
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Dynamic Family Resilience ScoreCard */}
      <ScoreCard
        metrics={metrics}
        badges={badges}
        onOpenBadges={onOpenBadges}
        variant="floating"
      />

      {/* Scenario Header & Navigation Stepper */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-1.5">
              <span>Ato 2 de 3</span>
              <span>•</span>
              <span>A Roda das Crises</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Cenário {currentScenario.scenarioNumber}: {currentScenario.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {currentScenario.subtitle}
            </p>
          </div>

          {/* Scenario Selector Pills */}
          <div className="flex items-center gap-1.5 self-start sm:self-auto overflow-x-auto no-scrollbar">
            {act2Scenarios.map((sc, idx) => {
              const isDecided = !!decisions[sc.id];
              const isCurrent = idx === currentScenarioIndex;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    playClickSound(audioEnabled);
                    onNavigateScenario(idx);
                  }}
                  className={`w-8 h-8 rounded-xl text-xs font-bold transition-all flex items-center justify-center ${
                    isCurrent
                      ? 'bg-emerald-500 text-slate-950 ring-2 ring-emerald-400'
                      : isDecided
                      ? 'bg-indigo-950 text-indigo-300 border border-indigo-700'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                  title={`Ir para Cenário ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Story and Economic Shock Box */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              Contexto do Choque Exógeno:
            </span>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {currentScenario.contextStory}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 flex flex-col justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 block mb-1">
                👥 Situação da Família:
              </span>
              <ul className="text-xs text-slate-300 space-y-1">
                <li>• <strong>Renda Atual:</strong> R$ {currentScenario.familyProfile.currentIncome}</li>
                <li>• <strong>Despesas Fixas:</strong> R$ {currentScenario.familyProfile.fixedExpenses}</li>
                <li>• <strong>Saldo Primário:</strong> R$ {currentScenario.familyProfile.currentIncome - currentScenario.familyProfile.fixedExpenses}</li>
              </ul>
            </div>

            {/* Pedagogical Tooltip Trigger Button */}
            <div className="pt-2 border-t border-indigo-900/60 flex justify-end">
              <TooltipDidatico
                title={currentScenario.tooltipDidatico.alertTitle}
                biasIdentified={currentScenario.tooltipDidatico.biasIdentified}
                theoreticalConcept={currentScenario.tooltipDidatico.theoreticalConcept}
                authorQuote={currentScenario.tooltipDidatico.authorQuote}
                practicalRecommendation={currentScenario.tooltipDidatico.practicalRecommendation}
                audioEnabled={audioEnabled}
                inlineLabel="💡 Consultar Teoria (Antes de Decidir)"
                variant="highlight"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decision Options Cards */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
          Escolha a Conduta a ser Adotada pela Família:
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentScenario.options.map(opt => {
            const isSelected = selectedOption?.id === opt.id;
            return (
              <div
                key={opt.id}
                role="button"
                tabIndex={0}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (!isConfirmed) handleSelectOption(opt);
                  }
                }}
                onClick={() => {
                  if (!isConfirmed) handleSelectOption(opt);
                }}
                className={`p-5 rounded-3xl border-2 text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? isConfirmed
                      ? opt.isRecommended
                        ? 'bg-emerald-950/30 border-emerald-500 shadow-lg shadow-emerald-950/50'
                        : 'bg-rose-950/30 border-rose-500 shadow-lg shadow-rose-950/50'
                      : 'bg-indigo-950/40 border-indigo-500 shadow-lg shadow-indigo-950/50 scale-[1.01]'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                } ${isConfirmed && !isSelected ? 'opacity-50 cursor-default' : ''}`}
              >
                <div>
                  {/* Option Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-950 text-indigo-300 border border-slate-800">
                      {opt.label}
                    </span>

                    {/* Quick Delta Previews */}
                    <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold">
                      <span className={opt.budgetDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                        {opt.budgetDelta >= 0 ? `+R$ ${opt.budgetDelta}` : `-R$ ${Math.abs(opt.budgetDelta)}`}
                      </span>
                    </div>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                    {opt.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {opt.description}
                  </p>
                </div>

                {/* Selection state marker */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">
                    {isSelected ? (isConfirmed ? 'Decisão Executada' : 'Selecionado para Confirmação') : 'Clique para selecionar'}
                  </span>
                  <div
                    className={`w-6 h-6 rounded-full border flex items-center justify-center font-bold text-xs ${
                      isSelected
                        ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                        : 'border-slate-700 text-slate-500'
                    }`}
                  >
                    {opt.id}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Confirmation & Active Feedback Card */}
      {!isConfirmed && selectedOption && (
        <div className="p-5 rounded-3xl bg-slate-900 border border-indigo-500/50 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Pronto para decidir?
            </span>
            <p className="text-sm text-slate-200">
              Você escolheu: <strong>[{selectedOption.label}] {selectedOption.title}</strong>
            </p>
          </div>

          <button
            type="button"
            onClick={handleConfirmDecision}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition-all shadow-lg shadow-emerald-950 hover:scale-105"
          >
            Confirmar Decisão & Ver Consequências
          </button>
        </div>
      )}

      {/* Post-Decision Active Feedback Card */}
      {isConfirmed && selectedOption && (
        <div
          className={`p-6 rounded-3xl border-2 space-y-4 shadow-2xl animate-in fade-in duration-300 ${
            selectedOption.isRecommended
              ? 'bg-emerald-950/20 border-emerald-500/80'
              : 'bg-rose-950/20 border-rose-500/80'
          }`}
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              {selectedOption.isRecommended ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              ) : (
                <XCircle className="w-6 h-6 text-rose-400 shrink-0" />
              )}
              <h4 className="font-extrabold text-base sm:text-lg text-white">
                {selectedOption.feedbackHeadline}
              </h4>
            </div>

            {selectedOption.badgeUnlockId && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold animate-pulse">
                <Award className="w-4 h-4 text-amber-400" />
                Selo Pedagógico Desbloqueado!
              </span>
            )}
          </div>

          {/* Explanation Text */}
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {selectedOption.feedbackExplanation}
          </p>

          {/* 2 Diagnostic Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            {/* Behavioral Column */}
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                <Lightbulb className="w-3.5 h-3.5" />
                Diagnóstico Comportamental:
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedOption.behavioralDiagnosis}
              </p>
            </div>

            {/* Institutional Column */}
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1">
                <Landmark className="w-3.5 h-3.5" />
                Chave Analítica Institucional:
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedOption.institutionalInsight}
              </p>
              <span className="text-[10px] text-indigo-300/80 font-mono block mt-1">
                Ref: {selectedOption.authorReference}
              </span>
            </div>
          </div>

          {/* Next Scenario Navigation */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-400">
              {isLastScenario
                ? 'Você concluiu todos os cenários da Roda das Crises!'
                : `Próximo: Cenário ${currentScenarioIndex + 2} de ${act2Scenarios.length}`}
            </p>

            <button
              type="button"
              onClick={handleNextScenario}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-lg hover:scale-105"
            >
              <span>{isLastScenario ? 'Avançar para Ato 3: Painel Institucional' : 'Ir para Próximo Cenário'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
