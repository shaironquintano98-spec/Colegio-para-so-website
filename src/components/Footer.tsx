import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  GraduationCap,
  ShieldCheck,
  CheckCircle2,
  Heart,
  Sliders
} from 'lucide-react';
import { Logo } from './Logo';
import { SCHOOL_GENERAL_INFO, CAMPUSES } from '../data/schoolData';

interface FooterProps {
  openEnrollmentModal: () => void;
  openPortalModal: () => void;
  openTeacherPortalModal?: () => void;
  openAdminPortalModal?: () => void;
  openVisitModal: () => void;
  openSiteEditorModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  openEnrollmentModal,
  openPortalModal,
  openTeacherPortalModal,
  openAdminPortalModal,
  openVisitModal,
  openSiteEditorModal,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setNewsletterEmail('');
      }, 3500);
    }
  };

  return (
    <footer className="bg-white text-slate-600 border-t border-slate-100">
      
      {/* Top Banner / Accreditation */}
      <div className="bg-slate-50 border-b border-slate-100 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#084C24]/10 text-[#084C24] border border-[#084C24]/20">
                <ShieldCheck className="w-4 h-4 text-[#084C24]" />
              </div>
              <div>
                <span className="font-bold text-slate-900 block text-xs sm:text-sm">Homologação Oficial MINEDH</span>
                <span className="text-slate-500 text-[11px]">Ministério da Educação e Desenvolvimento Humano de Moçambique</span>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 border-l border-slate-200 pl-4 sm:pl-6">
              <div className="p-2 rounded-lg bg-emerald-50 text-[#084C24] border border-emerald-200">
                <GraduationCap className="w-4 h-4 text-[#084C24]" />
              </div>
              <div>
                <span className="font-bold text-slate-900 block text-xs sm:text-sm">Cambridge Pathway & Imersão Bilingue</span>
                <span className="text-slate-500 text-[11px]">Padrões Internacionais & Formação Global</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={openEnrollmentModal}
              className="px-3.5 py-1.5 rounded-lg bg-[#084C24] hover:bg-[#06381a] text-white font-medium transition-colors shadow-xs text-xs"
            >
              Matrículas Abertas 2026
            </button>
            <button
              onClick={openPortalModal}
              className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 font-medium border border-slate-200 transition-colors text-xs"
            >
              Portal do Encarregado
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          
          {/* Col 1: Brand & Bio (2 Cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="md" />
            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              Desde 2004 a educar gerações com excelência académica, disciplina e valores humanos. Do Berçário à 12ª Classe, preparamos os seus filhos para o futuro global.
            </p>

            <div className="pt-2 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-[#084C24] shrink-0" />
                <span>Polo Matola-D (Sede) &bull; Polo Maputo Central</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Phone className="w-3.5 h-3.5 text-[#084C24] shrink-0" />
                <span>+258 84 312 4590 / +258 21 720 890</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Mail className="w-3.5 h-3.5 text-[#084C24] shrink-0" />
                <a href="mailto:info@colegioparaiso.ac.mz" className="hover:text-[#084C24] hover:underline">
                  info@colegioparaiso.ac.mz
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Programas & Ensino */}
          <div className="space-y-3">
            <h4 className="font-semibold text-xs text-slate-900 uppercase tracking-wider">Ciclos de Ensino</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><a href="#ensino" className="hover:text-[#084C24] transition-colors">Berçário & Creche (0-2 Anos)</a></li>
              <li><a href="#ensino" className="hover:text-[#084C24] transition-colors">Jardim Infantil (3-5 Anos)</a></li>
              <li><a href="#ensino" className="hover:text-[#084C24] transition-colors">Ensino Primário (1ª à 6ª)</a></li>
              <li><a href="#ensino" className="hover:text-[#084C24] transition-colors">1º Ciclo Secundário (7ª à 9ª)</a></li>
              <li><a href="#ensino" className="hover:text-[#084C24] transition-colors">2º Ciclo - Ciências & Letras</a></li>
              <li><a href="#atividades" className="hover:text-[#084C24] transition-colors">Academia de Natação & Artes</a></li>
            </ul>
          </div>

          {/* Col 3: Serviços Digitais */}
          <div className="space-y-3">
            <h4 className="font-semibold text-xs text-slate-900 uppercase tracking-wider">Serviços Online</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <button onClick={openEnrollmentModal} className="hover:text-[#084C24] transition-colors text-left">
                  Pré-Inscrição & Candidatura 2026
                </button>
              </li>
              <li>
                <button onClick={openPortalModal} className="hover:text-[#084C24] transition-colors text-left">
                  Boletim de Notas & Horários
                </button>
              </li>
              {openTeacherPortalModal && (
                <li>
                  <button onClick={openTeacherPortalModal} className="text-[#084C24] hover:text-[#06381a] hover:underline transition-colors text-left font-medium">
                    Portal do Professor (Lançamento de Notas)
                  </button>
                </li>
              )}
              {openAdminPortalModal && (
                <li>
                  <button onClick={openAdminPortalModal} className="text-[#084C24] hover:text-[#06381a] hover:underline transition-colors text-left font-medium">
                    Área da Direção (Gestão de Docentes & Alunos)
                  </button>
                </li>
              )}
              {openSiteEditorModal && (
                <li>
                  <button onClick={openSiteEditorModal} className="text-emerald-700 hover:text-emerald-900 hover:underline transition-colors text-left font-bold flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Editar Fotos & Conteúdo (CMS)</span>
                  </button>
                </li>
              )}
              <li>
                <button onClick={openPortalModal} className="hover:text-[#084C24] transition-colors text-left">
                  Pagamento de Propinas M-Pesa
                </button>
              </li>
              <li><a href="#calculadora" className="hover:text-[#084C24] transition-colors">Simulador de Mensalidades</a></li>
              <li><a href="#biblioteca" className="hover:text-[#084C24] transition-colors">Biblioteca & Exames Nacionais</a></li>
              <li>
                <button onClick={openVisitModal} className="hover:text-[#084C24] transition-colors text-left">
                  Agendar Visita ao Campus
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Informativos */}
          <div className="space-y-3">
            <h4 className="font-semibold text-xs text-slate-900 uppercase tracking-wider">Boletim Informativo</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Subscreva para receber comunicados pedagógicos, avisos do MINEDH e convites para eventos escolares.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#084C24]/10 text-[#084C24] rounded-lg text-xs border border-[#084C24]/20 flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#084C24] shrink-0" />
                <span>Obrigado! Subscrição confirmada.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="space-y-2 text-xs">
                <input
                  type="email"
                  required
                  placeholder="Seu email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#084C24] focus:bg-white transition-all"
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-lg bg-[#084C24] hover:bg-[#06381a] text-white font-medium transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                  Subscrever Informativos
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 sm:pt-10 mt-8 sm:mt-10 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Colégio O Paraíso &bull; Centro Infantil e Ensino Secundário. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <a href="#sobre" className="hover:text-slate-800">Regulamento Interno</a>
            <span>&bull;</span>
            <a href="#sobre" className="hover:text-slate-800">Privacidade de Dados</a>
            <span>&bull;</span>
            <a href="#contactos" className="hover:text-slate-800">Matola & Maputo &bull; Moçambique</a>
          </div>
        </div>
      </div>

    </footer>
  );
};
