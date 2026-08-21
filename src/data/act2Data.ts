import { Act2Scenario, Badge } from '../types/simulation';

export const initialBadges: Badge[] = [
  {
    id: 'badge_herd',
    name: 'Barreira ao Efeito Manada',
    icon: 'ShieldCheck',
    description: 'Reconheceu o contágio social e protegeu a reserva familiar contra promessas ilusórias de retornos anormais.',
    pillar: 'Finanças Comportamentais',
    unlocked: false,
    didacticKey: 'Validação social não substitui análise de risco e liquidez.'
  },
  {
    id: 'badge_anchoring',
    name: 'Desancorou do Preço Passado',
    icon: 'Anchor',
    description: 'Superou a âncora do pico de renda anterior e readequou imediatamente a estrutura orçamentária da família.',
    pillar: 'Finanças Comportamentais',
    unlocked: false,
    didacticKey: 'Reorçamentação ativa frente a choques estruturais de renda.'
  },
  {
    id: 'badge_loss_aversion',
    name: 'Escudo contra Agiotagem Digital',
    icon: 'ZapOff',
    description: 'Evitou a aversão à perda de curto prazo e recorreu aos canais institucionais formais de regulação e defesa.',
    pillar: 'Economia Institucional',
    unlocked: false,
    didacticKey: 'Direitos do consumidor e regulação pública sobrepujam juros predatórios.'
  },
  {
    id: 'badge_tech_critic',
    name: 'Consciência Institucional Plena',
    icon: 'Building2',
    description: 'Desarmou os gatilhos do feudalismo digital e conectou o microcomportamento à luta por tecnologias públicas e moedas sociais.',
    pillar: 'Economia Política da Tecnologia',
    unlocked: false,
    didacticKey: 'Tecnologia popular deve ser ferramenta de soberania comunitária, não de extração de renda.'
  }
];

