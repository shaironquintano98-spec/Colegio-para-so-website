import React, { useState, useEffect } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Sparkles,
  MapPin,
  Tag,
  BookOpen,
  Waves,
  Cpu,
  FlaskConical,
  Heart,
  Smile,
  Layers,
  Sliders
} from 'lucide-react';
import { useSiteContent } from '../data/siteContentStore';

interface ArchivePhoto {
  id: string;
  title: string;
  category: 'estudo' | 'ciencias' | 'desporto' | 'infantil' | 'campus';
  categoryLabel: string;
  caption: string;
  location: string;
  url: string;
}

interface VisualArchiveCarouselProps {
  openSiteEditor?: () => void;
}

export const VisualArchiveCarousel: React.FC<VisualArchiveCarouselProps> = ({
  openSiteEditor
}) => {
  const { getPhoto } = useSiteContent();
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<ArchivePhoto | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

  // Curated list of high-definition photographs depicting school life, academic rigor and campus activities
  const rawPhotos: ArchivePhoto[] = [
    {
      id: 'photo-1',
      title: 'Aulas Práticas & Concentração em Sala',
      category: 'estudo',
      categoryLabel: 'Salas de Aula',
      caption: 'Estudantes do Ensino Secundário em sessão de estudo focado e resolução de problemas matemáticos.',
      location: 'Campus Matola-D &bull; Bloco Académico',
      url: getPhoto('archive_estudo_1', 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85')
    },
    {
      id: 'photo-2',
      title: 'Laboratório Experimental de Ciências & Química',
      category: 'ciencias',
      categoryLabel: 'Ciências & STEM',
      caption: 'Práticas de laboratório com reagentes, microscópios e acompanhamento docente no 2º Ciclo.',
      location: 'Campus Matola-D &bull; Lab de Ciências',
      url: getPhoto('archive_ciencias_1', 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1400&q=85')
    },
    {
      id: 'photo-3',
      title: 'Natação Curricular na Piscina Semi-Olímpica',
      category: 'desporto',
      categoryLabel: 'Natação & Desporto',
      caption: 'Aulas semanais de natação com técnicos federados para desenvolvimento físico e segurança aquática.',
      location: 'Complexo Aquático Coberto &bull; Matola',
      url: getPhoto('archive_desporto_1', 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1400&q=85')
    },
    {
      id: 'photo-4',
      title: 'Robótica Educativa & Programação LEGO',
      category: 'ciencias',
      categoryLabel: 'Ciências & STEM',
      caption: 'Desenvolvimento do raciocínio lógico, algoritmos e montagem de robôs desde o Ensino Primário.',
      location: 'Laboratório STEM & Informática',
      url: getPhoto('archive_stem_1', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=85')
    },
    {
      id: 'photo-5',
      title: 'Desenvolvimento Lúdico & Primeira Infância',
      category: 'infantil',
      categoryLabel: 'Primeira Infância',
      caption: 'Estimulação precoce, motricidade fina e ambiente afetuoso no Centro Infantil de Maputo.',
      location: 'Campus Maputo &bull; Bairro Central',
      url: getPhoto('archive_infantil_1', 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1400&q=85')
    },
    {
      id: 'photo-6',
      title: 'Biblioteca Central & Espaço de Leitura',
      category: 'estudo',
      categoryLabel: 'Salas de Aula',
      caption: 'Mais de 5.000 títulos físicos e postos multimédia para pesquisa orientada e leitura diária.',
      location: 'Campus Matola &bull; Biblioteca',
      url: getPhoto('archive_biblioteca_1', 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1400&q=85')
    },
    {
      id: 'photo-7',
      title: 'Educação Artística, Expressão & Criatividade',
      category: 'campus',
      categoryLabel: 'Vida no Campus',
      caption: 'Oficinas de artes plásticas, música e teatro fomentando a sensibilidade estética e cultura.',
      location: 'Pavilhão de Expressão Artística',
      url: getPhoto('archive_artes_1', 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85')
    },
    {
      id: 'photo-8',
      title: 'Pavilhão Polidesportivo & Torneios Inter-Escolares',
      category: 'desporto',
      categoryLabel: 'Natação & Desporto',
      caption: 'Futsal, Basquetebol, Voleibol e Ginástica promovendo espírito de equipa e liderança saudável.',
      location: 'Complexo Desportivo Matola-D',
      url: getPhoto('archive_quadra_1', 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1400&q=85')
    }
  ];

  const filteredPhotos = activeCategory === 'todos'
    ? rawPhotos
    : rawPhotos.filter((p) => p.category === activeCategory);

  const total = filteredPhotos.length;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  // Auto-play timer
  useEffect(() => {
    if (!isAutoPlaying || total <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => clearInterval(timer);
  }, [isAutoPlaying, total]);

  // Reset index when category changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  const activePhoto = filteredPhotos[currentIndex] || filteredPhotos[0];

  return (
    <section id="galeria-visual" className="py-20 lg:py-28 bg-white border-b border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#084C24]/10 text-[#084C24] text-xs font-bold tracking-wider uppercase border border-[#084C24]/20">
            <Camera className="w-3.5 h-3.5 text-[#084C24]" />
            Arquivo Visual & Vida Escolar
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            O Quotidiano dos Nossos Alunos em <span className="text-[#084C24] font-serif-display italic">Fotografias</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Explore a vivência diária nas nossas salas climatizadas, complexos laboratoriais, piscinas semi-olímpicas e espaços de convivência segura.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex justify-center mb-8 overflow-x-auto pb-2">
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              onClick={() => setActiveCategory('todos')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'todos'
                  ? 'bg-[#084C24] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#084C24] hover:bg-white'
              }`}
            >
              Todas as Fotos
            </button>
            <button
              onClick={() => setActiveCategory('estudo')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'estudo'
                  ? 'bg-[#084C24] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#084C24] hover:bg-white'
              }`}
            >
              Salas & Estudo
            </button>
            <button
              onClick={() => setActiveCategory('ciencias')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'ciencias'
                  ? 'bg-[#084C24] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#084C24] hover:bg-white'
              }`}
            >
              Ciências & Robótica
            </button>
            <button
              onClick={() => setActiveCategory('desporto')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'desporto'
                  ? 'bg-[#084C24] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#084C24] hover:bg-white'
              }`}
            >
              Natação & Desporto
            </button>
            <button
              onClick={() => setActiveCategory('infantil')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'infantil'
                  ? 'bg-[#084C24] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#084C24] hover:bg-white'
              }`}
            >
              Primeira Infância
            </button>
            <button
              onClick={() => setActiveCategory('campus')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'campus'
                  ? 'bg-[#084C24] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#084C24] hover:bg-white'
              }`}
            >
              Vida no Campus
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* INTERACTIVE CAROUSEL STAGE                                                */}
        {/* ========================================================================= */}
        <div
          className="relative rounded-2xl overflow-hidden bg-slate-900 shadow-lg border border-slate-200 group"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Main Slide Image */}
          <div className="relative aspect-16/9 md:aspect-21/9 max-h-[560px] w-full overflow-hidden">
            <img
              src={activePhoto.url}
              alt={activePhoto.title}
              className="w-full h-full object-cover object-center transition-all duration-700 ease-out"
            />
            {/* Cinematic Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          </div>

          {/* Slide Caption Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#084C24] text-emerald-200 text-[10px] font-bold uppercase tracking-wider border border-emerald-400/40">
                  {activePhoto.categoryLabel}
                </span>
                <span className="text-xs text-slate-300 flex items-center gap-1 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span dangerouslySetInnerHTML={{ __html: activePhoto.location }} />
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-tight drop-shadow-sm">
                {activePhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed drop-shadow-sm">
                {activePhoto.caption}
              </p>
            </div>

            {/* Lightbox / Expand Button */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setLightboxPhoto(activePhoto)}
                className="p-3 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/30 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                title="Ver em Ecrã Inteiro"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Ampliar</span>
              </button>
            </div>
          </div>

          {/* Carousel Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-950/60 hover:bg-slate-950/90 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all cursor-pointer opacity-90 group-hover:opacity-100"
            aria-label="Foto Anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-950/60 hover:bg-slate-950/90 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all cursor-pointer opacity-90 group-hover:opacity-100"
            aria-label="Próxima Foto"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Slide Indicator Dots */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-slate-950/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
            <span className="text-[11px] font-mono text-white font-bold">
              {currentIndex + 1} / {total}
            </span>
          </div>
        </div>

        {/* Thumbnail Selector Strip */}
        <div className="mt-4 grid grid-cols-4 sm:grid-cols-8 gap-2">
          {filteredPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              onClick={() => setCurrentIndex(idx)}
              className={`relative rounded-lg overflow-hidden aspect-16/10 border-2 transition-all cursor-pointer ${
                idx === currentIndex
                  ? 'border-[#084C24] ring-2 ring-[#084C24]/30 scale-102'
                  : 'border-slate-200 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={photo.url} alt={photo.title} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="relative max-w-5xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
            <button
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-950/80 hover:bg-rose-900 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-16/10 max-h-[75vh] w-full overflow-hidden bg-black">
              <img
                src={lightboxPhoto.url}
                alt={lightboxPhoto.title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-6 bg-slate-900 text-white space-y-1">
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
                <span>{lightboxPhoto.categoryLabel}</span>
                <span>&bull;</span>
                <span dangerouslySetInnerHTML={{ __html: lightboxPhoto.location }} />
              </div>
              <h4 className="text-xl font-bold text-white">{lightboxPhoto.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{lightboxPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
