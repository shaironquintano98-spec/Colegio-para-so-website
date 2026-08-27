import React, { useState } from 'react';
import {
  GraduationCap,
  Baby,
  Smile,
  BookOpen,
  Atom,
  Clock,
  CheckCircle2,
  Calendar,
  ArrowRight,
  Download,
  Layers
} from 'lucide-react';
import { EDUCATION_PROGRAMS } from '../data/schoolData';
import { EducationLevel } from '../types';
import { useSiteContent } from '../data/siteContentStore';

interface EducationalProgramsProps {
  openEnrollmentModal: (level?: EducationLevel) => void;
  openVisitModal: () => void;
}

export const EducationalPrograms: React.FC<EducationalProgramsProps> = ({
  openEnrollmentModal,
  openVisitModal,
}) => {
  const { getPhoto } = useSiteContent();
  const [selectedLevel, setSelectedLevel] = useState<EducationLevel>('primario');

  const baseProgram = EDUCATION_PROGRAMS.find((p) => p.id === selectedLevel) || EDUCATION_PROGRAMS[2];
  
  const currentProgram = {
    ...baseProgram,
    bannerImage: getPhoto(`program_${baseProgram.id}`, baseProgram.bannerImage)
  };

  const levelIcons: Record<EducationLevel, React.ReactNode> = {
    creche: <Baby className="w-5 h-5" />,
    jardim: <Smile className="w-5 h-5" />,
    primario: <BookOpen className="w-5 h-5" />,
    secundario: <Atom className="w-5 h-5" />,
  };

  return (
    <section id="ensino" className="py-16 sm:py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#084C24]/10 text-[#084C24] text-xs font-semibold uppercase tracking-wider border border-[#084C24]/20">
            <Layers className="w-3.5 h-3.5 text-[#084C24]" />
            Oferta Curricular Completa
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Educação Integral do <span className="text-[#084C24] font-serif-display italic">Berçário</span> ao <span className="text-[#084C24] font-serif-display italic">Ensino Secundário</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Acompanhamos cada etapa do crescimento do seu filho com metodologias pedagógicas adaptadas, corpo docente qualificado e infraestruturas especializadas.
          </p>
        </div>

        {/* Level Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {EDUCATION_PROGRAMS.map((prog) => {
            const isSelected = prog.id === selectedLevel;
            return (
              <button
                key={prog.id}
                id={`level-tab-${prog.id}`}
                onClick={() => setSelectedLevel(prog.id)}
                className={`p-4 rounded-xl text-left transition-all border flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#084C24] bg-[#084C24]/5 shadow-xs'
                    : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      isSelected
                        ? 'bg-[#084C24] text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {levelIcons[prog.id]}
                  </div>
                  <span className="text-[11px] font-medium text-slate-600 bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
                    {prog.ageRange}
                  </span>
                </div>
                <div>
                  <h3 className={`font-bold text-sm sm:text-base ${isSelected ? 'text-[#084C24]' : 'text-slate-800'}`}>
                    {prog.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{prog.grades}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Program Card */}
        <div className="bg-white text-slate-900 rounded-2xl overflow-hidden shadow-xs border border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Content Area */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#084C24] uppercase tracking-wider">
                  <GraduationCap className="w-3.5 h-3.5 text-[#084C24]" />
                  <span>{currentProgram.ageRange} &bull; {currentProgram.grades}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif-display">
                  {currentProgram.title}
                </h3>
                <p className="text-[#084C24] text-sm font-medium">
                  {currentProgram.subtitle}
                </p>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed pt-1">
                  {currentProgram.description}
                </p>
              </div>

              {/* Schedule block */}
              <div className="flex items-center gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
                <Clock className="w-4 h-4 text-[#084C24] shrink-0" />
                <div>
                  <span className="font-semibold text-slate-900">Horário Letivo: </span>
                  <span>{currentProgram.schedule}</span>
                </div>
              </div>

              {/* Curriculum & Key Pillars */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
                  Destaques Curriculares & Disciplinas Chave
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {currentProgram.curriculumHighlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#084C24] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Distinguishing Features */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
                  Diferenciais & Apoio Pedagógico
                </h4>
                <div className="space-y-1.5 text-xs text-slate-700">
                  {currentProgram.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#084C24] shrink-0"></span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons for this specific level */}
              <div className="pt-4 flex flex-wrap items-center gap-3 border-t border-slate-100">
                <button
                  id={`program-enroll-${currentProgram.id}`}
                  onClick={() => openEnrollmentModal(currentProgram.id)}
                  className="px-4 py-2.5 rounded-lg bg-[#084C24] hover:bg-[#06381a] active:bg-[#042611] text-white font-medium text-xs flex items-center gap-2 transition-all border border-[#084C24]"
                >
                  <GraduationCap className="w-4 h-4 text-white" />
                  <span>Inscrever em {currentProgram.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={openVisitModal}
                  className="px-4 py-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 font-medium text-xs flex items-center gap-2 border border-slate-200 transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#084C24]" />
                  <span>Agendar Visita a Este Polo</span>
                </button>
              </div>

            </div>

            {/* Right Photo & Stats Banner */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full">
              <img
                src={currentProgram.bannerImage}
                alt={currentProgram.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
              
              {/* Floating Badge */}
              <div className="absolute bottom-5 left-5 right-5 p-3.5 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200 text-xs space-y-1 shadow-md">
                <div className="flex items-center justify-between text-slate-900 font-semibold">
                  <span className="flex items-center gap-1.5 text-xs">
                    <span className="w-2 h-2 rounded-full bg-[#084C24]"></span>
                    Polo Homologado MINEDH
                  </span>
                  <span className="bg-[#084C24]/10 border border-[#084C24]/20 px-2 py-0.5 rounded text-[10px] text-[#084C24] font-semibold">Moçambique</span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Manual curricular completo e fichas pedagógicas disponíveis para download após confirmação de matrícula.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
