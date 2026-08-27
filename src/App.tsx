import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { CambridgeSection } from './components/CambridgeSection';
import { EducationalPrograms } from './components/EducationalPrograms';
import { VisualArchiveCarousel } from './components/VisualArchiveCarousel';
import { CampusShowcase } from './components/CampusShowcase';
import { TuitionCalculator } from './components/TuitionCalculator';
import { Extracurriculars } from './components/Extracurriculars';
import { DigitalLibrary } from './components/DigitalLibrary';
import { NewsAndEvents } from './components/NewsAndEvents';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

// Interactive Modals
import { EnrollmentWizard } from './components/EnrollmentWizard';
import { ParentStudentPortal } from './components/ParentStudentPortal';
import { TeacherPortalModal } from './components/TeacherPortalModal';
import { AdminPortalModal } from './components/AdminPortalModal';
import { ScheduleVisitModal } from './components/ScheduleVisitModal';
import { VirtualTourModal } from './components/VirtualTourModal';
import { InteractiveVirtualAdvisor } from './components/InteractiveVirtualAdvisor';
import { SiteEditorModal } from './components/SiteEditorModal';

import { EducationLevel } from './types';

export default function App() {
  const [selectedCampus, setSelectedCampus] = useState<'all' | 'matola' | 'maputo'>('matola');
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState<boolean>(false);
  const [enrollmentInitialLevel, setEnrollmentInitialLevel] = useState<EducationLevel | undefined>(undefined);
  const [isPortalOpen, setIsPortalOpen] = useState<boolean>(false);
  const [isTeacherPortalOpen, setIsTeacherPortalOpen] = useState<boolean>(false);
  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState<boolean>(false);
  const [isSiteEditorOpen, setIsSiteEditorOpen] = useState<boolean>(false);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState<boolean>(false);
  const [isTourModalOpen, setIsTourModalOpen] = useState<boolean>(false);
  const [tourInitialCampus, setTourInitialCampus] = useState<'matola' | 'maputo'>('matola');
  const [portalInitialStudent, setPortalInitialStudent] = useState<string>('CP-2026-001');

  const handleOpenEnrollment = (level?: EducationLevel) => {
    setEnrollmentInitialLevel(level);
    setIsEnrollmentOpen(true);
  };

  const handleOpenTeacherPortal = () => {
    setIsTeacherPortalOpen(true);
  };

  const handleOpenAdminPortal = () => {
    setIsAdminPortalOpen(true);
  };

  const handleOpenSiteEditor = () => {
    setIsSiteEditorOpen(true);
  };

  const handleOpenParentPortalForStudent = (studentCode: string) => {
    setPortalInitialStudent(studentCode);
    setIsPortalOpen(true);
  };

  const handleOpenTour = (campusId?: 'matola' | 'maputo') => {
    if (campusId) {
      setTourInitialCampus(campusId);
    } else if (selectedCampus === 'maputo') {
      setTourInitialCampus('maputo');
    } else {
      setTourInitialCampus('matola');
    }
    setIsTourModalOpen(true);
  };

  const handleOpenTuitionCalculator = () => {
    const el = document.getElementById('calculadora');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col selection:bg-[#084C24] selection:text-white">
      
      {/* Top Main Navigation */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        selectedCampus={selectedCampus}
        setSelectedCampus={setSelectedCampus}
        openEnrollmentModal={() => handleOpenEnrollment()}
        openPortalModal={() => setIsPortalOpen(true)}
        openTeacherPortalModal={handleOpenTeacherPortal}
        openAdminPortalModal={handleOpenAdminPortal}
        openSiteEditorModal={handleOpenSiteEditor}
        openVisitModal={() => setIsVisitModalOpen(true)}
      />

      {/* Main Content View */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          selectedCampus={selectedCampus}
          setSelectedCampus={setSelectedCampus}
          openEnrollmentModal={() => handleOpenEnrollment()}
          openTuitionCalculator={handleOpenTuitionCalculator}
          openVisitModal={() => setIsVisitModalOpen(true)}
          openVirtualTour={() => handleOpenTour()}
        />

        {/* About, Mission, Values & Pedagogy */}
        <AboutSection />

        {/* Cambridge & International Certifications */}
        <CambridgeSection
          openEnrollmentModal={() => handleOpenEnrollment()}
          openVisitModal={() => setIsVisitModalOpen(true)}
        />

        {/* Curricular Programs (Berçário to 12ª Classe) */}
        <EducationalPrograms
          openEnrollmentModal={(level) => handleOpenEnrollment(level)}
          openVisitModal={() => setIsVisitModalOpen(true)}
        />

        {/* Visual Archive & School Life Carousel */}
        <VisualArchiveCarousel />

        {/* Campus Facilities & Infrastructure Showcase */}
        <CampusShowcase
          selectedCampus={selectedCampus}
          setSelectedCampus={setSelectedCampus}
          openVirtualTour={(campusId) => handleOpenTour(campusId)}
          openVisitModal={() => setIsVisitModalOpen(true)}
        />

        {/* Interactive Tuition & Services Fee Calculator */}
        <TuitionCalculator
          openEnrollmentModal={(lvl) => handleOpenEnrollment(lvl)}
        />

        {/* Extracurriculars, Sports & Arts */}
        <Extracurriculars
          openEnrollmentModal={() => handleOpenEnrollment()}
        />

        {/* Digital Library & Exam Preparation */}
        <DigitalLibrary />

        {/* News, Announcements & Official Calendar */}
        <NewsAndEvents />

        {/* Contact Information & Maps */}
        <ContactSection />
      </main>

      {/* Master Institutional Footer */}
      <Footer
        openEnrollmentModal={() => handleOpenEnrollment()}
        openPortalModal={() => setIsPortalOpen(true)}
        openTeacherPortalModal={handleOpenTeacherPortal}
        openAdminPortalModal={handleOpenAdminPortal}
        openSiteEditorModal={handleOpenSiteEditor}
        openVisitModal={() => setIsVisitModalOpen(true)}
      />

      {/* Floating Interactive Virtual Advisor */}
      <InteractiveVirtualAdvisor
        openEnrollmentModal={() => handleOpenEnrollment()}
        openVisitModal={() => setIsVisitModalOpen(true)}
      />

      {/* MODALS */}
      {/* 1. Online Enrollment Wizard & Slip Generator */}
      <EnrollmentWizard
        isOpen={isEnrollmentOpen}
        onClose={() => setIsEnrollmentOpen(false)}
        preselectedLevel={enrollmentInitialLevel}
      />

      {/* 2. Parent & Student Academic Portal (Boletim, Horários, Propinas M-Pesa) */}
      <ParentStudentPortal
        isOpen={isPortalOpen}
        onClose={() => setIsPortalOpen(false)}
        initialStudentCode={portalInitialStudent}
        onOpenTeacherPortal={handleOpenTeacherPortal}
      />

      {/* 3. Teacher Management Portal (Lançamento de Notas por Disciplina & Horários) */}
      <TeacherPortalModal
        isOpen={isTeacherPortalOpen}
        onClose={() => setIsTeacherPortalOpen(false)}
        onOpenParentPortalWithStudent={handleOpenParentPortalForStudent}
        onOpenAdminPortal={handleOpenAdminPortal}
      />

      {/* 4. Administration & Direction Portal (Gestão de Docentes, Alunos e Senhas) */}
      <AdminPortalModal
        isOpen={isAdminPortalOpen}
        onClose={() => setIsAdminPortalOpen(false)}
        onOpenTeacherPortal={handleOpenTeacherPortal}
        onOpenParentPortalWithStudent={handleOpenParentPortalForStudent}
      />

      {/* 5. Schedule Visit Modal */}
      <ScheduleVisitModal
        isOpen={isVisitModalOpen}
        onClose={() => setIsVisitModalOpen(false)}
      />

      {/* 6. 360 Virtual Tour Modal */}
      <VirtualTourModal
        isOpen={isTourModalOpen}
        onClose={() => setIsTourModalOpen(false)}
        initialCampus={tourInitialCampus}
      />

      {/* 7. Website Content & Photo Editor (CMS) Modal */}
      <SiteEditorModal
        isOpen={isSiteEditorOpen}
        onClose={() => setIsSiteEditorOpen(false)}
      />

    </div>
  );
}

