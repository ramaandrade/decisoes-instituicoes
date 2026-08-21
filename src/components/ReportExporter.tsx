import React, { useState } from 'react';
import { Download, Printer, Award, Landmark, Brain, Shield, User, CheckCircle2, FileText, Sparkles } from 'lucide-react';
import { SimulationState, StudentProfile } from '../types/simulation';
import { act1Questions } from '../data/act1Data';
import { act2Scenarios } from '../data/act2Data';
import { institutionalPillars } from '../data/act3Data';
import { generateAcademicPdfReport } from '../utils/pdfGenerator';
import { playClickSound, playSuccessSound } from '../utils/soundEffects';

interface ReportExporterProps {
  state: SimulationState;
  onUpdateProfile: (profile: StudentProfile) => void;
  onReset: () => void;
  audioEnabled: boolean;
}

export const ReportExporter: React.FC<ReportExporterProps> = ({
  state,
  onUpdateProfile,
  audioEnabled
}) => {
  const [profile, setProfile] = useState<StudentProfile>(state.studentProfile);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleProfileChange = (key: keyof StudentProfile, val: string) => {
    const updated = { ...profile, [key]: val };
    setProfile(updated);
    onUpdateProfile(updated);
  };

  const handleDownloadPdf = () => {
    playSuccessSound(audioEnabled);
    setIsDownloading(true);
    try {
      generateAcademicPdfReport({ ...state, studentProfile: profile });
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert('Houve um erro ao gerar o PDF. Você também pode usar a função Imprimir/Salvar como PDF do navegador.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    playClickSound(audioEnabled);
    window.print();
  };

  const unlockedBadges = state.badges.filter(b => b.unlocked);

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Top Banner with Action Buttons */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/95 border border-slate-800 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 print:hidden">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Relatório Final Consolidado</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Relatório de Avaliação Acadêmica
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
            Pronto para entrega ao docente ou apresentação em seminário. Exporte em PDF formatado ou imprima diretamente.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Download PDF Button */}
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-950/60 hover:scale-105 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>{isDownloading ? 'Gerando PDF...' : 'Baixar Relatório em PDF'}</span>
          </button>

          {/* Print Button */}
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-semibold border border-slate-700 transition-colors"
          >
            <Printer className="w-4 h-4 text-slate-400" />
            <span>Imprimir</span>
          </button>
        </div>
      </div>

      {/* Printable Report Paper Layout */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-10 shadow-2xl space-y-8 text-slate-100 print:bg-white print:text-black print:border-none print:shadow-none print:p-0">
        {/* Document Header */}
        <div className="border-b border-slate-800 print:border-slate-300 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white print:text-black tracking-tight">
              DECISÕES & INSTITUIÇÕES: SIMULADOR DE FINANÇAS POPULARES
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 print:text-slate-600">
              Relatório Síntese de Diagnóstico Comportamental, Roda das Crises e Propostas Institucionais
            </p>
          </div>
          <div className="text-right text-xs text-slate-400 print:text-slate-600 font-mono">
            Data: {new Date().toLocaleDateString('pt-BR')}
          </div>
        </div>

        {/* Student Identification Grid */}
        <div className="p-5 rounded-2xl bg-slate-950/80 print:bg-slate-50 border border-slate-800 print:border-slate-300 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 print:text-emerald-800 flex items-center gap-2">
            <User className="w-4 h-4" />
            Dados de Identificação Acadêmica
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 print:text-slate-700 mb-1">
                Estudante:
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={e => handleProfileChange('name', e.target.value)}
                placeholder="Seu nome completo"
                className="w-full px-3 py-1.5 bg-slate-900 print:bg-white border border-slate-700 print:border-slate-300 rounded-lg text-xs sm:text-sm text-white print:text-black font-medium"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 print:text-slate-700 mb-1">
                Matrícula / ID:
              </label>
              <input
                type="text"
                value={profile.studentId}
                onChange={e => handleProfileChange('studentId', e.target.value)}
                placeholder="Matrícula"
                className="w-full px-3 py-1.5 bg-slate-900 print:bg-white border border-slate-700 print:border-slate-300 rounded-lg text-xs sm:text-sm text-white print:text-black font-medium"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 print:text-slate-700 mb-1">
                Curso / Departamento:
              </label>
              <input
                type="text"
                value={profile.course}
                onChange={e => handleProfileChange('course', e.target.value)}
                placeholder="Curso"
                className="w-full px-3 py-1.5 bg-slate-900 print:bg-white border border-slate-700 print:border-slate-300 rounded-lg text-xs sm:text-sm text-white print:text-black font-medium"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 print:text-slate-700 mb-1">
                Universidade / Instituição:
              </label>
              <input
                type="text"
                value={profile.university}
                onChange={e => handleProfileChange('university', e.target.value)}
                placeholder="Instituição"
                className="w-full px-3 py-1.5 bg-slate-900 print:bg-white border border-slate-700 print:border-slate-300 rounded-lg text-xs sm:text-sm text-white print:text-black font-medium"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-400 print:text-slate-700 mb-1">
                Docente / Disciplina:
              </label>
              <input
                type="text"
                value={profile.professorName}
                onChange={e => handleProfileChange('professorName', e.target.value)}
                placeholder="Docente responsável"
                className="w-full px-3 py-1.5 bg-slate-900 print:bg-white border border-slate-700 print:border-slate-300 rounded-lg text-xs sm:text-sm text-white print:text-black font-medium"
              />
            </div>
          </div>
        </div>

        {/* Section 1: Final Resilience Metrics */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 print:text-slate-800">
            1. Desempenho da Família Silva (Índice de Resiliência Familiar)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-slate-950/70 print:bg-slate-100 border border-slate-800 print:border-slate-300 text-center">
              <span className="text-xs text-slate-400 print:text-slate-600 block">Orçamento Final Disponível</span>
              <span className="text-xl font-bold text-emerald-400 print:text-emerald-700">
                R$ {state.resilienceMetrics.budget.toFixed(2)}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/70 print:bg-slate-100 border border-slate-800 print:border-slate-300 text-center">
              <span className="text-xs text-slate-400 print:text-slate-600 block">Segurança Alimentar</span>
              <span className="text-xl font-bold text-indigo-400 print:text-indigo-700">
                {Math.max(0, Math.min(100, state.resilienceMetrics.foodSecurity))}%
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/70 print:bg-slate-100 border border-slate-800 print:border-slate-300 text-center">
              <span className="text-xs text-slate-400 print:text-slate-600 block">Alívio Psicológico / Saúde</span>
              <span className="text-xl font-bold text-amber-400 print:text-amber-700">
                {Math.max(0, Math.min(100, state.resilienceMetrics.psychologicalRelief))}%
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: Act 1 Diagnostic Summary */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 print:text-slate-800 flex items-center gap-2">
            <Brain className="w-4 h-4 text-emerald-400" />
            2. Calibração Comportamental Inicial (Ato 1 — O Termômetro)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {act1Questions.map(q => {
              const optId = state.act1Answers[q.id];
              const opt = q.options.find(o => o.id === optId) || q.options[0];
              const score = 100 - opt.biasTendency;
              return (
                <div key={q.id} className="p-3.5 rounded-xl bg-slate-950/70 print:bg-slate-50 border border-slate-800 print:border-slate-300 space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-200 print:text-black">{q.biasName}</span>
                    <span className="text-emerald-400 print:text-emerald-800">{score}% Imune</span>
                  </div>
                  <p className="text-[11px] text-slate-400 print:text-slate-600 leading-relaxed">
                    {opt.feedback}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 3: Act 2 Decisions & Analysis */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 print:text-slate-800 flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-400" />
            3. Resoluções na Roda das Crises (Ato 2)
          </h3>

          <div className="space-y-3">
            {act2Scenarios.map((sc, idx) => {
              const decId = state.act2Decisions[sc.id];
              const opt = sc.options.find(o => o.id === decId) || sc.options[0];
              return (
                <div
                  key={sc.id}
                  className={`p-4 rounded-xl border ${
                    opt.isRecommended
                      ? 'bg-emerald-950/20 print:bg-emerald-50 border-emerald-500/40 print:border-emerald-300'
                      : 'bg-rose-950/20 print:bg-rose-50 border-rose-500/40 print:border-rose-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                    <h4 className="font-bold text-xs sm:text-sm text-white print:text-black">
                      Cenário {idx + 1}: {sc.title}
                    </h4>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-900 print:bg-white text-slate-300 print:text-slate-700">
                      Escolha: [{opt.label}]
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 print:text-slate-800 font-medium mb-1.5">
                    {opt.title} — <em>{opt.feedbackHeadline}</em>
                  </p>
                  <div className="text-[11px] text-slate-400 print:text-slate-600">
                    <strong>Chave Analítica:</strong> {opt.institutionalInsight} ({opt.authorReference})
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 4: Badges */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 print:text-slate-800 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" />
            4. Selos Pedagógicos Desbloqueados ({unlockedBadges.length} de {state.badges.length})
          </h3>

          {unlockedBadges.length === 0 ? (
            <p className="text-xs text-slate-400 italic">Nenhum selo desbloqueado.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {unlockedBadges.map(b => (
                <div key={b.id} className="p-3 rounded-xl bg-slate-950 print:bg-slate-50 border border-amber-500/30 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-xs text-amber-300 print:text-amber-900">{b.name}</h5>
                    <p className="text-[11px] text-slate-400 print:text-slate-600">{b.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section 5: Institutional Policy Workshop */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 print:text-slate-800 flex items-center gap-2">
            <Landmark className="w-4 h-4 text-indigo-400" />
            5. Matriz de Políticas Públicas & Arranjos Institucionais (Ato 3)
          </h3>

          <div className="space-y-2.5">
            {institutionalPillars.map(p => {
              const userChoice = state.act3Proposals[p.id]?.optionId;
              const selectedOpt = p.options.find(o => o.id === userChoice) || p.options[0];
              return (
                <div key={p.id} className="p-3.5 rounded-xl bg-slate-950/70 print:bg-slate-50 border border-slate-800 print:border-slate-300 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-indigo-300 print:text-indigo-900">
                      Eixo {p.pillarNumber} ({p.pillarCategory}): {p.title}
                    </span>
                  </div>
                  <p className="text-xs text-white print:text-black font-semibold">
                    Proposta: {selectedOpt.title}
                  </p>
                  <p className="text-[11px] text-slate-400 print:text-slate-600">
                    <strong>Impacto:</strong> {selectedOpt.systemicImpact}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 6: Student Reflection */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 print:text-slate-800 flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-400" />
            6. Síntese Dissertativa do Estudante
          </h3>

          <div className="p-4 rounded-xl bg-slate-950/90 print:bg-white border border-slate-800 print:border-slate-300 text-xs sm:text-sm text-slate-200 print:text-black leading-relaxed italic">
            "{state.studentFinalReflection || 'Nenhuma reflexão dissertativa redigida.'}"
          </div>
        </div>

        {/* Section 7: Teacher Evaluation Box */}
        <div className="p-5 rounded-2xl bg-slate-950/90 print:bg-slate-50 border-2 border-dashed border-slate-700 print:border-slate-400 space-y-3">
          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300 print:text-slate-800">
            Parecer de Avaliação Formativa & Nota Docente:
          </h4>
          <div className="h-16 border-b border-slate-800 print:border-slate-300" />
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 print:text-slate-700">
            <span>Nota Final: [ ______ / 10,0 ]</span>
            <span>Data: _____ / _____ / _________</span>
            <span>Assinatura do Docente: ____________________________________</span>
          </div>
        </div>
      </div>
    </div>
  );
};
