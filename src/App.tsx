import React, { useState, useEffect } from 'react';
import { SimulationState, ActType, StudentProfile, Badge } from './types/simulation';
import { initialBadges } from './data/act2Data';
import { AccessibilityBar } from './components/AccessibilityBar';
import { Navbar } from './components/Navbar';
import { IntroScreen } from './components/IntroScreen';
import { Act1Diagnostic } from './components/Act1Diagnostic';
import { Act2Scenarios } from './components/Act2Scenarios';
import { Act3Institutional } from './components/Act3Institutional';
import { ReportExporter } from './components/ReportExporter';
import { BadgeModal } from './components/BadgeModal';
import { GlossaryModal } from './components/GlossaryModal';

const STORAGE_KEY = 'decisoes_instituicoes_state_v1';

const defaultInitialState: SimulationState = {
  currentAct: 'intro',
  studentProfile: {
    name: '',
    university: '',
    course: '',
    studentId: '',
    professorName: '',
  },
  act1Answers: {},
  act1Scores: {},
  act2CurrentScenarioIndex: 0,
  act2Decisions: {},
  resilienceMetrics: {
    budget: 850,
    foodSecurity: 75,
    psychologicalRelief: 70,
  },
  metricsHistory: [
    {
      label: 'Início da Simulação',
      metrics: { budget: 850, foodSecurity: 75, psychologicalRelief: 70 },
    },
  ],
  badges: initialBadges,
  act3Proposals: {
    pillar_regulation: { optionId: 'opt_reg_1', customNote: '' },
    pillar_community_currency: { optionId: 'opt_curr_1', customNote: '' },
    pillar_public_tech: { optionId: 'opt_tech_1', customNote: '' },
    pillar_education: { optionId: 'opt_edu_1', customNote: '' },
  },
  studentFinalReflection: '',
  audioEnabled: true,
  highContrast: false,
  fontSize: 'normal',
};

