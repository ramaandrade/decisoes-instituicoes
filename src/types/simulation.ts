export type ActType = 'intro' | 'act1' | 'act2' | 'act3' | 'report';

export interface Act1Option {
  id: string;
  text: string;
  biasTendency: number; // 0 = fully immune / rational, 100 = strongly trapped in bias
  feedback: string;
  theoreticalNote: string;
}

export interface Act1Question {
  id: string;
  biasId: 'present_bias' | 'anchoring' | 'herd_effect' | 'overconfidence';
  biasName: string;
  icon: string;
  title: string;
  subtitle: string;
  scenario: string;
  question: string;
  options: Act1Option[];
}

export interface ResilienceMetrics {
  budget: number; // in R$
  foodSecurity: number; // 0 - 100 %
  psychologicalRelief: number; // 0 - 100 %
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  pillar: 'Finanças Comportamentais' | 'Economia Institucional' | 'Economia Política da Tecnologia';
  unlocked: boolean;
  unlockedAt?: string;
  didacticKey: string;
}

export interface Act2Option {
  id: 'A' | 'B' | 'C';
  label: string;
  title: string;
  description: string;
  badgeUnlockId?: string;
  budgetDelta: number;
  foodSecurityDelta: number;
  psychologicalDelta: number;
  isRecommended: boolean;
  feedbackHeadline: string;
  feedbackExplanation: string;
  behavioralDiagnosis: string;
  institutionalInsight: string;
  authorReference: string;
}

export interface Act2Scenario {
  id: string;
  scenarioNumber: number;
  title: string;
  subtitle: string;
  tag: string;
  contextStory: string;
  economicShock: string;
  familyProfile: {
    name: string;
    members: number;
    baseIncome: number;
    currentIncome: number;
    fixedExpenses: number;
  };
  tooltipDidatico: {
    alertTitle: string;
    biasIdentified: string;
    theoreticalConcept: string;
    authorQuote: string;
    practicalRecommendation: string;
  };
  options: Act2Option[];
}

export interface TechAsymmetryCard {
  id: string;
  category: string;
  corporateTech: {
    title: string;
    mechanism: string;
    purpose: string;
    beneficiary: string;
  };
  vulnerableTech: {
    title: string;
    mechanism: string;
    purpose: string;
    victim: string;
  };
  institutionalCritique: string;
  counterMeasure: string;
}

export interface InstitutionalPillarProposal {
  id: string;
  pillarNumber: number;
  pillarCategory: 'Regulação' | 'Moedas Sociais' | 'Tecnologia Pública' | 'Educação Crítica';
  title: string;
  challenge: string;
  theoreticalFramework: string; // e.g. Douglass North (Regras Formais), Polanyi, etc.
  options: Array<{
    id: string;
    title: string;
    actionSummary: string;
    systemicImpact: string;
    institutionalMechanic: string;
  }>;
}

export interface GlossaryItem {
  term: string;
  category: 'Comportamental' | 'Institucional' | 'Tecnologia' | 'Regulação';
  author: string;
  definition: string;
  practicalExample: string;
}

export interface StudentProfile {
  name: string;
  university: string;
  course: string;
  studentId: string;
  professorName: string;
}

export interface SimulationState {
  currentAct: ActType;
  studentProfile: StudentProfile;
  act1Answers: Record<string, string>; // questionId -> optionId
  act1Scores: Record<string, number>; // biasId -> immunityScore (0 - 100)
  act2CurrentScenarioIndex: number;
  act2Decisions: Record<string, string>; // scenarioId -> optionId
  resilienceMetrics: ResilienceMetrics;
  metricsHistory: Array<{ label: string; metrics: ResilienceMetrics }>;
  badges: Badge[];
  act3Proposals: Record<string, { optionId: string; customNote: string }>;
  studentFinalReflection: string;
  audioEnabled: boolean;
  highContrast: boolean;
  fontSize: 'normal' | 'large' | 'xlarge';
}
