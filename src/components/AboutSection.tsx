import React, { useState } from 'react';
import {
  Compass,
  Heart,
  Target,
  Award,
  Users,
  CheckCircle,
  Eye,
  Lightbulb,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Quote
} from 'lucide-react';
import { SCHOOL_GENERAL_INFO } from '../data/schoolData';
import { useSiteContent } from '../data/siteContentStore';

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'missao' | 'valores' | 'pedagogia' | 'direcao'>('missao');
  const { siteInfo, getPhoto } = useSiteContent();

  const missionPhoto = getPhoto('about_mission', 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=80');
  const directorPhoto = getPhoto('about_director', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80');

  return (
    <section id="sobre" className="py-16 sm:py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#084C24]/10 text-[#084C24] text-xs font-semibold uppercase tracking-wider border border-[#084C24]/20">
            <Compass className="w-3.5 h-3.5 text-[#084C24]" />
            Nossa Identidade & Propósito
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Mais que uma Escola, uma <span className="text-[#084C24] font-serif-display italic">Segunda Casa</span> de Aprendizagem
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {siteInfo.motto} — No <span className="font-semibold text-[#084C24]">{siteInfo.shortName || 'Colégio O Paraíso'}</span>, conjugamos a afetividade dos primeiros anos com a exigência académica de topo para o acesso às melhores universidades mundiais.
          </p>
        </div>

        {/* Dynamic Nav Tabs */}
        <div className="flex justify-center mb-8 overflow-x-auto pb-2">
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              id="tab-btn-missao"
              onClick={() => setActiveTab('missao')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'missao'
                  ? 'bg-[#084C24] text-white shadow-xs font-semibold'
                  : 'text-slate-700 hover:text-[#084C24] hover:bg-white'
              }`}
            >
              <Target className="w-4 h-4" />
              Missão & Visão
            </button>
            <button
              id="tab-btn-valores"
              onClick={() => setActiveTab('valores')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'valores'
                  ? 'bg-[#084C24] text-white shadow-xs font-semibold'
                  : 'text-slate-700 hover:text-[#084C24] hover:bg-white'
              }`}
            >
              <Heart className="w-4 h-4" />
              Valores Centrais
            </button>
            <button
              id="tab-btn-pedagogia"
              onClick={() => setActiveTab('pedagogia')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'pedagogia'
                  ? 'bg-[#084C24] text-white shadow-xs font-semibold'
                  : 'text-slate-700 hover:text-[#084C24] hover:bg-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Projeto Pedagógico
            </button>
            <button
              id="tab-btn-direcao"
              onClick={() => setActiveTab('direcao')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'direcao'
                  ? 'bg-[#084C24] text-white shadow-xs font-semibold'
                  : 'text-slate-700 hover:text-[#084C24] hover:bg-white'
              }`}
            >
              <Quote className="w-4 h-4" />
              Palavra da Direção
            </button>
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200">
          
          {/* TAB 1: MISSÃO & VISÃO */}
          {activeTab === 'missao' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center animate-in fade-in duration-300">
              <div className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 font-serif-display">
                    <Target className="w-5 h-5 text-[#084C24]" />
                    Nossa Missão
                  </h3>
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                    {siteInfo.missionText}
                  </p>
                </div>

                <div className="pt-1">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 font-serif-display">
                    <Eye className="w-5 h-5 text-[#084C24]" />
                    Nossa Visão
                  </h3>
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                    {siteInfo.visionText}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                    <p className="text-xs font-bold text-[#084C24]">Inovação Contínua</p>
                    <p className="text-xs text-slate-600 mt-1">Laboratórios modernos e literacia digital desde o primário.</p>
                  </div>
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                    <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#084C24]"></span>
                      Cultura de Rigor
                    </p>
                    <p className="text-xs text-slate-600 mt-1">100% de sucesso consistente nos exames oficiais.</p>
                  </div>
                </div>
              </div>

              <div className="relative rounded-xl overflow-hidden aspect-4/3 border border-slate-200">
                <img
                  src={missionPhoto}
                  alt="Alunos e Professores do Colégio O Paraíso"
                  className="w-full h-full object-cover transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-5">
                  <p className="text-white text-xs font-medium italic">
                    &ldquo;O conhecimento é a árvore sagrada que alimenta o futuro das nossas crianças.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VALORES */}
          {activeTab === 'valores' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="text-center max-w-2xl mx-auto">
                <h3 className="text-xl font-bold text-slate-900">Os 4 Pilares da Cultura Paraíso</h3>
                <p className="text-xs text-slate-500 mt-1">Princípios inegociáveis vivenciados diariamente em sala de aula e no recreio</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 hover:border-[#084C24] transition-all">
                  <div className="w-10 h-10 rounded-lg bg-[#084C24]/10 flex items-center justify-center text-[#084C24] mb-3">
                    <Award className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">Excelência & Rigor</h4>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Compromisso inabalável com o mérito, disciplina académica, hábitos sólidos de estudo e superação contínua de metas.
                  </p>
                </div>

                <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 hover:border-[#084C24] transition-all">
                  <div className="w-10 h-10 rounded-lg bg-[#084C24]/10 flex items-center justify-center text-[#084C24] mb-3">
                    <Heart className="w-5 h-5 text-[#084C24]" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">Afetividade & Cuidado</h4>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Respeito pela individualidade, empatia e ambiente familiar que garante segurança emocional e autoestima.
                  </p>
                </div>

                <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 hover:border-[#084C24] transition-all">
                  <div className="w-10 h-10 rounded-lg bg-[#084C24]/10 flex items-center justify-center text-[#084C24] mb-3">
                    <Lightbulb className="w-5 h-5 text-[#084C24]" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">Inovação & Criatividade</h4>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Estímulo ao pensamento científico, resolução de problemas reais, robótica educativa e expressão artística.
                  </p>
                </div>

                <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 hover:border-[#084C24] transition-all">
                  <div className="w-10 h-10 rounded-lg bg-[#084C24]/10 flex items-center justify-center text-[#084C24] mb-3">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">Ética & Cidadania</h4>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Honestidade, responsabilidade social, valorização da cultura e património moçambicano e consciência ambiental.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PROJETO PEDAGÓGICO */}
          {activeTab === 'pedagogia' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-xl font-bold text-slate-900">
                  Metodologia Centrada no Aluno & Padrões Globais
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  O nosso modelo pedagógico integra as diretrizes oficiais do Ministério da Educação e Desenvolvimento Humano (MINEDH) com metodologias ativas contemporâneas.
                </p>

                <div className="space-y-2.5 pt-1">
                  <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <CheckCircle className="w-4 h-4 text-[#084C24] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Bilinguismo e Comunicação Global</h4>
                      <p className="text-xs text-slate-600">Língua Inglesa lecionada diariamente desde a educação infantil com foco na conversação prática.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <CheckCircle className="w-4 h-4 text-[#084C24] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Educação STEM e Prática Experimental</h4>
                      <p className="text-xs text-slate-600">Aulas práticas nos laboratórios de Física, Química, Biologia e Informática para consolidar o método científico.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <CheckCircle className="w-4 h-4 text-[#084C24] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Desenvolvimento Desportivo & Natação Obrigatória</h4>
                      <p className="text-xs text-slate-600">A natação e os desportos coletivos promovem saúde física, resiliência, liderança e espírito de equipa.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#084C24] text-white p-6 rounded-xl space-y-3.5 shadow-sm">
                <GraduationCap className="w-8 h-8 text-white" />
                <h4 className="text-base font-bold">Rumo ao Ensino Superior</h4>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Os nossos estudantes do 2º Ciclo Secundário beneficiam de planos intensivos de preparação para exames de admissão universitária (UEM, ISCTEM, UP, A Politécnica) e candidaturas a bolsas internacionais em Portugal, África do Sul, Reino Unido, Brasil e EUA.
                </p>
                <div className="p-2.5 bg-[#06381a] rounded-lg text-xs flex items-center justify-between font-medium">
                  <span>Taxa de Entrada Universitária:</span>
                  <span className="font-bold text-white text-sm">96.4%</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: MENSAGEM DA DIREÇÃO */}
          {activeTab === 'direcao' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="lg:col-span-4 text-center">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-2 border-[#084C24] mb-3">
                  <img
                    src={directorPhoto}
                    alt={siteInfo.director}
                    className="w-full h-full object-cover transition-all duration-300"
                  />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">{siteInfo.director}</h4>
                <p className="text-xs text-[#084C24] font-medium">{siteInfo.directorRole}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{siteInfo.directorCredentials}</p>
              </div>

              <div className="lg:col-span-8 space-y-3.5 text-slate-600 text-sm leading-relaxed border-l-0 lg:border-l lg:border-slate-200 lg:pl-8">
                <Quote className="w-7 h-7 text-[#084C24]/30" />
                <p className="italic text-slate-800 text-sm sm:text-base font-serif">
                  &ldquo;{siteInfo.directorQuote}&rdquo;
                </p>
                <p className="text-xs sm:text-sm">
                  {siteInfo.directorMessage}
                </p>
                <div className="pt-2 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span>Matola e Maputo, Moçambique</span>
                  <span className="text-[#084C24] font-semibold">Ano Letivo 2026</span>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
