import React, { useState } from 'react';
import { Hourglass, Anchor, Users, Sparkles, CheckCircle, ArrowRight, Award, BookOpen, AlertCircle } from 'lucide-react';
import { act1Questions } from '../data/act1Data';
import { Act1Question, Act1Option } from '../types/simulation';
import { playClickSound, playSuccessSound, playDecisionSound } from '../utils/soundEffects';

interface Act1DiagnosticProps {
  answers: Record<string, string>;
  scores: Record<string, number>;
  onAnswerQuestion: (questionId: string, optionId: string, immunityScore: number) => void;
  onCompleteAct1: () => void;
  audioEnabled: boolean;
}

export const Act1Diagnostic: React.FC<Act1DiagnosticProps> = ({
  answers,
  scores,
  onAnswerQuestion,
  onCompleteAct1,
  audioEnabled
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<Act1Option | null>(null);
  const [showFeedback, setShowFeedback] = useState<boolean>(false);

  const currentQuestion: Act1Question = act1Questions[currentIndex];
  const isLastQuestion = currentIndex === act1Questions.length - 1;
  const isFinished = Object.keys(answers).length === act1Questions.length;

  const renderIcon = (iconName: string) => {
    const props = { className: 'w-6 h-6 text-emerald-400' };
    switch (iconName) {
      case 'Hourglass':
        return <Hourglass {...props} />;
      case 'Anchor':
        return <Anchor {...props} />;
      case 'Users':
        return <Users {...props} />;
      case 'Sparkles':
        return <Sparkles {...props} />;
      default:
        return <AlertCircle {...props} />;
    }
  };

  const handleSelectOption = (option: Act1Option) => {
    playClickSound(audioEnabled);
    setSelectedOption(option);
  };

  const handleConfirmChoice = () => {
    if (!selectedOption) return;
    playDecisionSound(audioEnabled);
    const immunityScore = 100 - selectedOption.biasTendency;
    onAnswerQuestion(currentQuestion.id, selectedOption.id, immunityScore);
    setShowFeedback(true);
  };

  const handleNext = () => {
    playClickSound(audioEnabled);
    setShowFeedback(false);
    setSelectedOption(null);
    if (!isLastQuestion) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  // Calculate overall immunity
  const scoreValues = Object.values(scores);
  const averageImmunity = scoreValues.length > 0
    ? Math.round(scoreValues.reduce((a, b) => a + b, 0) / scoreValues.length)
    : 0;

  const getProfileDiagnosis = (avg: number) => {
    if (avg >= 80) return { title: 'Perfil: Alta Blindagem Cognitiva & Resiliência', desc: 'Excelente discernimento sobre taxas de juros, custos de oportunidade e resistência à pressão de consumo.', color: 'text-emerald-400' };
    if (avg >= 55) return { title: 'Perfil: Moderadamente Resiliente', desc: 'Boa capacidade de planejamento, mas com pontos cegos em momentos de estresse agudo ou influência social.', color: 'text-amber-400' };
    return { title: 'Perfil: Alta Vulnerabilidade a Vieses sob Escassez', desc: 'Forte propensão a sucumbir a recompensas imediatas e pressão do grupo. O treinamento nos próximos atos será transformador.', color: 'text-rose-400' };
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-2">
            <span>Ato 1 de 3</span>
            <span>•</span>
            <span>Diagnóstico Comportamental</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            O Termômetro Comportamental
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Responda aos 4 microcenários para calibrar o seu índice inicial de imunidade a vieses econômicos.
          </p>
        </div>

        {/* Progress pill */}
        <div className="flex items-center gap-2 bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800 self-start sm:self-auto">
          <span className="text-xs font-semibold text-slate-400">Progresso:</span>
          <span className="text-sm font-bold text-emerald-400">
            {currentIndex + 1} / {act1Questions.length}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / act1Questions.length) * 100}%` }}
        />
      </div>

      {!isFinished || (!showFeedback && currentIndex < act1Questions.length - 1) ? (
        /* Question Card */
        <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
          {/* Question Meta */}
          <div className="flex items-start gap-4 pb-4 border-b border-slate-800">
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 shrink-0">
              {renderIcon(currentQuestion.icon)}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                Viés Avaliado: {currentQuestion.biasName}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                {currentQuestion.title}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {currentQuestion.subtitle}
              </p>
            </div>
          </div>

          {/* Scenario Context */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/80 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 block">
              📖 Situação Hipotética:
            </span>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {currentQuestion.scenario}
            </p>
          </div>

          {/* Question Prompt */}
          <div>
            <h4 className="font-semibold text-slate-100 text-sm sm:text-base mb-3">
              {currentQuestion.question}
            </h4>

            {/* Options List */}
            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption?.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={showFeedback}
                    onClick={() => handleSelectOption(opt)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                      isSelected
                        ? 'bg-emerald-950/40 border-emerald-500 shadow-md shadow-emerald-950/40'
                        : 'bg-slate-950/50 border-slate-800 hover:border-slate-700 hover:bg-slate-950'
                    } ${showFeedback ? 'opacity-80 cursor-default' : ''}`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs ${
                        isSelected
                          ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                          : 'border-slate-700 text-slate-400'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <div className="flex-1 text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                      {opt.text}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback Section (if confirmed) */}
          {showFeedback && selectedOption && (
            <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/40 space-y-3 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" />
                  Diagnóstico da Sua Escolha
                </span>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  100 - selectedOption.biasTendency >= 70
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                    : 100 - selectedOption.biasTendency >= 40
                    ? 'bg-amber-950 text-amber-300 border border-amber-500/40'
                    : 'bg-rose-950 text-rose-300 border border-rose-500/40'
                }`}>
                  Imunidade: {100 - selectedOption.biasTendency}%
                </span>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed font-medium">
                {selectedOption.feedback}
              </p>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-indigo-300 flex items-start gap-2">
                <BookOpen className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-indigo-200 block mb-0.5">Fundamentação Teórica:</span>
                  <p className="text-slate-300">{selectedOption.theoreticalNote}</p>
                </div>
              </div>
            </div>
          )}

          {/* Action Bar */}
          <div className="flex items-center justify-end gap-3 pt-2">
            {!showFeedback ? (
              <button
                type="button"
                disabled={!selectedOption}
                onClick={handleConfirmChoice}
                className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-sm transition-all shadow-md shadow-emerald-950"
              >
                Confirmar Resposta
              </button>
            ) : !isLastQuestion ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-md"
              >
                <span>Próximo Microcenário</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Final Diagnostic Scorecard (when all 4 are answered) */}
      {isFinished && (
        <div className="rounded-3xl bg-slate-900/95 border-2 border-emerald-500/60 p-6 sm:p-8 shadow-2xl space-y-6 animate-in fade-in duration-300">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
            <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
              <Award className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">
                Diagnóstico Concluído
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                Seu Radar Comportamental Inicial
              </h3>
            </div>
          </div>

          {/* Overall Profile Box */}
          {(() => {
            const prof = getProfileDiagnosis(averageImmunity);
            return (
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  Classificação Geral
                </span>
                <h4 className={`text-lg font-bold ${prof.color}`}>
                  {prof.title} (Imunidade Média: {averageImmunity}%)
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {prof.desc}
                </p>
              </div>
            );
          })()}

          {/* 4 Biases Breakdown Bars */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
              Detalhamento por Viés Cognitivo:
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {act1Questions.map(q => {
                const score = scores[q.id] || 50;
                return (
                  <div key={q.id} className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-200">{q.biasName}</span>
                      <span className="font-bold text-emerald-400">{score}% Imune</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-700 ${
                          score >= 70 ? 'bg-emerald-500' : score >= 40 ? 'bg-amber-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Transition */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400 text-center sm:text-left">
              Agora que seu perfil foi calibrado, você assumirá a gestão da <strong>Família Silva</strong> no Ato 2.
            </p>

            <button
              type="button"
              onClick={() => {
                playSuccessSound(audioEnabled);
                onCompleteAct1();
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-950 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Avançar para Ato 2: A Roda das Crises</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
