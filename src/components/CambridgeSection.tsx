import React from 'react';
import {
  Award,
  Globe2,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Languages,
  Compass,
  FileCheck
} from 'lucide-react';

interface CambridgeSectionProps {
  openEnrollmentModal: () => void;
  openVisitModal: () => void;
}

export const CambridgeSection: React.FC<CambridgeSectionProps> = ({
  openEnrollmentModal,
  openVisitModal
}) => {
  return (
    <section id="cambridge" className="py-20 lg:py-28 bg-white border-b border-slate-100 relative overflow-hidden">
      {/* Subtle Background Architectural Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#084C24]/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Editorial Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#084C24]/10 text-[#084C24] text-xs font-bold tracking-wider uppercase border border-[#084C24]/20">
            <Globe2 className="w-3.5 h-3.5 text-[#084C24]" />
            Padrão Internacional & Certificações
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Excelência Curricular com Dimensão <span className="text-[#084C24] font-serif-display italic">Global & Cambridge</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            A convergência perfeita entre o rigor do Currículo Nacional do Ministério da Educação (MINEDH) e as competências globais de comunicação, raciocínio crítico e proficiência em Língua Inglesa.
          </p>
        </div>

        {/* High-End Editorial Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          
          {/* Left Column: Prestigious Badge & Pillars (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Institutional Seal Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-50/80 border border-slate-200/80 relative">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/60">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#084C24] text-white flex items-center justify-center shadow-sm shrink-0">
                    <Award className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold text-[#084C24] uppercase tracking-wider block">
                      Afiliações & Padrões Pedagógicos
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      Cambridge Pathway & Matriz Bilingue
                    </h3>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  Homologação Oficial MINEDH
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Languages className="w-4 h-4 text-[#084C24]" />
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Imersão Bilingue Diária</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Inglês intensivo e conversação aplicada desde os 3 anos de idade no Jardim Infantil até à 12ª Classe.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-[#084C24]" />
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Pensamento Crítico & STEM</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Resolução de problemas do mundo real, literacia científica e laboratórios experimentais integrados.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-[#084C24]" />
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Exames Nacionais 100%</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Histórico consistente de 100% de aproveitamento nos exames oficiais da 10ª e 12ª Classes de Moçambique.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#084C24]" />
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Passaporte Universitário</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Preparação robusta para acesso às melhores universidades em Moçambique, África do Sul, Portugal, Reino Unido e EUA.
                  </p>
                </div>
              </div>
            </div>

            {/* Quote on Academic Rigor */}
            <div className="flex items-start gap-4 p-5 rounded-xl border border-slate-100 bg-white">
              <div className="w-1.5 h-12 rounded-full bg-[#084C24] shrink-0 mt-1" />
              <div>
                <p className="text-sm text-slate-700 italic font-medium leading-relaxed">
                  &ldquo;Acreditamos que formar cidadãos do mundo começa pela valorização das nossas raízes moçambicanas combinadas com as mais altas ferramentas de competitividade internacional.&rdquo;
                </p>
                <p className="text-xs text-slate-500 font-semibold mt-2">
                  — Coordenação Pedagógica e Relações Académicas Internacionais
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Key Credentials Card (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="bg-[#084C24] text-white rounded-2xl p-7 sm:p-9 space-y-6 shadow-md relative overflow-hidden">
              <div className="space-y-2">
                <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-300 block">
                  Caminho Formativo Integrado
                </span>
                <h3 className="text-2xl font-bold text-white leading-snug">
                  Do Jardim ao Ensino Superior Internacional
                </h3>
              </div>

              <div className="space-y-3.5 text-xs text-slate-100">
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/10 border border-white/10">
                  <span className="font-semibold">Pré-Escolar & Jardim</span>
                  <span className="text-emerald-300 font-mono font-bold">Imersão & Estímulo Lúdico</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/10 border border-white/10">
                  <span className="font-semibold">Ensino Primário (1ª - 6ª)</span>
                  <span className="text-emerald-300 font-mono font-bold">Base Sólida & Cambridge Primary</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/10 border border-white/10">
                  <span className="font-semibold">Ensino Secundário (7ª - 9ª)</span>
                  <span className="text-emerald-300 font-mono font-bold">Ciências, Robótica & Letras</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/10 border border-white/10">
                  <span className="font-semibold">Ensino Secundário (10ª - 12ª)</span>
                  <span className="text-emerald-300 font-mono font-bold">Exames MINEDH & Admissão Univ.</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={openEnrollmentModal}
                  className="flex-1 py-3 px-4 rounded-lg bg-white hover:bg-slate-100 text-[#084C24] font-bold text-xs flex items-center justify-center gap-2 transition-all"
                >
                  <GraduationCap className="w-4 h-4 text-[#084C24]" />
                  <span>Inscrever Aluno</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#084C24]" />
                </button>
                <button
                  onClick={openVisitModal}
                  className="py-3 px-4 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-all text-center"
                >
                  Marcar Visita
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
