import { jsPDF } from 'jspdf';
import { SimulationState } from '../types/simulation';
import { act1Questions } from '../data/act1Data';
import { act2Scenarios } from '../data/act2Data';
import { institutionalPillars } from '../data/act3Data';

export function generateAcademicPdfReport(state: SimulationState): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - margin) {
      doc.addPage();
      y = margin;
      drawHeaderFooter();
    }
  };

  const drawHeaderFooter = () => {
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('Decisões & Instituições: Simulador Crítico de Finanças Populares — Relatório Acadêmico', margin, 10);
    const dateStr = new Date().toLocaleDateString('pt-BR');
    doc.text(`Data de Emissão: ${dateStr}`, pageWidth - margin - 35, 10);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, 12, pageWidth - margin, 12);
  };

  drawHeaderFooter();
  y = 20;

  // Title Banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.roundedRect(margin, y, contentWidth, 22, 2, 2, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('DECISÕES & INSTITUIÇÕES: SIMULADOR DE FINANÇAS POPULARES', margin + 6, y + 9);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225);
  doc.text('Relatório Síntese de Avaliação Didática e Reflexão Institucional', margin + 6, y + 16);

  y += 28;

  // Student Info Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 26, 2, 2, 'FD');

  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);

  doc.setFont('helvetica', 'bold');
  doc.text('Estudante:', margin + 4, y + 7);
  doc.setFont('helvetica', 'normal');
  doc.text(state.studentProfile.name || 'Não informado', margin + 24, y + 7);

  doc.setFont('helvetica', 'bold');
  doc.text('Matrícula / ID:', margin + 105, y + 7);
  doc.setFont('helvetica', 'normal');
  doc.text(state.studentProfile.studentId || 'N/A', margin + 130, y + 7);

  doc.setFont('helvetica', 'bold');
  doc.text('Curso / Dep.:', margin + 4, y + 14);
  doc.setFont('helvetica', 'normal');
  doc.text(state.studentProfile.course || 'Ciências Sociais Aplicadas', margin + 28, y + 14);

  doc.setFont('helvetica', 'bold');
  doc.text('Universidade:', margin + 105, y + 14);
  doc.setFont('helvetica', 'normal');
  doc.text(state.studentProfile.university || 'Instituição de Ensino Superior', margin + 130, y + 14);

  doc.setFont('helvetica', 'bold');
  doc.text('Docente / Avaliador:', margin + 4, y + 21);
  doc.setFont('helvetica', 'normal');
  doc.text(state.studentProfile.professorName || 'Orientador da Disciplina', margin + 38, y + 21);

  y += 32;

  // Final Metrics Summary
  checkPageBreak(30);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('1. Indicadores Finais de Resiliência da Família Simulada', margin, y);
  y += 5;

  const cardW = (contentWidth - 6) / 3;

  // Box 1: Budget
  doc.setFillColor(240, 253, 244);
  doc.setDrawColor(187, 247, 208);
  doc.roundedRect(margin, y, cardW, 18, 2, 2, 'FD');
  doc.setFontSize(8);
  doc.setTextColor(22, 101, 52);
  doc.setFont('helvetica', 'normal');
  doc.text('Orçamento Final Restante', margin + 4, y + 6);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`R$ ${state.resilienceMetrics.budget.toFixed(2)}`, margin + 4, y + 13);

  // Box 2: Food Security
  doc.setFillColor(238, 242, 255);
  doc.setDrawColor(199, 210, 254);
  doc.roundedRect(margin + cardW + 3, y, cardW, 18, 2, 2, 'FD');
  doc.setFontSize(8);
  doc.setTextColor(55, 48, 163);
  doc.setFont('helvetica', 'normal');
  doc.text('Segurança Alimentar', margin + cardW + 7, y + 6);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`${Math.max(0, Math.min(100, state.resilienceMetrics.foodSecurity))}%`, margin + cardW + 7, y + 13);

  // Box 3: Mental Relief
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(253, 230, 138);
  doc.roundedRect(margin + (cardW + 3) * 2, y, cardW, 18, 2, 2, 'FD');
  doc.setFontSize(8);
  doc.setTextColor(146, 64, 14);
  doc.setFont('helvetica', 'normal');
  doc.text('Alívio Psicológico / Saúde', margin + (cardW + 3) * 2 + 4, y + 6);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`${Math.max(0, Math.min(100, state.resilienceMetrics.psychologicalRelief))}%`, margin + (cardW + 3) * 2 + 4, y + 13);

  y += 24;

  // Act 1 Summary
  checkPageBreak(35);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Ato 1: Calibração Comportamental Inicial (Diagnóstico de Vieses)', margin, y);
  y += 5;

  act1Questions.forEach((q, idx) => {
    checkPageBreak(16);
    const chosenOptId = state.act1Answers[q.id];
    const chosenOpt = q.options.find(o => o.id === chosenOptId) || q.options[0];
    const immunity = 100 - chosenOpt.biasTendency;

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(margin, y, contentWidth, 14, 1, 1, 'FD');

    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 41, 59);
    doc.text(`${idx + 1}. ${q.biasName}`, margin + 3, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    const feedbackShort = doc.splitTextToSize(chosenOpt.feedback, contentWidth - 45);
    doc.text(feedbackShort[0] || '', margin + 3, y + 10);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(immunity >= 70 ? 22 : immunity >= 40 ? 180 : 220, immunity >= 70 ? 101 : immunity >= 40 ? 83 : 38, immunity >= 70 ? 52 : 9);
    doc.text(`Imunidade: ${immunity}%`, margin + contentWidth - 32, y + 8);

    y += 16;
  });

  y += 4;

  // Act 2 Summary
  checkPageBreak(40);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('3. Ato 2: Decisões na Roda das Crises e Chaves Analíticas', margin, y);
  y += 5;

  act2Scenarios.forEach((sc, idx) => {
    checkPageBreak(30);
    const decisionId = state.act2Decisions[sc.id];
    const option = sc.options.find(o => o.id === decisionId) || sc.options[0];

    doc.setFillColor(option.isRecommended ? 240 : 254, option.isRecommended ? 253 : 242, option.isRecommended ? 244 : 242);
    doc.setDrawColor(option.isRecommended ? 187 : 254, option.isRecommended ? 247 : 202, option.isRecommended ? 208 : 202);
    doc.roundedRect(margin, y, contentWidth, 24, 1, 1, 'FD');

    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(`Cenário ${idx + 1}: ${sc.title}`, margin + 3, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    doc.text(`Escolha do Estudante: [${option.label}] ${option.title}`, margin + 3, y + 10);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(option.isRecommended ? 22 : 185, option.isRecommended ? 101 : 28, option.isRecommended ? 52 : 28);
    doc.text(`Impacto: ${option.feedbackHeadline}`, margin + 3, y + 15);

    doc.setFont('helvetica', 'italic');
    doc.setTextColor(100, 116, 139);
    const insightLines = doc.splitTextToSize(`Fundamentação Institucional: ${option.institutionalInsight}`, contentWidth - 8);
    doc.text(insightLines[0] || '', margin + 3, y + 20);

    y += 27;
  });

  // Badges Earned
  checkPageBreak(25);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('4. Conquistas e Selos Pedagógicos Desbloqueados', margin, y);
  y += 5;

  const unlockedBadges = state.badges.filter(b => b.unlocked);
  if (unlockedBadges.length === 0) {
    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(100, 116, 139);
    doc.text('Nenhum selo desbloqueado na simulação atual. Recomenda-se refazer os cenários com apoio dos tooltips didáticos.', margin, y);
    y += 8;
  } else {
    unlockedBadges.forEach(b => {
      checkPageBreak(12);
      doc.setFillColor(241, 245, 249);
      doc.setDrawColor(203, 213, 225);
      doc.roundedRect(margin, y, contentWidth, 10, 1, 1, 'FD');

      doc.setFontSize(8.5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 41, 59);
      doc.text(`[SELO] ${b.name} (${b.pillar})`, margin + 3, y + 4.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(71, 85, 105);
      doc.text(b.description, margin + 3, y + 8.5);

      y += 12;
    });
  }

  y += 4;

  // Act 3 Policy Workshop
  checkPageBreak(40);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('5. Ato 3: Oficina de Propostas Institucionais & Tecnologias Comunitárias', margin, y);
  y += 5;

  institutionalPillars.forEach(p => {
    checkPageBreak(24);
    const chosenProposal = state.act3Proposals[p.id];
    const selectedOpt = p.options.find(o => o.id === chosenProposal?.optionId) || p.options[0];

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(margin, y, contentWidth, 20, 1, 1, 'FD');

    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 41, 59);
    doc.text(`Eixo ${p.pillarNumber}: ${p.title}`, margin + 3, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(15, 118, 110);
    doc.text(`Proposta Selecionada: ${selectedOpt.title}`, margin + 3, y + 10);

    doc.setTextColor(71, 85, 105);
    const impactLines = doc.splitTextToSize(`Impacto Sistêmico: ${selectedOpt.systemicImpact}`, contentWidth - 8);
    doc.text(impactLines[0] || '', margin + 3, y + 15);

    y += 23;
  });

  // Student Reflection
  checkPageBreak(35);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('6. Síntese Crítica e Reflexão do Estudante', margin, y);
  y += 5;

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 28, 1, 1, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(30, 41, 59);
  const reflectionText = state.studentFinalReflection || 'O estudante não redigiu a síntese dissertativa nesta rodada de simulação.';
  const reflectionLines = doc.splitTextToSize(reflectionText, contentWidth - 6);
  doc.text(reflectionLines.slice(0, 5), margin + 3, y + 6);

  y += 33;

  // Teacher Evaluation Box
  checkPageBreak(30);
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(148, 163, 184);
  doc.roundedRect(margin, y, contentWidth, 25, 1, 1, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('Espaço para Parecer do Docente e Avaliação Formativa:', margin + 4, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('Nota / Conceito: [ _____ / 10 ]      Data da Correção: ____/____/________', margin + 4, y + 13);
  doc.text('Assinatura do Docente: ____________________________________________________', margin + 4, y + 20);

  // Save the PDF
  const filename = `relatorio_decisoes_instituicoes_${(state.studentProfile.name || 'aluno').toLowerCase().replace(/\s+/g, '_')}.pdf`;
  doc.save(filename);
}
