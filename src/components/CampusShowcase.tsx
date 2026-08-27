import React, { useState } from 'react';
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Waves,
  Cpu,
  FlaskConical,
  Trophy,
  BookOpen,
  Utensils,
  HeartHandshake,
  Sun,
  Music,
  ShieldCheck,
  Calendar,
  ExternalLink,
  ChevronRight,
  Eye
} from 'lucide-react';
import { CAMPUSES } from '../data/schoolData';
import { CampusInfo } from '../types';
import { useSiteContent } from '../data/siteContentStore';

interface CampusShowcaseProps {
  openVisitModal: () => void;
  openVirtualTour: (campusId?: 'matola' | 'maputo') => void;
  selectedCampus: 'all' | 'matola' | 'maputo';
  setSelectedCampus: (campus: 'all' | 'matola' | 'maputo') => void;
}

export const CampusShowcase: React.FC<CampusShowcaseProps> = ({
  openVisitModal,
  openVirtualTour,
  selectedCampus,
  setSelectedCampus,
}) => {
  const { siteInfo, getPhoto } = useSiteContent();
  const [activeCampusTab, setActiveCampusTab] = useState<'matola' | 'maputo'>('matola');

  const facilityIcons: Record<string, React.ReactNode> = {
    Waves: <Waves className="w-5 h-5 text-[#084C24]" />,
    Cpu: <Cpu className="w-5 h-5 text-[#084C24]" />,
    FlaskConical: <FlaskConical className="w-5 h-5 text-[#084C24]" />,
    Trophy: <Trophy className="w-5 h-5 text-[#084C24]" />,
    BookOpen: <BookOpen className="w-5 h-5 text-[#084C24]" />,
    Utensils: <Utensils className="w-5 h-5 text-[#084C24]" />,
    HeartHandshake: <HeartHandshake className="w-5 h-5 text-[#084C24]" />,
    Sun: <Sun className="w-5 h-5 text-[#084C24]" />,
    Music: <Music className="w-5 h-5 text-[#084C24]" />,
    ShieldCheck: <ShieldCheck className="w-5 h-5 text-[#084C24]" />,
  };

  const campusesToDisplay = (selectedCampus === 'all'
    ? CAMPUSES
    : CAMPUSES.filter((c) => c.id === selectedCampus)
  ).map((c) => {
    if (c.id === 'matola') {
      return {
        ...c,
        image: getPhoto('campus_matola', c.image),
        address: siteInfo.addressMatola || c.address,
        phone: siteInfo.phoneMatola || c.phone,
      };
    } else {
      return {
        ...c,
        image: getPhoto('campus_maputo', c.image),
        address: siteInfo.addressMaputo || c.address,
        phone: siteInfo.phoneMaputo || c.phone,
      };
    }
  });

  return (
    <section id="sobre-campi" className="py-16 sm:py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#084C24]/10 text-[#084C24] text-xs font-semibold uppercase tracking-wider border border-[#084C24]/20">
            <Building2 className="w-3.5 h-3.5 text-[#084C24]" />
            Infraestruturas de Referência
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Nossos Campus em <span className="text-[#084C24] font-serif-display italic">Matola</span> e <span className="text-[#084C24] font-serif-display italic">Maputo</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Espaços amplos, seguros e projetados para inspirar a descoberta científica, a prática desportiva e o conforto de cada faixa etária.
          </p>
        </div>

        {/* Campus Switcher */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              onClick={() => setSelectedCampus('matola')}
              className={`px-3.5 py-1.5 rounded text-xs font-medium transition-all ${
                selectedCampus === 'matola'
                  ? 'bg-[#084C24] text-white shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Campus Matola (Sede Completa)
            </button>
            <button
              onClick={() => setSelectedCampus('maputo')}
              className={`px-3.5 py-1.5 rounded text-xs font-medium transition-all ${
                selectedCampus === 'maputo'
                  ? 'bg-[#084C24] text-white shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Campus Maputo (Centro Infantil)
            </button>
            <button
              onClick={() => setSelectedCampus('all')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                selectedCampus === 'all'
                  ? 'bg-[#084C24] text-white shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ver Ambos
            </button>
          </div>
        </div>

        {/* Campuses Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {campusesToDisplay.map((campus) => (
            <div
              key={campus.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 flex flex-col justify-between"
            >
              <div>
                {/* Photo with overlay */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={campus.image}
                    alt={campus.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                  
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={() => openVirtualTour(campus.id)}
                      className="px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-medium backdrop-blur-sm border border-white/20 flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5 text-white" />
                      <span>Tour 360º</span>
                    </button>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-[#084C24] px-2 py-0.5 rounded inline-block mb-1">
                      {campus.city}
                    </span>
                    <h3 className="text-xl font-bold text-white leading-tight">
                      {campus.name}
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">{campus.tagline}</p>
                  </div>
                </div>

                {/* Campus Content */}
                <div className="p-5 space-y-5">
                  {/* Address & Contacts */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                    <div className="space-y-1.5">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#084C24] shrink-0 mt-0.5" />
                        <span>{campus.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#084C24] shrink-0" />
                        <span>{campus.hours}</span>
                      </div>
                    </div>
                    <div className="space-y-1.5 sm:border-l sm:border-slate-200 sm:pl-3">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-[#084C24] shrink-0" />
                        <span className="font-semibold text-slate-800">{campus.phone[0]}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-[#084C24] shrink-0" />
                        <span className="truncate">{campus.email}</span>
                      </div>
                    </div>
                  </div>

                  {/* Key Facilities */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
                      Instalações e Equipamentos
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {campus.facilities.map((fac, idx) => (
                        <div
                          key={idx}
                          className="p-3 bg-white rounded-lg border border-slate-200 hover:border-[#084C24] transition-colors"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <div className="p-1 rounded bg-[#084C24]/10 shrink-0">
                              {facilityIcons[fac.icon] || <Building2 className="w-3.5 h-3.5 text-[#084C24]" />}
                            </div>
                            <h5 className="text-xs font-semibold text-slate-800">{fac.title}</h5>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-normal pl-7">
                            {fac.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Levels Offered in this Campus */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                      Ciclos Disponíveis neste Campus
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {campus.levelsOffered.map((lvl, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-medium bg-[#084C24]/10 text-[#084C24] border border-[#084C24]/20 px-2.5 py-0.5 rounded-md"
                        >
                          &bull; {lvl}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              {/* Bottom Buttons */}
              <div className="p-5 pt-0 flex items-center gap-2.5">
                <button
                  onClick={openVisitModal}
                  className="flex-1 py-2.5 px-4 rounded-lg bg-[#084C24] hover:bg-[#06381a] active:bg-[#042611] text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors border border-[#084C24]"
                >
                  <Calendar className="w-3.5 h-3.5 text-white" />
                  <span>Marcar Visita a {campus.name.split(' ')[1]}</span>
                </button>
                <button
                  onClick={() => openVirtualTour(campus.id)}
                  className="py-2.5 px-3 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium flex items-center gap-1 border border-slate-200 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-[#084C24]" />
                  <span>Tour</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
