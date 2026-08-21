import React, { useState } from 'react';
import { Building2, Scale, Coins, Network, GraduationCap, CheckCircle2, ArrowRight, ShieldAlert, Sparkles, HelpCircle } from 'lucide-react';
import { techAsymmetryCards, institutionalPillars } from '../data/act3Data';
import { playClickSound } from '../utils/soundEffects';

interface Act3InstitutionalProps {
  proposals: Record<string, { optionId: string; customNote: string }>;
  onSelectProposal: (pillarId: string, optionId: string, customNote?: string) => void;
  finalReflection: string;
  onChangeReflection: (text: string) => void;
  onCompleteAct3: () => void;
  onOpenGlossary: () => void;
  audioEnabled: boolean;
}

export const Act3Institutional: React.FC<Act3InstitutionalProps> = ({
  proposals,
  onSelectProposal,
  finalReflection,
  onChangeReflection,
  onCompleteAct3,
  onOpenGlossary,
  audioEnabled
}) => {
  const [activeTab, setActiveTab] = useState<'flow' | 'asymmetry' | 'workshop' | 'reflection'>('flow');

  const getPillarIcon = (category: string) => {
    switch (category) {
      case 'Regulação':
        return <Scale className="w-5 h-5 text-amber-400" />;
      case 'Moedas Sociais':
        return <Coins className="w-5 h-5 text-emerald-400" />;
      case 'Tecnologia Pública':
        return <Network className="w-5 h-5 text-indigo-400" />;
      case 'Educação Crítica':
        return <GraduationCap className="w-5 h-5 text-teal-400" />;
      default:
        return <Building2 className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-1.5">
              <span>Ato 3 de 3</span>
              <span>•</span>
              <span>Síntese Macropolítica & Institucional</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Painel Institucional & Oficina de Propostas
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Transição da análise micro (vieses) para a macroestrutura (assimetria tecnológica, regulação e soberania financeira).
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-2xl border border-slate-800 self-start sm:self-auto overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => {
                playClickSound(audioEnabled);
                setActiveTab('flow');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'flow'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              1. Jornada Teórica
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound(audioEnabled);
                setActiveTab('asymmetry');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'asymmetry'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              2. Assimetria Tecnológica
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound(audioEnabled);
                setActiveTab('workshop');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'workshop'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              3. Oficina de Propostas
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound(audioEnabled);
                setActiveTab('reflection');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'reflection'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              4. Síntese Crítica
            </button>
          </div>
        </div>
      </div>

      {/* Tab 1: Theoretical Journey Flow */}
      {activeTab === 'flow' && (
        <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl animate-in fade-in duration-200">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Da Psicologia Individual à Estrutura Social
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              O Mapa Metodológico do Simulador
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              A precariedade financeira não é uma falha de caráter pessoal, mas sim o resultado de armadilhas comportamentais amplificadas por instituições frágeis e assimetrias de mercado.
            </p>
          </div>

          {/* Interactive Flow Chart */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-4">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center mx-auto text-xs">
                1
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-white">Tomada de Decisão Micro</h4>
              <p className="text-[11px] text-slate-400">Escolhas individuais sob escassez aguda e choques de renda.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center mx-auto text-xs">
                2
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-white">Diagnóstico de Vieses</h4>
              <p className="text-[11px] text-slate-400">Aversão à perda, ancoragem, efeito manada e miopia temporal.</p>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/40 text-center space-y-2 ring-1 ring-indigo-500/50">
              <div className="w-8 h-8 rounded-full bg-indigo-500/30 text-indigo-300 font-bold flex items-center justify-center mx-auto text-xs">
                3
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-indigo-200">Transição Institucional</h4>
              <p className="text-[11px] text-indigo-300/80">Regras do jogo (North) e ausência de garantias formais.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-rose-500/20 text-rose-400 font-bold flex items-center justify-center mx-auto text-xs">
                4
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-white">Assimetria Tecnológica</h4>
              <p className="text-[11px] text-slate-400">IA corporativa vs. caça-níqueis digitais direcionados aos pobres.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/40 text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center mx-auto text-xs">
                5
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-emerald-300">Oficina de Políticas</h4>
              <p className="text-[11px] text-slate-400">Regulação ética, bancos comunitários e plataformas públicas.</p>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="button"
              onClick={() => {
                playClickSound(audioEnabled);
                setActiveTab('asymmetry');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-md"
            >
              <span>Explorar Assimetria Tecnológica</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Tab 2: Technological Asymmetry Explorer */}
      {activeTab === 'asymmetry' && (
        <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1">
                <ShieldAlert className="w-4 h-4" />
                Economia Política da Tecnologia & Feudalismo Digital
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                O Abismo Tecnológico: Topo vs. Base da Pirâmide
              </h3>
            </div>

            <button
              type="button"
              onClick={onOpenGlossary}
              className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Ver Conceito de Feudalismo Digital</span>
            </button>
          </div>

          {/* Cards Grid */}
          <div className="space-y-4">
            {techAsymmetryCards.map(card => (
              <div key={card.id} className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-4">
                <h4 className="font-extrabold text-sm sm:text-base text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  {card.category}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Corporate Side */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block">
                      🏦 Tecnologia Para as Grandes Corporações:
                    </span>
                    <h5 className="font-bold text-white text-sm">{card.corporateTech.title}</h5>
                    <p className="text-xs text-slate-300">{card.corporateTech.mechanism}</p>
                    <div className="text-[11px] text-slate-400 pt-1">
                      <strong>Finalidade:</strong> {card.corporateTech.purpose}
                    </div>
                  </div>

                  {/* Vulnerable Side */}
                  <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-800/40 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400 block">
                      📱 Tecnologia Ofertada à Base da Pirâmide:
                    </span>
                    <h5 className="font-bold text-rose-200 text-sm">{card.vulnerableTech.title}</h5>
                    <p className="text-xs text-slate-300">{card.vulnerableTech.mechanism}</p>
                    <div className="text-[11px] text-rose-300/80 pt-1">
                      <strong>Efeito Extrativo:</strong> {card.vulnerableTech.purpose}
                    </div>
                  </div>
                </div>

                {/* Institutional Synthesis */}
                <div className="p-3 rounded-xl bg-indigo-950/30 border border-indigo-800/30 text-xs text-slate-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <p><strong className="text-indigo-300">Crítica Institucional:</strong> {card.institutionalCritique}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="button"
              onClick={() => {
                playClickSound(audioEnabled);
                setActiveTab('workshop');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-md"
            >
              <span>Ir para a Oficina de Propostas</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: Policy Workshop */}
      {activeTab === 'workshop' && (
        <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                <Sparkles className="w-4 h-4" />
                Oficina de Propostas Institucionais
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                Construa o Arranjo Institucional Emancipatório
              </h3>
              <p className="text-xs text-slate-400">
                Selecione as diretrizes prioritárias em cada um dos 4 eixos para consolidar no relatório final.
              </p>
            </div>

            <div className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400">
              {Object.keys(proposals).length} de {institutionalPillars.length} Eixos Configurados
            </div>
          </div>

          {/* Pillars List */}
          <div className="space-y-6">
            {institutionalPillars.map(pillar => {
              const currentChoice = proposals[pillar.id]?.optionId;
              return (
                <div key={pillar.id} className="p-5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 shrink-0">
                      {getPillarIcon(pillar.pillarCategory)}
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 block mb-0.5">
                        Eixo {pillar.pillarNumber} — {pillar.pillarCategory}
                      </span>
                      <h4 className="font-bold text-white text-base">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        <strong>Desafio:</strong> {pillar.challenge}
                      </p>
                      <span className="text-[11px] text-slate-500 font-mono block mt-0.5">
                        Marco Teórico: {pillar.theoreticalFramework}
                      </span>
                    </div>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {pillar.options.map(opt => {
                      const isSelected = currentChoice === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            playClickSound(audioEnabled);
                            onSelectProposal(pillar.id, opt.id);
                          }}
                          className={`p-4 rounded-xl border-2 text-left transition-all flex flex-col justify-between ${
                            isSelected
                              ? 'bg-emerald-950/40 border-emerald-500 shadow-md shadow-emerald-950/40'
                              : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <h5 className="font-bold text-sm text-white">{opt.title}</h5>
                              {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed mb-3">
                              {opt.actionSummary}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-slate-800 text-[11px] text-emerald-300">
                            <strong>Impacto Sistêmico:</strong> {opt.systemicImpact}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="button"
              onClick={() => {
                playClickSound(audioEnabled);
                setActiveTab('reflection');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-md"
            >
              <span>Redigir Síntese Crítica</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Tab 4: Student Critical Reflection */}
      {activeTab === 'reflection' && (
        <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl animate-in fade-in duration-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-1">
              Síntese Autoral do Estudante
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Reflexão Crítica para Avaliação Acadêmica
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Com base nas decisões tomadas na <em>Roda das Crises</em> e nos arranjos propostos na <em>Oficina</em>, elabore uma breve síntese relacionando psicologia econômica, assimetria de informação e o papel das instituições populares.
            </p>
          </div>

          {/* Text Area */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-300">
              Sua Síntese Dissertativa (Será impressa no Relatório PDF):
            </label>
            <textarea
              rows={6}
              value={finalReflection}
              onChange={e => onChangeReflection(e.target.value)}
              placeholder="Ex: A experiência com a Família Silva demonstra que as decisões sob estresse de escassez sofrem forte viés do presente e aversão à perda. Contudo, o verdadeiro causador do superendividamento é a assimetria tecnológica das fintechs predatórias. Propostas como moedas comunitárias e limites ao CET em 1-clique são fundamentais para garantir a sustentabilidade popular..."
              className="w-full p-4 bg-slate-950 border border-slate-700 rounded-2xl text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors leading-relaxed"
            />
          </div>

          {/* Finish & View Report Button */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400 text-center sm:text-left">
              Tudo pronto! Você concluiu todos os 3 atos da simulação formativa.
            </p>

            <button
              type="button"
              onClick={onCompleteAct3}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-950 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Gerar Relatório Síntese & Exportar PDF</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
