import { TechAsymmetryCard, InstitutionalPillarProposal } from '../types/simulation';

export const techAsymmetryCards: TechAsymmetryCard[] = [
  {
    id: 'asymmetry_1',
    category: '1. Gestão de Risco & Alocação de Capital',
    corporateTech: {
      title: 'Robôs de HFT, Big Data e Hedge Automatizado',
      mechanism: 'Algoritmos de alta frequência calculam desvios de risco em milissegundos e contratam proteções cambiais (swaps/derivativos) automatizadas.',
      purpose: 'Blindagem patrimonial e extração de lucros em momentos de volatilidade econômica.',
      beneficiary: 'Fundos de investimento de elite, Family Offices e grandes conglomerados.'
    },
    vulnerableTech: {
      title: 'Cassinos Gamificados, Bets e Gatilhos de Dopamina',
      mechanism: 'Interfaces com sons comemorativos de quase-acerto (near-miss) e notificações diárias invasivas de "bônus de depósito".',
      purpose: 'Drenagem da renda do trabalhador e indução ao comportamento compulsivo sob estresse financeiro.',
      victim: 'Jovens, trabalhadores informais e famílias sob aperto da inflação básica.'
    },
    institutionalCritique: 'Enquanto o capital de topo utiliza inteligência artificial para mitigar choques exógenos, a tecnologia ofertada à base da pirâmide é desenhada com dark patterns para maximizar a vulnerabilidade psicológica.',
    counterMeasure: 'Proibição de publicidade abusiva de apostas, taxação de plataformas extrativas e fomento a microcrédito produtivo comunitário.'
  },
  {
    id: 'asymmetry_2',
    category: '2. Contratação de Crédito & Arquitetura de Escolha',
    corporateTech: {
      title: 'Estruturação Jurídica & Covenants Negociados',
      mechanism: 'Auditoria de contratos, prazos de carência de até 5 anos, taxas pós-fixadas transparentes e spreads subsidiados pelo mercado de capitais.',
      purpose: 'Preservação da liquidez operacional e flexibilidade de renegociação sem risco de colapso.',
      beneficiary: 'Grandes corporações e emissores de debêntures.'
    },
    vulnerableTech: {
      title: 'Crédito Instantâneo em 1 Clique & Juros de 600% a.a.',
      mechanism: 'Botões coloridos com textos como "Receba Já no Pix!" ocultando o Custo Efetivo Total (CET) em links minúsculos de termos de uso.',
      purpose: 'Captura imediata de famílias no momento de desespero (ex: corte de luz ou compra de remédio) com taxas agiotárias.',
      victim: 'Pessoas com baixa literacia bancária e sem garantias patrimoniais formais.'
    },
    institutionalCritique: 'A assimetria de informação (Stiglitz) e a ausência de fricção deliberada (Friction by Design) transformam a carteira digital de utilidade pública em armadilha de superendividamento perpétuo.',
    counterMeasure: 'Obrigatoriedade de tela de consentimento prévio com gráfico comparativo do CET e tempo mínimo de reflexão de 30 segundos antes de contratar empréstimos rotativos.'
  },
  {
    id: 'asymmetry_3',
    category: '3. Soberania Monetária & Circulação Local de Renda',
    corporateTech: {
      title: 'Câmaras de Compensação Globais & Offshore Arbitrage',
      mechanism: 'Sistemas interbancários integrados de remessa internacional, arbitragem de taxas de câmbio e elisão fiscal planejada.',
      purpose: 'Evasão de tributação local e maximização do retorno do capital em moeda forte.',
      beneficiary: 'Multinacionais e grandes detentores de capital financeiro.'
    },
    vulnerableTech: {
      title: 'Evasão de Liquidez Local por Meio de Plataformas Extrativas',
      mechanism: 'Todo o dinheiro circulante na comunidade (via Pix comercial tradicional ou cartão) é drenado em taxas de intermediação de 2% a 5% para a Faria Lima e Wall Street.',
      purpose: 'Extração contínua de margens do pequeno comércio de bairro e dos prestadores de serviço locais.',
      victim: 'Pequenos mercadinhos, manicures, padeiros e a economia popular periférica.'
    },
    institutionalCritique: 'A ausência de infraestrutura financeira comunitária descentralizada faz com que cada real gasto na periferia escape rapidamente do território, impossibilitando o efeito multiplicador de renda local.',
    counterMeasure: 'Implementação de Moedas Sociais e Bancos Comunitários de Desenvolvimento (como o Banco Palmas e Moeda Mumbuca).'
  }
];