export const App: React.FC = () => {
  const [state, setState] = useState<SimulationState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore JSON parse error
    }
    return defaultInitialState;
  });

  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [isBadgesModalOpen, setIsBadgesModalOpen] = useState(false);
  const [newlyUnlockedBadge, setNewlyUnlockedBadge] = useState<Badge | null>(null);

  // Sync state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  // High contrast class on body
  useEffect(() => {
    if (state.highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [state.highContrast]);

  // Font scale class on root
  useEffect(() => {
    const root = document.documentElement;
    if (state.fontSize === 'large') {
      root.style.fontSize = '18px';
    } else if (state.fontSize === 'xlarge') {
      root.style.fontSize = '20px';
    } else {
      root.style.fontSize = '16px';
    }
  }, [state.fontSize]);

  const handleNavigate = (act: ActType) => {
    setState(prev => ({ ...prev, currentAct: act }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartSimulation = (profile: StudentProfile) => {
    setState(prev => ({
      ...prev,
      studentProfile: profile,
      currentAct: 'act1',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswerAct1 = (questionId: string, optionId: string, score: number) => {
    setState(prev => ({
      ...prev,
      act1Answers: { ...prev.act1Answers, [questionId]: optionId },
      act1Scores: { ...prev.act1Scores, [questionId]: score },
    }));
  };

  const handleMakeDecisionAct2 = (
    scenarioId: string,
    optionId: string,
    budgetDelta: number,
    foodDelta: number,
    psychDelta: number,
    badgeId?: string
  ) => {
    setState(prev => {
      const newBudget = Math.max(0, prev.resilienceMetrics.budget + budgetDelta);
      const newFood = Math.max(5, Math.min(100, prev.resilienceMetrics.foodSecurity + foodDelta));
      const newPsych = Math.max(5, Math.min(100, prev.resilienceMetrics.psychologicalRelief + psychDelta));

      const updatedBadges = prev.badges.map(b => {
        if (b.id === badgeId && !b.unlocked) {
          const unlockedBadge = { ...b, unlocked: true, unlockedAt: new Date().toISOString() };
          setNewlyUnlockedBadge(unlockedBadge);
          setIsBadgesModalOpen(true);
          return unlockedBadge;
        }
        return b;
      });

      return {
        ...prev,
        act2Decisions: { ...prev.act2Decisions, [scenarioId]: optionId },
        resilienceMetrics: {
          budget: newBudget,
          foodSecurity: newFood,
          psychologicalRelief: newPsych,
        },
        metricsHistory: [
          ...prev.metricsHistory,
          {
            label: `Decisão no Cenário: ${scenarioId}`,
            metrics: { budget: newBudget, foodSecurity: newFood, psychologicalRelief: newPsych },
          },
        ],
        badges: updatedBadges,
      };
    });
  };

  const handleSelectProposalAct3 = (pillarId: string, optionId: string, customNote = '') => {
    setState(prev => ({
      ...prev,
      act3Proposals: {
        ...prev.act3Proposals,
        [pillarId]: { optionId, customNote },
      },
    }));
  };

  const handleResetSimulation = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultInitialState);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans">
      {/* Accessibility Control Header */}
      <AccessibilityBar
        audioEnabled={state.audioEnabled}
        onToggleAudio={() => setState(prev => ({ ...prev, audioEnabled: !prev.audioEnabled }))}
        highContrast={state.highContrast}
        onToggleHighContrast={() => setState(prev => ({ ...prev, highContrast: !prev.highContrast }))}
        fontSize={state.fontSize}
        onChangeFontSize={size => setState(prev => ({ ...prev, fontSize: size }))}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
      />

      {/* Main Navbar */}
      <Navbar
        currentAct={state.currentAct}
        onNavigate={handleNavigate}
        badges={state.badges}
        onOpenBadges={() => {
          setNewlyUnlockedBadge(null);
          setIsBadgesModalOpen(true);
        }}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onReset={handleResetSimulation}
        audioEnabled={state.audioEnabled}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {state.currentAct === 'intro' && (
          <IntroScreen
            onStart={handleStartSimulation}
            initialProfile={state.studentProfile}
            audioEnabled={state.audioEnabled}
            onOpenGlossary={() => setIsGlossaryOpen(true)}
          />
        )}

        {state.currentAct === 'act1' && (
          <Act1Diagnostic
            answers={state.act1Answers}
            scores={state.act1Scores}
            onAnswerQuestion={handleAnswerAct1}
            onCompleteAct1={() => handleNavigate('act2')}
            audioEnabled={state.audioEnabled}
          />
        )}

        {state.currentAct === 'act2' && (
          <Act2Scenarios
            currentScenarioIndex={state.act2CurrentScenarioIndex}
            decisions={state.act2Decisions}
            metrics={state.resilienceMetrics}
            badges={state.badges}
            onMakeDecision={handleMakeDecisionAct2}
            onNavigateScenario={idx => setState(prev => ({ ...prev, act2CurrentScenarioIndex: idx }))}
            onOpenBadges={() => {
              setNewlyUnlockedBadge(null);
              setIsBadgesModalOpen(true);
            }}
            onCompleteAct2={() => handleNavigate('act3')}
            audioEnabled={state.audioEnabled}
          />
        )}

        {state.currentAct === 'act3' && (
          <Act3Institutional
            proposals={state.act3Proposals}
            onSelectProposal={handleSelectProposalAct3}
            finalReflection={state.studentFinalReflection}
            onChangeReflection={text => setState(prev => ({ ...prev, studentFinalReflection: text }))}
            onCompleteAct3={() => handleNavigate('report')}
            onOpenGlossary={() => setIsGlossaryOpen(true)}
            audioEnabled={state.audioEnabled}
          />
        )}

        {state.currentAct === 'report' && (
          <ReportExporter
            state={state}
            onUpdateProfile={prof => setState(prev => ({ ...prev, studentProfile: prof }))}
            onReset={handleResetSimulation}
            audioEnabled={state.audioEnabled}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/80 py-6 text-center text-xs text-slate-400 print:hidden">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-semibold text-slate-300">
            Decisões & Instituições: Simulador Crítico de Finanças Populares
          </p>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Desenvolvido para ensino e extensão universitária em Ciências Sociais Aplicadas. Fundamentado em Douglass North, Daniel Kahneman, Amos Tversky, Richard Thaler e Shoshana Zuboff.
          </p>
        </div>
      </footer>

      {/* Modals */}
      <BadgeModal
        isOpen={isBadgesModalOpen}
        onClose={() => setIsBadgesModalOpen(false)}
        badges={state.badges}
        newlyUnlockedBadge={newlyUnlockedBadge}
      />

      <GlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
      />
    </div>
  );
};
