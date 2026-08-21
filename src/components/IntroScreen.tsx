import React from 'react';
import { Sparkles, Brain, Landmark, Cpu, ArrowRight, HelpCircle } from 'lucide-react';
import { StudentProfile } from '../types/simulation';
import { playClickSound, playSuccessSound } from '../utils/soundEffects';

interface IntroScreenProps {
  onStart: (profile: StudentProfile) => void;
  initialProfile: StudentProfile;
  audioEnabled: boolean;
  onOpenGlossary: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({
  onStart,
  audioEnabled,
  onOpenGlossary
}) => {

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 p-6 sm:p-10 border border-slate-800 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Plataforma Web Gamificada para Ciências Sociais Aplicadas</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Decisões & Instituições: <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              Simulador Crítico de Finanças Populares
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Experimente na prática os dilemas enfrentados pelas famílias brasileiras de baixa renda sob choques inflacionários e escassez. Diagnostique armadilhas mentais (vieses comportamentais) e avance para a análise macroinstitucional sobre assimetria tecnológica, regulação e soberania financeira popular.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                playClickSound(audioEnabled);
                onOpenGlossary();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-medium border border-slate-700 transition-colors"
            >
              <HelpCircle className="w-4 h-4 text-indigo-400" />
              <span>Explorar Glossário Teórico</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Pillar 1 */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-950/70 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Brain className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-100 text-base">
            1. Psicologia Econômica
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Mapeamento empírico da aversão à perda, ancoragem em rendas passadas, efeito manada e viés do presente sob condições de escassez crônica.
          </p>
        </div>

        {/* Pillar 2 */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition-all space-y-2.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-950/70 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Landmark className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-100 text-base">
            2. Economia Institucional
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Análise das regras do jogo (Douglass North), assimetria de informação, custos de transação e o papel protetivo de leis como a do Superendividamento.
          </p>
        </div>

        {/* Pillar 3 */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-teal-500/40 transition-all space-y-2.5">
          <div className="w-10 h-10 rounded-xl bg-teal-950/70 border border-teal-500/30 flex items-center justify-center text-teal-400">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-100 text-base">
            3. Economia Política da Tecnologia
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Contraste entre algoritmos corporativos de alta frequência (HFT) e dark patterns / caça-níqueis de bets que drenam a renda da base da pirâmide.
          </p>
        </div>
      </div>

      {/* Start Simulation Action Card */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/60 border border-slate-800 p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Pronto para começar a simulação?
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Você passará pelos 3 Atos formativos analisando vieses cognitivos, crises econômicas e arranjos institucionais.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playSuccessSound(audioEnabled);
            onStart({
              name: '',
              studentId: '',
              course: '',
              university: '',
              professorName: ''
            });
          }}
          className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-950/60 hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer"
        >
          <span>Iniciar Ato 1: O Termômetro Comportamental</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