export const institutionalPillars: InstitutionalPillarProposal[] = [
  {
    id: 'pillar_regulation',
    pillarNumber: 1,
    pillarCategory: 'Regulação',
    title: 'Arranjo Regulatório & Diretrizes de Design Ético',
    challenge: 'Como coibir dark patterns, taxas abusivas de crédito rotativo no Pix e assédio comercial contra consumidores em vulnerabilidade?',
    theoreticalFramework: 'Douglass North (Regras do Jogo Formais) & George Akerlof (The Market for Lemons)',
    options: [
      {
        id: 'opt_reg_1',
        title: 'Proibição de Crédito em 1 Clique & Exibição Compulsória do CET',
        actionSummary: 'Exigir tela de fricção obrigatória com exibição visual do custo total em reais e bloqueio de contratação imediata sem simulação comparativa.',
        systemicImpact: 'Reduz em até 65% a contratação impulsiva por viés de perda de curto prazo e desmonta interfaces predatórias.',
        institutionalMechanic: 'Resolução do Conselho Monetário Nacional (CMN) e fiscalização do Banco Central com multas vinculadas ao faturamento da fintech.'
      },
      {
        id: 'opt_reg_2',
        title: 'Teto Máximo Estrutural de Juros no Crédito Rotativo Popular',
        actionSummary: 'Limitar o spread bancário em linhas de crédito de emergência popular a no máximo 1,5x a taxa básica Selic.',
        systemicImpact: 'Impede o crescimento exponencial de dívidas de famílias pobres e incentiva bancos a conceder crédito com análise responsável.',
        institutionalMechanic: 'Alteração legal na Lei do Sistema Financeiro Nacional e fortalecimento dos Procons e Defensorias Públicas.'
      }
    ]
  },
  {
    id: 'pillar_community_currency',
    pillarNumber: 2,
    pillarCategory: 'Moedas Sociais',
    title: 'Moedas Sociais & Bancos Comunitários de Desenvolvimento',
    challenge: 'Como fazer com que a riqueza gerada na periferia circule no próprio bairro e gere microcrédito produtivo solidário?',
    theoreticalFramework: 'Karl Polanyi (A Grande Transformação) & Paul Singer (Economia Solidária)',
    options: [
      {
        id: 'opt_curr_1',
        title: 'Criação de Moedas Sociais Digitais Municipais com Crédito a Juro Zero',
        actionSummary: 'Instituir aplicativo municipal de moeda social que paga benefícios locais aceitos exclusivamente no comércio do bairro.',
        systemicImpact: 'Retém a riqueza na comunidade, multiplica o faturamento do pequeno comerciante em até 35% e erradica juros agiotários.',
        institutionalMechanic: 'Parceria público-comunitária entre Prefeituras e Bancos Comunitários com governança participativa de moradores.'
      },
      {
        id: 'opt_curr_2',
        title: 'Fundos Rotativos Solidários Geridos por Associações de Bairro',
        actionSummary: 'Constituição de caixas comunitários de socorro mútuo para financiar emergências e pequenos negócios sem exigência de patrimônio.',
        systemicImpact: 'Substitui a dependência de agiotas informais e fintechs por laços de confiança e solidariedade territorial.',
        institutionalMechanic: 'Organizações da Sociedade Civil de Interesse Público (OSCIP) com conselhos deliberativos comunitários.'
      }
    ]
  },
  {
    id: 'pillar_public_tech',
    pillarNumber: 3,
    pillarCategory: 'Tecnologia Pública',
    title: 'Tecnologias Públicas Inclusivas & Balcões de Justiça',
    challenge: 'Como oferecer ferramentas digitais de gestão patrimonial e renegociação que sirvam ao cidadão e não ao lucro de acionistas?',
    theoreticalFramework: 'Mariana Mazzucato (O Estado Empreendedor) & Elinor Ostrom (Bens Comuns)',
    options: [
      {
        id: 'opt_tech_1',
        title: 'Plataforma Pública Gratuita de Renegociação Integrada ao CadÚnico',
        actionSummary: 'Desenvolver app público que analisa dívidas de famílias inscritas em programas sociais e gera planos de repactuação com proteção do mínimo existencial.',
        systemicImpact: 'Garante acesso universal a consultoria financeira neutra sem conflito de interesses com bancos credores.',
        institutionalMechanic: 'Ministério do Desenvolvimento Social, Dataprev e Defensoria Pública da União integrando dados bancários abertos (Open Finance Social).'
      },
      {
        id: 'opt_tech_2',
        title: 'Simulador Preventivo Comunitário nos Postos de Saúde e CRAS',
        actionSummary: 'Terminais de autoatendimento e oficinas presenciais nos Centros de Referência de Assistência Social (CRAS) para planejamento orçamentário.',
        systemicImpact: 'Aproxima a assistência técnica das famílias sem acesso a smartphones avançados ou pacotes de dados estáveis.',
        institutionalMechanic: 'Políticas intersetoriais de Assistência Social e Cidadania Financeira no âmbito do SUAS.'
      }
    ]
  },
  {
    id: 'pillar_education',
    pillarNumber: 4,
    pillarCategory: 'Educação Crítica',
    title: 'Educação Financeira Emancipatória vs. Culpa Individual',
    challenge: 'Como superar a falácia do "corte o cafezinho" e formar cidadãos conscientes dos fatores macroeconômicos e direitos do consumidor?',
    theoreticalFramework: 'Paulo Freire (Pedagogia da Autonomia) & Economia Política Crítica',
    options: [
      {
        id: 'opt_edu_1',
        title: 'Currículo de Finanças Críticas com Foco em Direitos, Juros e Políticas Públicas',
        actionSummary: 'Ensinar como funcionam as taxas de juros, inflação estrutural, a Lei do Superendividamento e o papel do Procon e Defensoria.',
        systemicImpact: 'Desmistifica o sistema financeiro, empodera o cidadão para exigir seus direitos e elimina a culpa psicológica por choques de preços.',
        institutionalMechanic: 'Inclusão transversal na Educação de Jovens e Adultos (EJA), escolas públicas e projetos de extensão universitária.'
      },
      {
        id: 'opt_edu_2',
        title: 'Coletivos de Defesa do Consumidor Periférico e Literacia Algorítmica',
        actionSummary: 'Capacitar lideranças juvenis para identificar golpes digitais, algoritmos de apostas e assédio bancário no território.',
        systemicImpact: 'Cria redes de autodefesa popular contra a desinformação e a exploração digital massiva.',
        institutionalMechanic: 'Editais de fomento à cidadania digital e apoio a coletivos culturais periféricos.'
      }
    ]
  }
];
