import React, { useState } from 'react';
import {
  Waves,
  Cpu,
  Trophy,
  Music,
  Palette,
  Heart,
  Calendar,
  CheckCircle2,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { useSiteContent } from '../data/siteContentStore';

interface ExtracurricularsProps {
  openEnrollmentModal: () => void;
}

export const Extracurriculars: React.FC<ExtracurricularsProps> = ({
  openEnrollmentModal,
}) => {
  const { getPhoto } = useSiteContent();
  const [activeCategory, setActiveCategory] = useState<'all' | 'sports' | 'stem' | 'arts'>('all');

  const activities = [
    {
      id: 'natacao',
      category: 'sports',
      title: 'Academia de Natação & Desportos Aquáticos',
      tag: 'Piscina Semi-Olímpica Coberta',
      description: 'Aulas de adaptação ao meio aquático para os mais novos e treinos de alta performance (bruços, costas, mariposa e livres) com treinadores federados.',
      icon: <Waves className="w-6 h-6 text-[#084C24]" />,
      image: getPhoto('activity_natacao', 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=800&q=80'),
      frequency: '2 a 3 vezes por semana',
      age: 'Dos 3 aos 18 anos',
    },
    {
      id: 'robotica',
      category: 'stem',
      title: 'Laboratório de Robótica & Programação',
      tag: 'LEGO Education & Arduino',
      description: 'Construção de robôs, automação, pensamento computacional e introdução a Python e Scratch para resolver problemas do mundo real.',
      icon: <Cpu className="w-6 h-6 text-[#084C24]" />,
      image: getPhoto('activity_robotica', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'),
      frequency: 'Sábados e tardes pós-laborais',
      age: 'Da 3ª à 12ª Classe',
    },
    {
      id: 'karate',
      category: 'sports',
      title: 'Karaté Shotokan & Defesa Pessoal',
      tag: 'Disciplina & Autocontrolo',
      description: 'Formação com mestres graduados, graduação de cinturões e participação em torneios juvenis da Província de Maputo.',
      icon: <Trophy className="w-6 h-6 text-[#084C24]" />,
      image: getPhoto('activity_karate', 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800&q=80'),
      frequency: 'Terças e Quintas',
      age: 'Dos 4 aos 17 anos',
    },
    {
      id: 'musica',
      category: 'arts',
      title: 'Escola de Música, Piano & Coral',
      tag: 'Expressão & Teoria Musical',
      description: 'Aulas individuais de piano, guitarra clássica, flauta de bisel e coro escolar polifónico com apresentações nos saraus culturais.',
      icon: <Music className="w-6 h-6 text-[#084C24]" />,
      image: getPhoto('activity_musica', 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80'),
      frequency: 'Flexível (2x semana)',
      age: 'Todas as idades',
    },
    {
      id: 'ballet',
      category: 'arts',
      title: 'Ballet Clássico & Dança Criativa',
      tag: 'Postura & Expressão Corporal',
      description: 'Desenvolvimento da flexibilidade, postura, ritmo e graciosidade com espetáculo de gala anual no Cine-Teatro.',
      icon: <Palette className="w-6 h-6 text-[#084C24]" />,
      image: getPhoto('activity_ballet', 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80'),
      frequency: 'Segundas e Quartas',
      age: 'Dos 3 aos 14 anos',
    },
    {
      id: 'xadrez',
      category: 'stem',
      title: 'Clube de Xadrez & Lógica Estratégica',
      tag: 'Concentração & Raciocínio',
      description: 'Desenvolvimento do raciocínio espacial, cálculo de variantes, paciência e tomada de decisões sob pressão.',
      icon: <ShieldCheck className="w-6 h-6 text-[#084C24]" />,
      image: getPhoto('activity_xadrez', 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=800&q=80'),
      frequency: 'Sextas-feiras',
      age: 'A partir dos 6 anos',
    },
  ];

  const filteredActivities = activeCategory === 'all'
    ? activities
    : activities.filter((a) => a.category === activeCategory);

  return (
    <section id="atividades" className="py-16 sm:py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#084C24]/10 text-[#084C24] text-xs font-semibold uppercase tracking-wider border border-[#084C24]/20">
            <Trophy className="w-3.5 h-3.5 text-[#084C24]" />
            Desenvolvimento Holístico
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Vida Escolar, <span className="text-[#084C24] font-serif-display italic">Desporto</span> & <span className="text-[#084C24] font-serif-display italic">Artes</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Acreditamos que o sucesso escolar e a felicidade das crianças dependem de um equilíbrio rico entre estudo rigoroso, atividade física e criatividade artística.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded text-xs font-medium transition-all ${
                activeCategory === 'all' ? 'bg-[#084C24] text-white shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Todas as Modalidades
            </button>
            <button
              onClick={() => setActiveCategory('sports')}
              className={`px-3.5 py-1.5 rounded text-xs font-medium transition-all ${
                activeCategory === 'sports' ? 'bg-[#084C24] text-white shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Desporto & Natação
            </button>
            <button
              onClick={() => setActiveCategory('stem')}
              className={`px-3.5 py-1.5 rounded text-xs font-medium transition-all ${
                activeCategory === 'stem' ? 'bg-[#084C24] text-white shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Robótica & Xadrez
            </button>
            <button
              onClick={() => setActiveCategory('arts')}
              className={`px-3.5 py-1.5 rounded text-xs font-medium transition-all ${
                activeCategory === 'arts' ? 'bg-[#084C24] text-white shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Música & Ballet
            </button>
          </div>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredActivities.map((act) => (
            <div
              key={act.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={act.image}
                    alt={act.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
                  
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm p-2 rounded-lg">
                    {act.icon}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[10px] font-semibold text-white bg-slate-950/90 px-2 py-0.5 rounded border border-white/10">
                      {act.tag}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <h3 className="font-bold text-base text-slate-900 leading-snug">
                    {act.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {act.description}
                  </p>

                  <div className="pt-2.5 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-500">
                    <div>
                      <span className="font-medium text-slate-700 block">Frequência:</span>
                      <span>{act.frequency}</span>
                    </div>
                    <div>
                      <span className="font-medium text-slate-700 block">Idades:</span>
                      <span>{act.age}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={openEnrollmentModal}
                  className="w-full py-2 px-3.5 rounded-lg bg-slate-50 hover:bg-[#084C24]/10 text-[#084C24] font-medium text-xs border border-slate-200 hover:border-[#084C24]/30 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Inscrever Aluno nesta Atividade</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#084C24]" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