export const act2Scenarios: Act2Scenario[] = [
  {
    id: 'scenario_1',
    scenarioNumber: 1,
    title: 'O Efeito Manada do "Consórcio/Pirâmide do Bairro"',
    subtitle: 'Validação social, promessa de rentabilidade anormal e risco de ruína',
    tag: 'Efeito Manada & Heurística de Disponibilidade',
    contextStory: 'Em um cenário de aceleração da inflação de alimentos da cesta básica (+18% nos últimos 6 meses), vizinhos, comerciantes locais e parentes próximos aderiram em massa a um esquema informal chamado "Giro Solidário da Prosperidade", que promete um rendimento fixo de 15% ao mês. A família possui R$ 600 guardados na poupança/liquidez diária como reserva mínima de emergência para remédios e imprevistos.',
    economicShock: 'Inflação de alimentos corrói o poder de compra da família em 15% e gera ansiedade por ganhos rápidos.',
    familyProfile: {
      name: 'Família Silva (4 integrantes)',
      members: 4,
      baseIncome: 1800,
      currentIncome: 1800,
      fixedExpenses: 1450
    },
    tooltipDidatico: {
      alertTitle: 'ℹ️ Atenção ao Efeito Manada & Ilusão de Rendimento Garantido',
      biasIdentified: 'Efeito Manada + Heurística de Disponibilidade Social',
      theoreticalConcept: 'Em ambientes de escassez crônica, a validação social substitui a análise técnica de risco. Esquemas que prometem taxas de 15% ao mês (mais de 435% ao ano) desafiam a sustentabilidade atuarial e a taxa básica da economia.',
      authorQuote: 'Robert Shiller (Exuberância Irracional) & Richard Thaler (Nudge)',
      practicalRecommendation: 'Sempre desconfie de retornos garantidos desproporcionais e priorize a preservação integral da liquidez de emergência para as necessidades biológicas e de saúde da família.'
    },
    options: [
      {
        id: 'A',
        label: 'Opção A — Acompanhar a Vizinhança',
        title: 'Alocar 50% das reservas (R$ 300) no esquema informal',
        description: 'Colocar metade da reserva familiar no consórcio de 15% a.m. para acompanhar os conhecidos e tentar compensar a inflação da comida.',
        budgetDelta: -300,
        foodSecurityDelta: -25,
        psychologicalDelta: -35,
        isRecommended: false,
        feedbackHeadline: 'Armadilha do Efeito Manada Ativada! Risco Crítico de Perda.',
        feedbackExplanation: 'O esquema ruiu no 2º ciclo quando novos entrantes cessaram. A família perdeu os R$ 300 da reserva, ficou sem colchão para a farmácia e a segurança alimentar despencou. O estresse familiar disparou.',
        behavioralDiagnosis: 'Desejo de pertencimento social somado à busca de atalhos cognitivos diante do aperto da inflação.',
        institutionalInsight: 'A ausência de fiscalização bancária e de alternativas de crédito cooperativo no território facilita a proliferação de pirâmides informais que drenam a poupança popular.',
        authorReference: 'Shiller (2000) - Behavioral Contagion in Financial Markets'
      },
      {
        id: 'B',
        label: 'Opção B — Preservação de Liquidez & Alerta Coletivo',
        title: 'Manter a reserva em liquidez diária e alertar a rede comunitária',
        description: 'Proteger os R$ 600 em aplicação de liquidez imediata segura e conversar com lideranças locais sobre a insustentabilidade matemática do esquema.',
        badgeUnlockId: 'badge_herd',
        budgetDelta: 20,
        foodSecurityDelta: 15,
        psychologicalDelta: 25,
        isRecommended: true,
        feedbackHeadline: 'Decisão Excelente! Reserva Blindada e Liderança Comunitária.',
        feedbackExplanation: 'A família preservou a totalidade de sua reserva de emergência para compra de mantimentos e saúde. Semanas depois, quando o esquema estourou, a família estava segura e evitou o desespero.',
        behavioralDiagnosis: 'Superação do contágio de manada através do pensamento crítico analítico (Sistema 2 de Daniel Kahneman).',
        institutionalInsight: 'Ações de literacia crítica e articulação comunitária funcionam como barreiras informais de proteção patrimonial onde a regulação estatal tarda a chegar.',
        authorReference: 'Kahneman (2011) - Rápido e Devagar: Duas Formas de Pensar'
      }
    ]
  },
  {
    id: 'scenario_2',
    scenarioNumber: 2,
    title: 'Ancoragem no Padrão de Preço e o Superendividamento',
    subtitle: 'Queda brusca de renda vs. inércia de consumo a prazo',
    tag: 'Ancoragem & Otimismo Irrealista',
    contextStory: 'A família sofreu uma queda abrupta na renda informal mensal (de R$ 2.400 para R$ 1.300) com a perda de contratos autônomos. Antes do choque, havia sido contratado um carnê de loja para compra de eletrodomésticos com parcelas de R$ 280/mês a uma taxa embutida de 12% ao mês. A família reluta em renegociar, acreditando que a renda retornará aos R$ 2.400 já no próximo mês.',
    economicShock: 'Choque de renda de -46%. A renda disponível mal cobre a alimentação e moradia básica.',
    familyProfile: {
      name: 'Família Silva (4 integrantes)',
      members: 4,
      baseIncome: 2400,
      currentIncome: 1300,
      fixedExpenses: 1150
    },
    tooltipDidatico: {
      alertTitle: 'ℹ️ Evite a Ancoragem no Padrão de Consumo Passado',
      biasIdentified: 'Ancoragem + Otimismo Irrealista de Renda',
      theoreticalConcept: 'Fixar-se no pico de rendimentos passados cega a tomada de decisão no presente. A crença mágica de que a renda retornará subitamente induz famílias a tomarem empréstimos com taxas usurárias para cobrir despesas supérfluas.',
      authorQuote: 'Amos Tversky & Daniel Kahneman (1974)',
      practicalRecommendation: 'Reorçamentar imediatamente os gastos fixos essenciais com base no novo piso de R$ 1.300 e cortar dívidas estruturadas de alto custo de carregamento.'
    },
    options: [
      {
        id: 'A',
        label: 'Opção A — Readequação Orçamentária & Renegociação',
        title: 'Renegociar o carnê, suspender compras a prazo e cortar supérfluos',
        description: 'Assumir imediatamente o novo piso de R$ 1.300, procurar a loja/balcão de atendimento para suspender o carnê sem penalidade abusiva e priorizar comida e moradia.',
        badgeUnlockId: 'badge_anchoring',
        budgetDelta: 150,
        foodSecurityDelta: 20,
        psychologicalDelta: 20,
        isRecommended: true,
        feedbackHeadline: 'Excelente Adaptação! Orçamento Salvo do Colapso da Dívida.',
        feedbackExplanation: 'A família enfrentou a realidade do choque de renda, interrompeu o sangramento de juros de 12% a.m. e garantiu o prato de comida dos filhos sem cair em bola de neve.',
        behavioralDiagnosis: 'Desancoragem cognitiva bem-sucedida: quebra do status quo e aceitação pragmática da nova restrição orçamentária.',
        institutionalInsight: 'A Lei do Superendividamento (Lei 14.181/2021) e balcões de conciliação do Procon são instrumentos institucionais fundamentais para a repactuação de dívidas com preservação do mínimo existencial.',
        authorReference: 'Tversky & Kahneman (1974) - Judgment under Uncertainty: Heuristics and Biases'
      },
      {
        id: 'B',
        label: 'Opção B — Rolagem com Microcrédito Abusivo',
        title: 'Contrair microempréstimo rápido a 14% a.m. para pagar a parcela',
        description: 'Tomar crédito rápido num aplicativo financeiro para não atrasar o carnê da loja, apostando que o próximo mês trará novos trabalhos informais.',
        budgetDelta: -420,
        foodSecurityDelta: -30,
        psychologicalDelta: -40,
        isRecommended: false,
        feedbackHeadline: 'Bola de Neve do Superendividamento! Risco de Inanição.',
        feedbackExplanation: 'O microcrédito contratado cobrou juros sobre juros. No mês seguinte a renda não voltou ao pico, a família agora tem DUAS dívidas astronômicas e precisou cortar alimentos básicos.',
        behavioralDiagnosis: 'Ancoragem extrema no ápice passado combinada a otimismo cego e aversão a reconhecer a perda temporária de padrão.',
        institutionalInsight: 'A proliferação de fintechs sem regulação estrita de capacidade de pagamento e com juros rotativos de 3 dígitos ao ano opera como um mecanismo extrativo sobre a vulnerabilidade social.',
        authorReference: 'Sendhil Mullainathan & Eldar Shafir (Scarcity: Why Having Too Little Means So Much)'
      }
    ]
  },
  {
    id: 'scenario_3',
    scenarioNumber: 3,
    title: 'Aversão à Perda e o "Pânico do Pix Parcelado"',
    subtitle: 'O terror do corte de serviços essenciais vs. juros compostos predatórios',
    tag: 'Aversão à Perda & Desconto Hiperbólico',
    contextStory: 'A família atrasou a conta de luz de R$ 180 (cuja multa administrativa por atraso é de apenas 2% ao mês + juros de mora de 1%). Ao abrir o app da carteira digital, surge uma notificação com som de alerta e cor vermelha pulsante: "Pague seu boleto agora no Pix Parcelado em 6x de R$ 48 (Total: R$ 288 — Juros de 18% a.m.!) e evite o CORTE IMEDIATO da sua energia!".',
    economicShock: 'Ameaça de corte de utilidade pública gerando pânico psicológico agudo e pressão por solução instantânea.',
    familyProfile: {
      name: 'Família Silva (4 integrantes)',
      members: 4,
      baseIncome: 1500,
      currentIncome: 1300,
      fixedExpenses: 1100
    },
    tooltipDidatico: {
      alertTitle: 'ℹ️ Mapeando a Aversão à Perda & Dark Patterns',
      biasIdentified: 'Aversão à Perda + Miopia Intertemporal + Dark Patterns de UI',
      theoreticalConcept: 'O pavor da perda imediata (a ameaça de corte de luz) é psicologicamente duas vezes mais doloroso do que o ganho equivalente (Kahneman & Tversky). Aplicativos usam "Dark Patterns" de urgência para empurrar juros de 18% a.m. (CET superior a 600% a.a.) para quitar débitos que têm multas regulatórias legais irrisórias de 2%.',
      authorQuote: 'Daniel Kahneman (Teoria da Perspectiva) & Harry Brignull (Dark Patterns)',
      practicalRecommendation: 'Nunca aceite crédito rotativo instantâneo sem analisar o CET. Recorra aos canais formais da concessionária, Tarifa Social de Energia Elétrica e Defensoria Pública/Procon.'
    },
    options: [
      {
        id: 'A',
        label: 'Opção A — Aceitar o Pix Parcelado Instantâneo',
        title: 'Contratar o parcelamento no app da carteira digital em 1 clique',
        description: 'Clicar no botão promocional do app pagando R$ 288 (R$ 108 só de juros em 6 meses) pelo boleto de R$ 180, para afastar a ansiedade imediata do corte.',
        budgetDelta: -108,
        foodSecurityDelta: -15,
        psychologicalDelta: -30,
        isRecommended: false,
        feedbackHeadline: 'Agiotagem Digital Consumada! Juros Predatórios Aceitos.',
        feedbackExplanation: 'A conta de luz foi quitada, mas a família contratou uma taxa anualizada de mais de 600%. A cada mês, R$ 48 são drenados do orçamento alimentar para enriquecer a fintech por uma conta de R$ 180.',
        behavioralDiagnosis: 'Aversão aguda à perda imediata e sucumbência a design coercitivo de interface (Dark Pattern).',
        institutionalInsight: 'Falta de regras de "Friction by Design" (fricção deliberada e aviso claro do CET) na regulação do Banco Central permite a captura de famílias sob estresse por linhas de crédito abusivas.',
        authorReference: 'Kahneman & Tversky (1979) - Prospect Theory: An Analysis of Decision under Risk'
      },
      {
        id: 'B',
        label: 'Opção B — Atendimento Formal & Direitos Institucionais',
        title: 'Buscar o canal da concessionária e solicitar Tarifa Social / Defensoria',
        description: 'Rejeitar a oferta predatória do app, consultar o prazo legal de corte da distribuidora (mínimo de 15 dias de notificação prévia), negociar parcelamento sem juros abusivos e cadastrar-se na Tarifa Social.',
        badgeUnlockId: 'badge_loss_aversion',
        budgetDelta: 90,
        foodSecurityDelta: 20,
        psychologicalDelta: 30,
        isRecommended: true,
        feedbackHeadline: 'Vitória Institucional! Tarifa Social e Economia de Longo Prazo.',
        feedbackExplanation: 'A família descobriu que a notificação de corte exigia prazo legal, negociou a fatura com juros módicos de 1% e ainda obteve 50% de desconto nas próximas contas ao se cadastrar na Tarifa Social!',
        behavioralDiagnosis: 'Resistência ao pânico, controle da aversão à perda e ativação da busca de direitos garantidos por lei.',
        institutionalInsight: 'Instituições formais de proteção ao consumidor e políticas sociais universais (como a Tarifa Social de Energia) são escudos cruciais contra o assédio das fintechs predatórias.',
        authorReference: 'North (1990) - Institutions, Institutional Change and Economic Performance'
      }
    ]
  },
  {
    id: 'scenario_4',
    scenarioNumber: 4,
    title: 'Ilusão de Controle e a "Gamificação das Apostas (Bets)"',
    subtitle: 'Feudalismo de dados, gatilhos de quase-acerto e extração algorítmica',
    tag: 'Feudalismo Digital & Caça-Níqueis Modernos',
    contextStory: 'Com o orçamento apertado, o filho jovem trabalhador informal é bombardeado por anúncios no Instagram e TikTok de influenciadores afirmando que "faturaram R$ 1.500 no tigrinho/aposta esportiva com apenas R$ 50". O aplicativo oferece "Bônus de R$ 100 de depósito imediato" com animações douradas e sons de moedas.',
    economicShock: 'Oferta de enriquecimento fácil operada por inteligência algorítmica direcionada a populações vulneráveis.',
    familyProfile: {
      name: 'Família Silva (4 integrantes)',
      members: 4,
      baseIncome: 1400,
      currentIncome: 1300,
      fixedExpenses: 1100
    },
    tooltipDidatico: {
      alertTitle: 'ℹ️ Cuidado com a Ilusão de Controle & O Feudalismo Digital',
      biasIdentified: 'Ilusão de Controle + Falácia do Apostador + Efeito Near-Miss',
      theoreticalConcept: 'As casas de apostas online não são investimentos; são estruturas matemáticas de soma negativa desenhadas para reter a riqueza dos usuários através de reforço intermitente e dopamina digital.',
      authorQuote: 'Shoshana Zuboff (A Era do Capitalismo de Vigilância) & B.F. Skinner',
      practicalRecommendation: 'Bloqueie aplicativos predatórios e participe de circuitos de economia solidária e fundos rotativos comunitários com retorno social real.'
    },
    options: [
      {
        id: 'A',
        label: 'Opção A — Apostar R$ 150 da Feira na Promessa do Bônus',
        title: 'Tentar "alavancar" o dinheiro da feira no aplicativo de apostas',
        description: 'Depositar R$ 150 com a ilusão de dobrar o valor em 30 minutos para cobrir as contas do mês com tranquilidade.',
        budgetDelta: -150,
        foodSecurityDelta: -35,
        psychologicalDelta: -45,
        isRecommended: false,
        feedbackHeadline: 'Dreno Algorítmico! Dinheiro da Comida Evaporou.',
        feedbackExplanation: 'Após alguns ganhos artificiais iniciais programados pelo algoritmo, a casa reteve 100% do valor. A família ficou sem feira na semana e com profundo sentimento de culpa e desespero.',
        behavioralDiagnosis: 'Ilusão de controle, falácia do apostador e sequestro dopaminérgico do sistema de recompensa sob escassez.',
        institutionalInsight: 'A captura do tempo e da renda da classe trabalhadora por plataformas não reguladas de jogos é a forma mais perversa de feudalismo digital contemporâneo.',
        authorReference: 'Zuboff (2019) - The Age of Surveillance Capitalism'
      },
      {
        id: 'B',
        label: 'Opção B — Blindagem Digital & Poupança Solidária',
        title: 'Bloquear apps de apostas e ingressar em Fundo Rotativo Comunitário',
        description: 'Desinstalar o aplicativo, preservar os R$ 150 para a feira de alimentos e integrar uma cooperativa de crédito / banco comunitário local.',
        badgeUnlockId: 'badge_tech_critic',
        budgetDelta: 60,
        foodSecurityDelta: 30,
        psychologicalDelta: 35,
        isRecommended: true,
        feedbackHeadline: 'Soberania Financeira! Alimentação Garantida e Apoio Mútuo.',
        feedbackExplanation: 'A família comprou mantimentos frescos na feira local e conheceu o Banco Comunitário do bairro, conseguindo suporte mútuo e microcrédito produtivo a juros zero!',
        behavioralDiagnosis: 'Ruptura com o ciclo de reforço algorítmico e canalização da cooperação para estruturas institucionais comunitárias.',
        institutionalInsight: 'Bancos Comunitários e Moedas Sociais criam circuitos econômicos fechados que blindam a riqueza local contra a drenagem do capital de risco global.',
        authorReference: 'Paul Singer (Introdução à Economia Solidária) & Elinor Ostrom (Governing the Commons)'
      }
    ]
  }
];
