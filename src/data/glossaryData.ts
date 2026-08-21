import { GlossaryItem } from '../types/simulation';

export const glossaryItems: GlossaryItem[] = [
  {
    term: 'Aversão à Perda (Loss Aversion)',
    category: 'Comportamental',
    author: 'Daniel Kahneman & Amos Tversky (1979)',
    definition: 'Princípio da Teoria da Perspectiva que demonstra que a dor psicológica de uma perda é aproximadamente duas vezes mais intensa do que o prazer gerado por um ganho equivalente.',
    practicalExample: 'Aceitar um empréstimo com juros abusivos de 18% a.m. apenas para evitar a "dor imediata" de uma notificação de corte de energia.'
  },
  {
    term: 'Ancoragem (Anchoring)',
    category: 'Comportamental',
    author: 'Amos Tversky & Daniel Kahneman (1974)',
    definition: 'Heurística cognitiva em que indivíduos baseiam julgamentos e estimativas futuras excessivamente na primeira informação ou no padrão passado que receberam (a "âncora").',
    practicalExample: 'Manter compromissos de compras a prazo assumidos quando a renda era de R$ 2.400, mesmo após a renda cair para R$ 1.300.'
  },
  {
    term: 'Efeito Manada (Herd Behavior)',
    category: 'Comportamental',
    author: 'Robert Shiller & Solomon Asch',
    definition: 'Fenômeno no qual as pessoas seguem o comportamento do grupo ao seu redor, utilizando a ação da maioria como atalho cognitivo (heurística) para validar decisões arriscadas.',
    practicalExample: 'Entrar em uma pirâmide financeira de "15% ao mês" porque vizinhos, amigos ou parentes próximos afirmam estar participando.'
  },
  {
    term: 'Desconto Hiperbólico & Viés do Presente',
    category: 'Comportamental',
    author: 'David Laibson & George Loewenstein',
    definition: 'Tendência humana de supervalorizar recompensas imediatas em relação a recompensas futuras, aplicando taxas de desconto muito mais severas no curto prazo do que no longo prazo.',
    practicalExample: 'Gastar um bônus com itens supérfluos hoje em vez de reservar o montante para o pagamento de água e gás da próxima semana.'
  },
  {
    term: 'Regras do Jogo Formais e Informais',
    category: 'Institucional',
    author: 'Douglass North (Prêmio Nobel 1993)',
    definition: 'Instituições são as restrições humanamente concebidas que estruturam a interação política, econômica e social. Dividem-se em regras formais (leis, constituições) e informais (costumes, códigos de conduta e redes de confiança).',
    practicalExample: 'A Lei do Superendividamento (formal) e as redes comunitárias de apoio mútuo entre vizinhos na favela (informais).'
  },
  {
    term: 'Custos de Transação & Assimetria de Informação',
    category: 'Institucional',
    author: 'Ronald Coase & George Akerlof / Joseph Stiglitz',
    definition: 'Custos associados à busca de informações, negociação e execução de contratos. A assimetria ocorre quando um dos lados da transação possui mais ou melhor informação do que o outro.',
    practicalExample: 'Fintechs que usam contratos de crédito de 40 páginas e letras miúdas para esconder o CET real de tomadores vulneráveis.'
  },
  {
    term: 'Feudalismo Digital & Capitalismo de Vigilância',
    category: 'Tecnologia',
    author: 'Shoshana Zuboff & Yanis Varoufakis',
    definition: 'Estrutura econômica em que grandes corporações de tecnologia detêm o controle dos meios de conexão e dados, cobrando "renda" de usuários e explorando algoritmos aditivos para extrair riqueza.',
    practicalExample: 'Plataformas de apostas online ("bets") que utilizam notificações de reforço intermitente e sons de caça-níquel para sugar a renda básica de trabalhadores.'
  },
  {
    term: 'Dark Patterns (Padrões Obscuros de Interface)',
    category: 'Tecnologia',
    author: 'Harry Brignull (2010)',
    definition: 'Interfaces de usuário cuidadosamente desenhadas para manipular, enganar ou coagir os usuários a tomar decisões contrárias aos seus próprios interesses financeiros ou de privacidade.',
    practicalExample: 'Botões de "Contratar Empréstimo em 1 Clique" em cor verde vibrante, enquanto o botão de recusar ou ver os juros está oculto em cinza claro e minúsculo.'
  },
  {
    term: 'Moedas Sociais & Bancos Comunitários',
    category: 'Regulação',
    author: 'Paul Singer & Banco Palmas (Fortaleza/CE)',
    definition: 'Sistemas monetários complementares criados e geridos democraticamente por comunidades locais para reter a riqueza no próprio território e fomentar a economia solidária.',
    practicalExample: 'Moeda Palmas ou Mumbuca (Maricá/RJ), que fomentam o comércio de bairro com microcrédito a juro zero para pequenos produtores locais.'
  },
  {
    term: 'Custo Efetivo Total (CET)',
    category: 'Regulação',
    author: 'Banco Central do Brasil',
    definition: 'Taxa percentual anual ou mensal que expressa a soma de todas as despesas decorrentes de um empréstimo ou financiamento (juros, tarifas bancárias, seguros, tributos e encargos).',
    practicalExample: 'Um empréstimo com juros nominais de 4% a.m. que, ao somar tarifas e seguro embutido, possui um CET real de 18% a.m.'
  },
  {
    term: 'Mínimo Existencial & Lei 14.181/2021',
    category: 'Regulação',
    author: 'Legislação Brasileira / Defensoria Pública',
    definition: 'Garantia constitucional e legal que impede que a cobrança de dívidas bancárias comprometa a renda mínima indispensável para a subsistência digna da pessoa e de sua família (alimentação, saúde, moradia).',
    practicalExample: 'Limitação do percentual de desconto em folha e planos judiciais de renegociação coletiva de débitos.'
  }
];
