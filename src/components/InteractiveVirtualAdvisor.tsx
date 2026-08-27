import React, { useState } from 'react';
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  GraduationCap,
  Calendar,
  Phone,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { FAQS } from '../data/schoolData';

interface InteractiveVirtualAdvisorProps {
  openEnrollmentModal: () => void;
  openVisitModal: () => void;
}

export const InteractiveVirtualAdvisor: React.FC<InteractiveVirtualAdvisorProps> = ({
  openEnrollmentModal,
  openVisitModal,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string; actionType?: string }>>([
    {
      sender: 'bot',
      text: 'Olá! Sou o Assistente Virtual do Colégio O Paraíso. Como posso ajudar a sua família hoje? Pode escolher uma das perguntas rápidas abaixo ou escrever a sua dúvida!',
    },
  ]);
  const [inputVal, setInputVal] = useState<string>('');

  const quickQuestions = [
    'Quais os documentos necessários para matrícula?',
    'Qual o valor da propina e mensalidade?',
    'Como funcionam as rotas de transporte escolar?',
    'Onde fica o campus da Matola e de Maputo?',
    'A natação é curricular obrigatória?',
  ];

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || inputVal).trim();
    if (!query) return;

    // Add user message
    const userMsg = { sender: 'user' as const, text: query };
    let botResponse = 'Obrigado pelo seu contacto! A nossa secretaria pedagógica está disponível de segunda a sexta-feira, das 07h00 às 17h30, nos contactos +258 84 312 4590 ou via email em info@colegioparaiso.ac.mz para esclarecimentos detalhados.';
    let action: string | undefined = undefined;

    const lower = query.toLowerCase();
    if (lower.includes('documento') || lower.includes('inscri') || lower.includes('matrícula') || lower.includes('requisito')) {
      botResponse = 'Para a pré-inscrição e matrícula são necessários: 1) Cópia da Certidão de Nascimento ou BI do aluno; 2) 2 fotografias tipo passe; 3) Cópia da Caderneta de Vacinas actualizada; 4) Certificado de Habilitações ou Declaração de Notas da escola anterior (a partir da 2ª classe); 5) Cópia do BI e NUIT do encarregado de educação.';
      action = 'enroll';
    } else if (lower.includes('propina') || lower.includes('valor') || lower.includes('preço') || lower.includes('mensalidade') || lower.includes('pagar')) {
      botResponse = 'As propinas variam conforme o ciclo: Berçário (5.800 a 8.500 MT), Ensino Primário (6.800 a 10.500 MT) e Ensino Secundário (8.200 a 13.800 MT), dependendo do regime (meio período ou tempo integral com refeitório). Pode usar o nosso simulador interativo para calcular a cotação exata!';
      action = 'calc';
    } else if (lower.includes('transporte') || lower.includes('rota') || lower.includes('carrinha') || lower.includes('machava') || lower.includes('bus')) {
      botResponse = 'Dispomos de transporte escolar com motoristas experientes e acompanhantes para Matola (bairros Matola-D, A, C, Fomento), Machava, Zimpeto e Maputo Central, com monitorização em tempo real.';
    } else if (lower.includes('natação') || lower.includes('piscina') || lower.includes('desporto')) {
      botResponse = 'Sim! O Campus Matola-D dispõe de piscina semi-olímpica coberta e aquecida. As aulas de natação fazem parte do currículo regular para todos os alunos e temos ainda a Academia de Natação de Competição extracurricular.';
    } else if (lower.includes('visita') || lower.includes('conhecer') || lower.includes('campus') || lower.includes('polo')) {
      botResponse = 'Será um enorme gosto receber a sua família! Pode agendar uma visita guiada aos nossos campus de Matola ou Maputo diretamente aqui no portal.';
      action = 'visit';
    }

    setMessages((prev) => [...prev, userMsg, { sender: 'bot', text: botResponse, actionType: action }]);
    setInputVal('');
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isOpen && (
          <button
            id="advisor-floating-btn"
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#084C24] hover:bg-[#06381a] text-white font-medium text-xs shadow-lg border border-white/10 transition-all transform hover:scale-105 group"
          >
            <div className="relative">
              <Bot className="w-4 h-4 text-white" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-400 rounded-full"></span>
            </div>
            <span className="hidden sm:inline">Dúvidas? Fale com a Escola</span>
          </button>
        )}
      </div>

      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-full max-w-sm sm:max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[500px] animate-in slide-in-from-bottom-5">
          
          {/* Header */}
          <div className="bg-[#084C24] text-white p-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white text-[#084C24] flex items-center justify-center font-bold text-xs shadow-xs">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Assistente Colégio O Paraíso</h4>
                <p className="text-[10px] text-emerald-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Online &bull; Respostas Imediatas
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-black/20 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 text-xs">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-[#084C24] text-white flex items-center justify-center shrink-0 mt-1 text-[9px] font-bold">
                    CP
                  </div>
                )}
                <div
                  className={`p-3 rounded-xl max-w-[82%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#084C24] text-white rounded-br-xs shadow-xs'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs shadow-2xs'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.actionType === 'enroll' && (
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        openEnrollmentModal();
                      }}
                      className="mt-2 text-[#084C24] font-medium underline flex items-center gap-1 text-[11px] hover:text-[#06381a]"
                    >
                      <GraduationCap className="w-3.5 h-3.5" />
                      Fazer Pré-Inscrição Agora &rarr;
                    </button>
                  )}
                  {msg.actionType === 'visit' && (
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        openVisitModal();
                      }}
                      className="mt-2 text-[#084C24] font-medium underline flex items-center gap-1 text-[11px] hover:text-[#06381a]"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Agendar Visita ao Campus &rarr;
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Suggestions */}
          <div className="p-2.5 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto shrink-0">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#084C24]/10 hover:text-[#084C24] text-[11px] text-slate-600 font-medium whitespace-nowrap transition-colors border border-slate-200"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
            <input
              type="text"
              placeholder="Escreva a sua dúvida aqui..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-200 focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
            />
            <button
              onClick={() => handleSend()}
              className="p-2 rounded-lg bg-[#084C24] hover:bg-[#06381a] text-white transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}
    </>
  );
};
