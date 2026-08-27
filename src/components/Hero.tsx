import React from 'react';
import {
  GraduationCap,
  Calculator,
  Calendar,
  ShieldCheck,
  Award,
  BookOpen,
  ArrowRight,
  Play,
  CheckCircle2,
  Users,
  Building2,
  Waves,
  MapPin,
  Phone,
  Globe2
} from 'lucide-react';
import { CAMPUSES, SCHOOL_GENERAL_INFO } from '../data/schoolData';
import { useSiteContent } from '../data/siteContentStore';

interface HeroProps {
  openEnrollmentModal: () => void;
  openTuitionCalculator: () => void;
  openVisitModal: () => void;
  openVirtualTour: () => void;
  selectedCampus: 'all' | 'matola' | 'maputo';
  setSelectedCampus: (campus: 'all' | 'matola' | 'maputo') => void;
}

export const Hero: React.FC<HeroProps> = ({
  openEnrollmentModal,
  openTuitionCalculator,
  openVisitModal,
  openVirtualTour,
  selectedCampus,
  setSelectedCampus,
}) => {
  const { siteInfo, getPhoto } = useSiteContent();

  // High-resolution photography of the school campus & academic environment
  const heroBgPhoto = getPhoto(
    'hero_bg',
    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=2400&q=85'
  );

  return (
    <section id="inicio" className="relative bg-white text-slate-900 overflow-hidden border-b border-slate-100">
      
      {/* ========================================================================= */}
      {/* 1. CINEMATIC EDITORIAL HERO BANNER WITH SCHOOL PHOTOGRAPHY               */}
      {/* ========================================================================= */}
      <div className="relative min-h-[580px] lg:min-h-[640px] flex items-center justify-center bg-slate-950 overflow-hidden">
        
        {/* Background Image with Optical Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBgPhoto}
            alt="Campus do Colégio O Paraíso"
            className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000 ease-out"
          />
          {/* Multi-layered cinematic gradient for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/50" />
          <div className="absolute inset-0 bg-radial from-transparent via-slate-950/40 to-slate-950/80" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center text-white space-y-8">
          
          {/* Top Institutional Credibility Badges */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-wide shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Ano Letivo 2026 &bull; Candidaturas Abertas</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#084C24]/80 backdrop-blur-md border border-emerald-500/40 text-emerald-100 text-xs font-medium">
              <Globe2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>Padrão Cambridge & MINEDH</span>
            </div>

            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-slate-200 text-xs font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>Matola &bull; Maputo</span>
            </div>
          </div>

          {/* Large Hero Title with Anton font as requested */}
          <div className="space-y-3 max-w-5xl mx-auto">
            <p className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.3em] text-emerald-300">
              Centro Infantil e
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white font-anton drop-shadow-md leading-[0.95]">
              Colégio O Paraíso
            </h1>
            <p className="text-sm sm:text-lg md:text-xl font-normal text-slate-200 max-w-3xl mx-auto leading-relaxed pt-2">
              Educar com Amor, Rigor e Visão de Futuro. Formação de excelência do <strong>Berçário à 12ª Classe</strong> com 100% de aprovação nos Exames Nacionais.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              id="hero-enroll-btn"
              onClick={openEnrollmentModal}
              className="px-6 py-3.5 rounded-xl bg-[#084C24] hover:bg-[#06381a] active:bg-[#042611] text-white font-bold text-sm flex items-center gap-2.5 transition-all shadow-lg hover:shadow-emerald-950/50 border border-emerald-600/40 cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-white" />
              <span>Candidatura & Matrícula Online</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <button
              id="hero-visit-btn"
              onClick={openVisitModal}
              className="px-5 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 active:bg-white/30 backdrop-blur-md text-white font-semibold text-sm flex items-center gap-2 transition-all border border-white/25 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-emerald-300" />
              <span>Agendar Visita Guiada</span>
            </button>

            <button
              id="hero-tour-btn"
              onClick={openVirtualTour}
              className="px-4 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-slate-200 hover:text-white font-medium text-xs flex items-center gap-2 transition-all border border-white/15 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-emerald-400" />
              <span>Tour Virtual 360º</span>
            </button>

            <button
              id="hero-calc-btn"
              onClick={openTuitionCalculator}
              className="px-4 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-slate-200 hover:text-white font-medium text-xs flex items-center gap-2 transition-all border border-white/15 cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5 text-emerald-400" />
              <span>Simulador de Propinas</span>
            </button>
          </div>

          {/* Quick Institutional Highlights */}
          <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto text-left">
            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/15">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Currículo Integrado</span>
              </div>
              <p className="text-[11px] text-slate-300">MINEDH + Cambridge Pathway & Inglês Diário</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/15">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold mb-1">
                <Waves className="w-3.5 h-3.5" />
                <span>Desporto & Natação</span>
              </div>
              <p className="text-[11px] text-slate-300">Piscina Semi-Olímpica e Pavilhão Coberto</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/15">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold mb-1">
                <Award className="w-3.5 h-3.5" />
                <span>STEM & Robótica</span>
              </div>
              <p className="text-[11px] text-slate-300">Laboratórios de Ciências & Kits LEGO</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/15">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold mb-1">
                <Users className="w-3.5 h-3.5" />
                <span>Turmas Reduzidas</span>
              </div>
              <p className="text-[11px] text-slate-300">Rácio 1:12 para acompanhamento individual</p>
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. DUAL CAMPUS SELECTOR & QUICK ACCESS STRIP                              */}
      {/* ========================================================================= */}
      <div className="bg-slate-50/90 border-b border-slate-200/80 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-[#084C24] text-white flex items-center justify-center shadow-xs shrink-0">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Nossos Campus em Funcionamento
              </h2>
              <p className="text-xs text-slate-500">
                Escolha a unidade mais próxima para consultar contactos, infraestruturas e turmas:
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedCampus('matola')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                selectedCampus === 'matola' || selectedCampus === 'all'
                  ? 'bg-[#084C24] text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Campus Matola (Sede: Berçário à 12ª)</span>
            </button>

            <button
              onClick={() => setSelectedCampus('maputo')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                selectedCampus === 'maputo'
                  ? 'bg-[#084C24] text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Campus Maputo (Centro Infantil: 3m - 5a)</span>
            </button>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. KEY METRICS & EXCELLENCE COUNTER BAR                                   */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          
          <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-xs">
            <p className="text-3xl lg:text-4xl font-black text-[#084C24] font-serif-display tracking-tight">100%</p>
            <p className="text-xs text-slate-900 font-bold mt-1">Aprovação nos Exames Nacionais</p>
            <p className="text-[11px] text-slate-500 mt-0.5">MINEDH 10ª e 12ª Classe</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-xs">
            <p className="text-3xl lg:text-4xl font-black text-[#084C24] font-serif-display tracking-tight">15+</p>
            <p className="text-xs text-slate-900 font-bold mt-1">Anos de Tradição e Excelência</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Desde 2008 a Formar Líderes</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-xs">
            <p className="text-3xl lg:text-4xl font-black text-[#084C24] font-serif-display tracking-tight">2</p>
            <p className="text-xs text-slate-900 font-bold mt-1">Campus Próprios Equipados</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Matola-D (Sede) & Maputo Central</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-xs">
            <p className="text-3xl lg:text-4xl font-black text-[#084C24] font-serif-display tracking-tight">1:12</p>
            <p className="text-xs text-slate-900 font-bold mt-1">Rácio Docente / Aluno</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Ensino Personalizado e Rigor</p>
          </div>

        </div>
      </div>

    </section>
  );
};
