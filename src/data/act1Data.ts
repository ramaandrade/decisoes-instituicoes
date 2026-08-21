import { Act1Question } from '../types/simulation';

export const act1Questions: Act1Question[] = [
  {
    id: 'act1_q1',
    biasId: 'present_bias',
    biasName: 'Viés do Presente & Desconto Hiperbólico',
    icon: 'Hourglass',
    title: 'Dilema do Alívio Imediato vs. Sustentabilidade Futura',
    subtitle: 'Miopia intertemporal e a pressão da escassez',
    scenario: 'Você acaba de receber R$ 300 de um trabalho informal extra. A fatura de água e gás vence em 10 dias (R$ 220), mas uma promoção relâmpago de roupas e sapatos oferece 40% de desconto "só até hoje" por R$ 280.',
    question: 'Qual decisão reflete a sua atitude imediata?',
    options: [
      {
        id: 'opt1_a',
        text: 'Aproveitar a promoção imediatamente (R$ 280) e postergar as faturas essenciais, acreditando que surgirá outro trabalho avulso na próxima semana.',
        biasTendency: 95,
        feedback: 'Alto viés do presente! A mente prioriza a gratificação sensorial imediata em detrimento do compromisso básico futuro, criando risco iminente de corte de serviços.',
        theoreticalNote: 'Conforme Laibson (1997) e O\'Donoghue & Rabin (1999), a taxa de desconto subjetiva no curto prazo é hiperbólica: o presente tem peso desproporcional.'
      },
      {
        id: 'opt1_b',
        text: 'Gastar R$ 100 na promoção e deixar R$ 200 guardados para pagar a conta de água, tentando renegociar o gás depois.',
        biasTendency: 55,
        feedback: 'Tendência intermediária. Há tentativa de moderação, mas o consumo não essencial ainda compromete a liquidez do pagamento integral dos serviços essenciais.',
        theoreticalNote: 'Busca de compromisso imperfeito: a aversão à renúncia imediata ainda fragmenta a gestão do fluxo de caixa.'
      },
      {
        id: 'opt1_c',
        text: 'Reservar imediatamente os R$ 220 para quitar as faturas e alocar os R$ 80 restantes em um fundo de reserva de liquidez da casa.',
        biasTendency: 5,
        feedback: 'Excelente imunidade ao viés do presente! Você priorizou a segurança material básica e a blindagem contra cortes e juros de mora.',
        theoreticalNote: 'Capacidade de autocontrole intertemporal e preservação de liquidez essencial em ambientes de restrição orçamentária rígida.'
      }
    ]
  },
  {
    id: 'act1_q2',
    biasId: 'anchoring',
    biasName: 'Ancoragem no Padrão de Preço & Consumo Passado',
    icon: 'Anchor',
    title: 'A Armadilha do Padrão Histórico de Preços',
    subtitle: 'Dificuldade de readequar escolhas a novos patamares de renda e custo',
    scenario: 'O óleo de cozinha e as proteínas que a família costumava comprar subiram 45% nos últimos meses devido a choques de oferta. Ao mesmo tempo, surgiram alternativas nutricionais de marcas regionais com preço 40% menor.',
    question: 'Como você reage diante da gôndola do supermercado?',
    options: [
      {
        id: 'opt2_a',
        text: 'Continuar insistindo nas marcas e produtos de costume no cartão de crédito/fiado, porque "sempre compramos isso e o preço deve baixar no mês que vem".',
        biasTendency: 90,
        feedback: 'Forte ancoragem! A mente fixa-se no consumo habitual do passado e recusa o reajuste imediato da cesta, gerando déficit contínuo e endividamento passivo.',
        theoreticalNote: 'Tversky & Kahneman (1974): a âncora cognitiva no padrão passado impede a calibração racional frente a choques de preços estruturais.'
      },
      {
        id: 'opt2_b',
        text: 'Comprar metade dos itens habituais e metade dos alternativos, esperando para ver se a família aceita a mudança gradualmente.',
        biasTendency: 40,
        feedback: 'Transição razoável. Demonstra flexibilidade parcial, embora ainda mantenha custos acima do estritamente necessário.',
        theoreticalNote: 'Ajuste parcial em direção à nova restrição orçamentária, reduzindo o custo de atrito de mudança de hábitos.'
      },
      {
        id: 'opt2_c',
        text: 'Substituir imediatamente os itens pelas alternativas nutricionais mais acessíveis e refazer o cálculo da cesta básica com os preços reais de hoje.',
        biasTendency: 10,
        feedback: 'Perfeita desancoragem! Adaptação rápida à restrição orçamentária contemporânea sem comprometer a nutrição essencial.',
        theoreticalNote: 'Racionalidade adaptativa: superação da inércia psicológica através da avaliação marginal de custo e benefício real.'
      }
    ]
  },
  {
    id: 'act1_q3',
    biasId: 'herd_effect',
    biasName: 'Efeito Manada & Validação Social',
    icon: 'Users',
    title: 'A Pressão Social do Consumo Comunitário',
    subtitle: 'Seguir o grupo como heurística de segurança ilusória',
    scenario: 'Três vizinhos e dois parentes próximos compraram um novo smartphone parcelado em 24x com juros de 9% a.m., dizendo que "todo mundo do bairro está comprando e a prestação cabe no bolso". Seu aparelho atual funciona, mas está com a tela trincada.',
    question: 'Qual é a sua postura diante dessa tendência coletiva?',
    options: [
      {
        id: 'opt3_a',
        text: 'Aderir ao parcelamento de 24x para não ficar para trás no grupo e renovar o aparelho agora, já que "se todos fizeram, não deve ser tão arriscado".',
        biasTendency: 95,
        feedback: 'Alto Efeito Manada! O comportamento dos pares é tomado erroneamente como atestado de segurança financeira, multiplicando o custo da dívida.',
        theoreticalNote: 'Asch (1951) e Shiller (2000): a validação por pares reduz o senso crítico individual sobre taxas compostas e solvência de longo prazo.'
      },
      {
        id: 'opt3_b',
        text: 'Ficar tentado a comprar, mas pesquisar antes se há modelos mais simples à vista ou conserto barato da tela.',
        biasTendency: 35,
        feedback: 'Boa atitude preventiva. Você suspendeu o impulso de imitação automática e buscou averiguar a funcionalidade real e o custo efetivo.',
        theoreticalNote: 'Heurística de desaceleração: quebra do contágio comportamental via busca ativa de alternativas com menor custo de transação.'
      },
      {
        id: 'opt3_c',
        text: 'Recusar veementemente o endividamento longo e explicar aos parentes o perigo dos juros de 9% a.m. (que triplicam o valor do bem), mantendo o aparelho atual.',
        biasTendency: 5,
        feedback: 'Total imunidade ao efeito manada e liderança comunitária! Você compreendeu o Custo Efetivo Total e protegeu a liquidez da casa.',
        theoreticalNote: 'Compreensão da assimetria de crédito e papel ativo de conscientização coletiva contra práticas financeiras predatórias.'
      }
    ]
  },
  {
    id: 'act1_q4',
    biasId: 'overconfidence',
    biasName: 'Ilusão de Controle & Otimismo Irrealista',
    icon: 'Sparkles',
    title: 'A Suposição de Imunidade a Imprevistos',
    subtitle: 'Subestimar a volatilidade e choques de renda em economias informais',
    scenario: 'O último mês foi excepcionalmente bom em rendimentos de entregas/vendas autônomas. Você tem a opção de contrair uma prestação fixa mensal pelos próximos 12 meses contando que a média de renda continuará no mesmo pico.',
    question: 'Como você planeja os próximos compromissos?',
    options: [
      {
        id: 'opt4_a',
        text: 'Comprometer 60% da renda do mês de pico na nova prestação, convicto de que o ritmo de ganhos só tende a crescer.',
        biasTendency: 90,
        feedback: 'Forte Ilusão de Controle e Otimismo Irrealista! Em economias populares informais, a volatilidade é a regra, e não a exceção.',
        theoreticalNote: 'Weinstein (1980) e Kahneman (2011): extrapolação indevida de momentos de bonança transitória para horizontes estruturais.'
      },
      {
        id: 'opt4_b',
        text: 'Comprometer no máximo 20% do pico em parcelas, mas sem constituir uma reserva de emergência específica.',
        biasTendency: 45,
        feedback: 'Cautela moderada, mas ainda exposto a choques de saúde ou quebra de equipamentos de trabalho.',
        theoreticalNote: 'Sensibilidade ao risco presente, porém com subestimação das caudas longas de choque exógeno.'
      },
      {
        id: 'opt4_c',
        text: 'Calcular a capacidade de pagamento pela renda mínima dos meses ruins e destinar o excedente do mês de pico diretamente a um fundo de colchão de emergência.',
        biasTendency: 5,
        feedback: 'Excelente resiliência e realismo! Você planejou com base no piso histórico de segurança, mitigando o risco de colapso.',
        theoreticalNote: 'Gestão preventiva de risco em contextos de alta volatilidade e informalidade do trabalho.'
      }
    ]
  }
];
