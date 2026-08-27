import React, { useState, useEffect, useRef } from 'react';
import { Logo } from './Logo';
import {
  Phone,
  Mail,
  MapPin,
  Calendar,
  User,
  Menu,
  X,
  GraduationCap,
  ChevronDown,
  Clock,
  Calculator,
  Search,
  BookOpen,
  Building2,
  ShieldCheck,
  ExternalLink,
  Sliders
} from 'lucide-react';
import { CAMPUSES, SCHOOL_GENERAL_INFO } from '../data/schoolData';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  openEnrollmentModal: () => void;
  openPortalModal: () => void;
  openTeacherPortalModal: () => void;
  openAdminPortalModal: () => void;
  openVisitModal: () => void;
  openSiteEditorModal?: () => void;
  selectedCampus: 'all' | 'matola' | 'maputo';
  setSelectedCampus: (campus: 'all' | 'matola' | 'maputo') => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  setActiveSection,
  openEnrollmentModal,
  openPortalModal,
  openTeacherPortalModal,
  openAdminPortalModal,
  openVisitModal,
  openSiteEditorModal,
  selectedCampus,
  setSelectedCampus,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    let lastScrollY = window.pageYOffset || document.documentElement.scrollTop || window.scrollY || 0;
    let ticking = false;
    let isInitialized = false;

    // Grace period for Chrome scroll restoration & anchor links
    const initTimer = setTimeout(() => {
      isInitialized = true;
      lastScrollY = window.pageYOffset || document.documentElement.scrollTop || window.scrollY || 0;
    }, 400);

    const updateScroll = () => {
      const currentScrollY =
        window.pageYOffset || document.documentElement.scrollTop || window.scrollY || 0;

      setIsScrolled(currentScrollY > 15);

      if (!isInitialized) {
        lastScrollY = currentScrollY;
        ticking = false;
        return;
      }

      // If we are at the top of the page, always show header
      if (currentScrollY < 60) {
        setIsVisible(true);
      } else {
        const delta = currentScrollY - lastScrollY;
        // Scrolling DOWN -> Hide the header with smooth transition
        if (delta > 10) {
          setIsVisible(false);
          setActiveDropdown(null);
        }
        // Scrolling UP -> Reveal the header with smooth transition
        else if (delta < -8) {
          setIsVisible(true);
        }
      }

      lastScrollY = Math.max(0, currentScrollY);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(initTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navItems = [
    { id: 'inicio', label: 'Início' },
    {
      id: 'sobre',
      label: 'Sobre Nós',
      dropdown: [
        { id: 'sobre-historia', label: 'História & Visão Pedagógica' },
        { id: 'sobre-campi', label: 'Nossos Campus (Matola & Maputo)' },
        { id: 'sobre-direcao', label: 'Mensagem da Direção' },
      ],
    },
    { id: 'cambridge', label: 'Cambridge & Padrões' },
    {
      id: 'ensino',
      label: 'Ensino & Ciclos',
      dropdown: [
        { id: 'ensino-creche', label: 'Berçário & Creche (3m - 2 anos)' },
        { id: 'ensino-jardim', label: 'Jardim Infantil (3 - 5 anos)' },
        { id: 'ensino-primario', label: 'Ensino Primário (1ª à 6ª Classe)' },
        { id: 'ensino-secundario', label: 'Ensino Secundário (7ª à 12ª - Ciências & Letras)' },
      ],
    },
    { id: 'galeria-visual', label: 'Arquivo Visual' },
    { id: 'atividades', label: 'Vida Escolar & Desporto' },
    { id: 'calculadora', label: 'Simulador de Propinas' },
    { id: 'noticias', label: 'Notícias & Agenda' },
    { id: 'biblioteca', label: 'Recursos & Exames' },
    { id: 'contactos', label: 'Contactos' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ease-in-out transform ${
        isVisible || mobileMenuOpen
          ? 'translate-y-0 opacity-100'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      {/* Top Institutional Bar with Campus Selector & Emergency Contacts */}
      <div className="bg-[#042611] text-slate-100 text-xs py-1.5 px-4 border-b border-[#084C24]/30 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Quick campus switch & announcement */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-emerald-300 font-bold flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Campus:
              </span>
              <button
                id="campus-btn-matola"
                onClick={() => setSelectedCampus('matola')}
                className={`px-3 py-1 rounded text-[11px] font-semibold transition-all ${
                  selectedCampus === 'matola'
                    ? 'bg-[#084C24] text-white shadow-xs'
                    : 'bg-black/20 text-slate-200 hover:bg-[#084C24]/50'
                }`}
              >
                Matola (Sede)
              </button>
              <button
                id="campus-btn-maputo"
                onClick={() => setSelectedCampus('maputo')}
                className={`px-3 py-1 rounded text-[11px] font-semibold transition-all ${
                  selectedCampus === 'maputo'
                    ? 'bg-[#084C24] text-white shadow-xs'
                    : 'bg-black/20 text-slate-200 hover:bg-[#084C24]/50'
                }`}
              >
                Maputo (Centro Infantil)
              </button>
              <button
                id="campus-btn-all"
                onClick={() => setSelectedCampus('all')}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all ${
                  selectedCampus === 'all'
                    ? 'bg-[#084C24]/60 text-white border border-white/20'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Ver Ambos
              </button>
            </div>

            <div className="hidden lg:flex items-center gap-4 text-emerald-100/80 border-l border-[#084C24]/40 pl-4 text-[11px]">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-white" />
                Seg-Sex: 07h00 - 17h30
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-white" />
                Matola-D & Maputo Central
              </span>
            </div>
          </div>

          {/* Contact shortcuts & Fast Portal access */}
          <div className="flex items-center gap-3 text-[11px]">
            <a
              href="tel:+258843124590"
              className="flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-white" />
              <span>+258 84 312 4590</span>
            </a>
            <a
              href="mailto:info@colegioparaiso.ac.mz"
              className="hidden lg:flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-white" />
              <span>info@colegioparaiso.ac.mz</span>
            </a>

            {openSiteEditorModal && (
              <button
                id="header-cms-top-btn"
                onClick={openSiteEditorModal}
                className="text-emerald-200 hover:text-white font-semibold flex items-center gap-1 text-[11px] bg-emerald-900/60 hover:bg-emerald-800 border border-emerald-500/40 px-2.5 py-0.5 rounded transition-all shadow-xs"
                title="Editar fotos da galeria e informações do site"
              >
                <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                <span>Editar Site / CMS</span>
              </button>
            )}

            <button
              id="header-teacher-top-btn"
              onClick={openTeacherPortalModal}
              className="text-white hover:text-emerald-200 font-semibold flex items-center gap-1 text-[11px] bg-black/20 border border-[#084C24] px-2.5 py-0.5 rounded transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-300" />
              Área do Professor
            </button>

            <button
              id="header-admin-top-btn"
              onClick={openAdminPortalModal}
              className="text-white hover:text-emerald-200 font-semibold flex items-center gap-1 text-[11px] bg-black/20 border border-white/20 px-2.5 py-0.5 rounded transition-colors"
            >
              <Building2 className="w-3.5 h-3.5 text-white" />
              Área da Direção
            </button>

            <button
              id="header-visit-btn"
              onClick={openVisitModal}
              className="text-white hover:text-emerald-200 font-semibold flex items-center gap-1 text-[11px] underline underline-offset-4 ml-1 transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-white" />
              Agendar Visita
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`bg-white/98 backdrop-blur-md transition-all duration-200 ${
          isScrolled ? 'shadow-xs py-2 border-b border-slate-200' : 'py-3 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Official Logo Brand */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('inicio')}
            className="focus:outline-none text-left"
          >
            <Logo size="md" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1 lg:space-x-1.5 text-xs font-semibold text-slate-700">
            {navItems.map((item) => {
              const isItemActive =
                activeSection === item.id ||
                (item.dropdown && item.dropdown.some((d) => d.id === activeSection));

              if (item.dropdown) {
                return (
                  <div
                    key={item.id}
                    className="relative group"
                    onMouseEnter={() => setActiveDropdown(item.id)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      id={`nav-${item.id}`}
                      className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-all text-xs font-semibold ${
                        isItemActive
                          ? 'text-[#084C24] bg-[#084C24]/10 font-bold'
                          : 'text-slate-700 hover:text-[#084C24] hover:bg-slate-50'
                      }`}
                      onClick={() => handleNavClick(item.id)}
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 text-slate-400" />
                    </button>

                    {/* Dropdown Menu */}
                    {activeDropdown === item.id && (
                      <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-lg border border-slate-100 py-1.5 animate-in fade-in slide-in-from-top-1 duration-150 z-50">
                        {item.dropdown.map((sub) => (
                          <button
                            key={sub.id}
                            id={`nav-sub-${sub.id}`}
                            onClick={() => handleNavClick(sub.id)}
                            className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-[#084C24]/10 hover:text-[#084C24] font-medium transition-colors flex items-center justify-between"
                          >
                            <span>{sub.label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-lg transition-all text-xs font-semibold ${
                    activeSection === item.id
                      ? 'text-[#084C24] bg-[#084C24]/10 font-bold'
                      : 'text-slate-700 hover:text-[#084C24] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs: Portal & Matrícula */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              id="header-teacher-portal-btn"
              onClick={openTeacherPortalModal}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-800 bg-white hover:bg-slate-50 hover:border-[#084C24] hover:text-[#084C24] shadow-2xs transition-all"
              title="Acesso para Professores e Lançamento de Notas"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#084C24]" />
              <span>Área do Professor</span>
            </button>

            <button
              id="header-portal-btn"
              onClick={openPortalModal}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-800 bg-white hover:bg-slate-50 hover:border-[#084C24] hover:text-[#084C24] shadow-2xs transition-all"
            >
              <User className="w-3.5 h-3.5 text-[#084C24]" />
              <span>Portal do Encarregado</span>
            </button>

            <button
              id="header-enroll-btn"
              onClick={openEnrollmentModal}
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white rounded-lg bg-[#084C24] hover:bg-[#06381a] active:bg-[#042611] transition-all border border-[#084C24]"
            >
              <GraduationCap className="w-4 h-4 text-white" />
              <span>Matrícula 2026</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              id="mobile-enroll-quick"
              onClick={openEnrollmentModal}
              className="sm:hidden px-3 py-1.5 text-xs font-bold text-white rounded-md bg-[#084C24]"
            >
              Matrícula
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-3 pb-6 max-h-[85vh] overflow-y-auto animate-in slide-in-from-top-4">
          {/* Mobile campus selector */}
          <div className="mb-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-xs font-bold text-slate-600 mb-2">Filtrar por Campus:</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setSelectedCampus('matola')}
                className={`py-1.5 px-2 rounded text-xs font-semibold ${
                  selectedCampus === 'matola' ? 'bg-[#084C24] text-white' : 'bg-white border text-slate-700'
                }`}
              >
                Matola (Sede)
              </button>
              <button
                onClick={() => setSelectedCampus('maputo')}
                className={`py-1.5 px-2 rounded text-xs font-semibold ${
                  selectedCampus === 'maputo' ? 'bg-[#084C24] text-white' : 'bg-white border text-slate-700'
                }`}
              >
                Maputo (Centro Inf.)
              </button>
            </div>
          </div>

          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <div key={item.id} className="border-b border-slate-100 py-1">
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left py-2 px-3 rounded-lg text-sm font-medium ${
                    activeSection === item.id
                      ? 'bg-[#084C24]/10 text-[#084C24] font-bold'
                      : 'text-slate-700'
                  }`}
                >
                  {item.label}
                </button>
                {item.dropdown && (
                  <div className="pl-4 py-1 space-y-1 bg-slate-50/50 rounded-lg mt-1">
                    {item.dropdown.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => handleNavClick(sub.id)}
                        className="w-full text-left py-1.5 px-3 text-xs text-slate-600 hover:text-[#084C24]"
                      >
                        &bull; {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Buttons */}
          <div className="mt-5 pt-4 border-t border-slate-200 grid grid-cols-1 gap-2.5">
            {openSiteEditorModal && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openSiteEditorModal();
                }}
                className="w-full py-2.5 px-4 rounded-lg border border-emerald-500/40 font-bold text-emerald-950 bg-emerald-50 text-xs flex items-center justify-center gap-2"
              >
                <Sliders className="w-4 h-4 text-emerald-700" />
                Editar Fotos da Galeria & Informações (CMS)
              </button>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openAdminPortalModal();
              }}
              className="w-full py-2.5 px-4 rounded-lg border border-[#084C24]/30 font-bold text-[#084C24] bg-[#084C24]/10 text-xs flex items-center justify-center gap-2"
            >
              <Building2 className="w-4 h-4 text-[#084C24]" />
              Área da Direção (Gestão de Docentes & Alunos)
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openTeacherPortalModal();
              }}
              className="w-full py-2.5 px-4 rounded-lg border border-slate-200 font-semibold text-slate-800 bg-white text-xs flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-[#084C24]" />
              Área do Professor (Lançamento de Notas)
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openPortalModal();
              }}
              className="w-full py-2.5 px-4 rounded-lg border border-slate-200 font-semibold text-slate-800 bg-white text-xs flex items-center justify-center gap-2"
            >
              <User className="w-4 h-4 text-[#084C24]" />
              Portal do Encarregado & Aluno
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openEnrollmentModal();
              }}
              className="w-full py-2.5 px-4 rounded-lg bg-[#084C24] hover:bg-[#06381a] font-bold text-white text-xs flex items-center justify-center gap-2 shadow-xs"
            >
              <GraduationCap className="w-4 h-4 text-white" />
              Pré-Inscrição & Matrícula Online
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openVisitModal();
              }}
              className="w-full py-2 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 font-semibold text-xs flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-[#084C24]" />
              Agendar Visita Guiada ao Campus
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
