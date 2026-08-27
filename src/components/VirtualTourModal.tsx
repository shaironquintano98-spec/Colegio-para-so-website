import React, { useState } from 'react';
import {
  X,
  Eye,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Waves,
  Cpu,
  FlaskConical,
  BookOpen,
  Trophy,
  Baby
} from 'lucide-react';
import { useSiteContent } from '../data/siteContentStore';

interface VirtualTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCampus?: 'matola' | 'maputo';
}

export const VirtualTourModal: React.FC<VirtualTourModalProps> = ({
  isOpen,
  onClose,
  initialCampus = 'matola',
}) => {
  const { getPhoto } = useSiteContent();
  const [activeCampus, setActiveCampus] = useState<'matola' | 'maputo'>(initialCampus);
  const [activePhotoIdx, setActivePhotoIdx] = useState<number>(0);

  const matolaTourPhotos = [
    {
      title: 'Piscina Semi-Olímpica Aquecida & Complexo Aquático',
      caption: 'Estrutura coberta com 25 metros de comprimento, balneários individuais e sistema de filtragem contínua de água.',
      image: getPhoto('tour_matola_piscina', 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80'),
      icon: <Waves className="w-4 h-4 text-cyan-400" />,
    },
    {
      title: 'Laboratório de Robótica, Programação & Informática',
      caption: '30 postos de trabalho de última geração com ligação por fibra óptica de 500Mbps e bancadas de robótica LEGO Education.',
      image: getPhoto('tour_matola_robotica', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80'),
      icon: <Cpu className="w-4 h-4 text-indigo-400" />,
    },
    {
      title: 'Laboratório Experimental de Física, Química & Biologia',
      caption: 'Equipado com microscópios ópticos, reagentes certificados e bancadas com pontos de gás e água para práticas do 2º Ciclo.',
      image: getPhoto('tour_matola_laboratorio', 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80'),
      icon: <FlaskConical className="w-4 h-4 text-emerald-400" />,
    },
    {
      title: 'Pavilhão Polidesportivo Coberto & Ginásio',
      caption: 'Piso amortecido de alto impacto para a prática segura de Futsal, Basquetebol, Voleibol e Karaté Shotokan.',
      image: getPhoto('tour_matola_polidesportivo', 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80'),
      icon: <Trophy className="w-4 h-4 text-amber-400" />,
    },
    {
      title: 'Biblioteca Central & Sala de Estudo Orientado',
      caption: 'Acervo com mais de 5.000 títulos pedagógicos, literatura lusófona e computadores para pesquisa académica.',
      image: getPhoto('tour_matola_biblioteca', 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80'),
      icon: <BookOpen className="w-4 h-4 text-blue-400" />,
    },
  ];

  const maputoTourPhotos = [
    {
      title: 'Berçário Climatizado & Lactário Esterilizado',
      caption: 'Ambiente aconchegante, silencioso e rigorosamente higienizado com monitorização constante por educadoras e enfermeira.',
      image: getPhoto('tour_maputo_bercario', 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=1200&q=80'),
      icon: <Baby className="w-4 h-4 text-rose-400" />,
    },
    {
      title: 'Parque Infantil Sensorial & Zona de Jogos',
      caption: 'Relva sintética antialérgica, escorregas protegidos e brinquedos psicomotores para estímulo da coordenação motora.',
      image: getPhoto('tour_maputo_parque', 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80'),
      icon: <Baby className="w-4 h-4 text-emerald-400" />,
    },
    {
      title: 'Salas de Aula Pré-Escolares com Luz Natural',
      caption: 'Mobiliário ergonómico dimensionado para crianças dos 3 aos 5 anos com cantinhos de leitura e expressão plástica.',
      image: getPhoto('tour_maputo_salas', 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80'),
      icon: <BookOpen className="w-4 h-4 text-amber-400" />,
    },
  ];

  if (!isOpen) return null;

  const currentPhotos = activeCampus === 'matola' ? matolaTourPhotos : maputoTourPhotos;
  const currentPhoto = currentPhotos[activePhotoIdx] || currentPhotos[0];

  const nextPhoto = () => {
    setActivePhotoIdx((prev) => (prev + 1) % currentPhotos.length);
  };

  const prevPhoto = () => {
    setActivePhotoIdx((prev) => (prev - 1 + currentPhotos.length) % currentPhotos.length);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-slate-900 text-white rounded-3xl shadow-2xl border border-slate-700 max-w-4xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-slate-950 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#084C24] text-white shadow-xs">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base">Tour Virtual & Galeria dos Campus</h3>
              <p className="text-xs text-slate-400">Explore as instalações do Colégio O Paraíso</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex p-1 bg-slate-800 rounded-lg text-xs font-medium">
              <button
                onClick={() => {
                  setActiveCampus('matola');
                  setActivePhotoIdx(0);
                }}
                className={`px-3 py-1 rounded-md transition-colors ${
                  activeCampus === 'matola' ? 'bg-[#084C24] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Campus Matola-D
              </button>
              <button
                onClick={() => {
                  setActiveCampus('maputo');
                  setActivePhotoIdx(0);
                }}
                className={`px-3 py-1 rounded-md transition-colors ${
                  activeCampus === 'maputo' ? 'bg-[#084C24] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Campus Maputo
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Big Interactive Photo Viewer */}
        <div className="relative flex-1 bg-black min-h-[350px] sm:min-h-[420px] flex items-center justify-center overflow-hidden">
          <img
            src={currentPhoto.image}
            alt={currentPhoto.title}
            className="w-full h-full object-cover max-h-[500px]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>

          {/* Navigation Arrows */}
          <button
            onClick={prevPhoto}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/70 hover:bg-[#084C24] text-white transition-all backdrop-blur-sm"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextPhoto}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/70 hover:bg-[#084C24] text-white transition-all backdrop-blur-sm"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Caption Overlay */}
          <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/10 space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              {currentPhoto.icon}
              <span>{currentPhoto.title}</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {currentPhoto.caption}
            </p>
          </div>
        </div>

        {/* Thumbnails Row */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2 overflow-x-auto shrink-0">
          {currentPhotos.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActivePhotoIdx(idx)}
              className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                activePhotoIdx === idx ? 'border-[#084C24] scale-105' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};
