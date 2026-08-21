import React, { useState } from 'react';
import { Sparkles, Brain, Landmark, Cpu, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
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
  initialProfile,
  audioEnabled,
  onOpenGlossary
}) => {
  const [profile, setProfile] = useState<StudentProfile>(initialProfile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSuccessSound(audioEnabled);
    onStart(profile);
  };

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

      {/* Student Identification & Start Form */}
      <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
          <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              Identificação do Estudante / Grupo
            </h2>
            <p className="text-xs text-slate-400">
              Estes dados serão incorporados no Relatório Acadêmico final gerado para avaliação da disciplina.
            </p>
          </div>
        </div>

        <form noValidate onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Nome do Aluno(a) ou Grupo (Opcional):
              </label>
              <input
                type="text"
                placeholder="Ex: Maria Clara dos Santos"
                value={profile.name}
                onChange={e => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Matrícula / Código de Identificação (Opcional):
              </label>
              <input
                type="text"
                placeholder="Ex: 202401928"
                value={profile.studentId}
                onChange={e => setProfile({ ...profile, studentId: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Curso / Graduação (Opcional):
              </label>
              <input
                type="text"
                placeholder="Ex: Ciências Econômicas / Administração / Direito"
                value={profile.course}
                onChange={e => setProfile({ ...profile, course: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Universidade / Instituição (Opcional):
              </label>
              <input
                type="text"
                placeholder="Ex: UFRJ / USP / UFMG / UnB"
                value={profile.university}
                onChange={e => setProfile({ ...profile, university: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Nome do Professor(a) / Disciplina (Opcional):
              </label>
              <input
                type="text"
                placeholder="Ex: Prof. Dr. Silva — Economia Comportamental e Instituições"
                value={profile.professorName}
                onChange={e => setProfile({ ...profile, professorName: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="button"
              onClick={() => {
                playSuccessSound(audioEnabled);
                onStart(profile);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-950/60 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Iniciar Ato 1: O Termômetro Comportamental</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
