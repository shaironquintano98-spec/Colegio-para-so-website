import React, { useState } from 'react';
import {
  BookOpen,
  Download,
  FileText,
  Search,
  CheckCircle2,
  Filter,
  ExternalLink,
  GraduationCap
} from 'lucide-react';
import { STUDY_RESOURCES } from '../data/schoolData';
import { StudyResource } from '../types';

export const DigitalLibrary: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [resources, setResources] = useState<StudyResource[]>(STUDY_RESOURCES);
  const [downloadSuccessId, setDownloadSuccessId] = useState<string | null>(null);

  const filteredResources = resources.filter((res) => {
    const matchesSearch =
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = selectedGrade === 'all' || res.grade.includes(selectedGrade);
    return matchesSearch && matchesGrade;
  });

  const handleDownload = (resId: string, title: string) => {
    setResources((prev) =>
      prev.map((r) => (r.id === resId ? { ...r, downloadsCount: r.downloadsCount + 1 } : r))
    );
    setDownloadSuccessId(resId);
    setTimeout(() => {
      setDownloadSuccessId(null);
    }, 3000);
  };

  return (
    <section id="biblioteca" className="py-16 sm:py-20 bg-slate-50/50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#084C24]/10 text-[#084C24] text-xs font-semibold uppercase tracking-wider border border-[#084C24]/20">
            <BookOpen className="w-3.5 h-3.5 text-[#084C24]" />
            Apoio Pedagógico Digital
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Biblioteca Digital & <span className="text-[#084C24] font-serif-display italic">Preparação para Exames</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Aceda a compêndios de exercícios, matrizes curriculares do MINEDH e provas de exames nacionais com resoluções guiadas.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Pesquisar por disciplina, matéria ou exame..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
            />
          </div>

          {/* Grade Quick Filter */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-xs text-slate-500 font-medium shrink-0">Filtrar:</span>
            {['all', '12ª', '10ª', '9ª', '6ª', 'Jardim'].map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGrade(g)}
                className={`px-3 py-1.5 rounded-lg text-xs transition-all shrink-0 ${
                  selectedGrade === g
                    ? 'bg-[#084C24] text-white font-medium shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {g === 'all' ? 'Todas as Classes' : `${g} Classe`}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs hover:border-[#084C24] transition-all flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#084C24] bg-[#084C24]/10 border border-[#084C24]/20 px-2 py-0.5 rounded">
                    {res.type}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {res.fileSize}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-slate-900 leading-snug">
                  {res.title}
                </h3>

                <div className="flex items-center gap-3 text-xs text-slate-500 pt-0.5">
                  <span className="flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                    {res.grade}
                  </span>
                  <span>&bull;</span>
                  <span className="font-medium text-[#084C24]">{res.subject}</span>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  {res.downloadsCount.toLocaleString()} descarregamentos
                </span>

                <button
                  onClick={() => handleDownload(res.id, res.title)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                    downloadSuccessId === res.id
                      ? 'bg-[#084C24]/10 text-[#084C24] border border-[#084C24]/20'
                      : 'bg-[#084C24] hover:bg-[#06381a] text-white shadow-xs'
                  }`}
                >
                  {downloadSuccessId === res.id ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#084C24]" />
                      <span>Descarregado!</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Baixar PDF</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Callout Notice */}
        <div className="mt-10 p-5 sm:p-6 rounded-xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-5 border border-slate-800">
          <div className="space-y-1 max-w-2xl">
            <h4 className="font-bold text-sm sm:text-base text-white">Necessita de apoio específico para Exames de Admissão Universitária?</h4>
            <p className="text-xs text-slate-300">
              O Colégio Paraíso disponibiliza cursos intensivos de preparação para UEM, UP, ISCTEM e bolsas internacionais aos sábados.
            </p>
          </div>
          <a
            href="tel:+258843124590"
            className="px-4 py-2 rounded-lg bg-[#084C24] hover:bg-[#06381a] text-white font-medium text-xs shadow-xs transition-colors shrink-0"
          >
            Contactar Coordenação Pedagógica
          </a>
        </div>

      </div>
    </section>
  );
};
