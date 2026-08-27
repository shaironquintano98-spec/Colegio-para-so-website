import React, { useState } from 'react';
import {
  Newspaper,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  ArrowRight,
  ChevronRight,
  X,
  Share2,
  CheckCircle2
} from 'lucide-react';
import { NEWS_ITEMS, SCHOOL_EVENTS } from '../data/schoolData';
import { NewsItem, SchoolEvent } from '../types';
import { useSiteContent } from '../data/siteContentStore';

export const NewsAndEvents: React.FC = () => {
  const { getPhoto } = useSiteContent();
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [savedEventIds, setSavedEventIds] = useState<string[]>([]);

  const dynamicNewsItems = NEWS_ITEMS.map((n) => ({
    ...n,
    imageUrl: getPhoto(n.id, n.imageUrl),
  }));

  const filteredNews = selectedCategory === 'Todos'
    ? dynamicNewsItems
    : dynamicNewsItems.filter((n) => n.category === selectedCategory);

  const toggleSaveEvent = (evId: string) => {
    setSavedEventIds((prev) =>
      prev.includes(evId) ? prev.filter((id) => id !== evId) : [...prev, evId]
    );
  };

  return (
    <section id="noticias" className="py-16 sm:py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#084C24]/10 text-[#084C24] text-xs font-semibold uppercase tracking-wider border border-[#084C24]/20">
            <Newspaper className="w-3.5 h-3.5 text-[#084C24]" />
            Comunicação & Vida Escolar
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Notícias Recentes & <span className="text-[#084C24] font-serif-display italic">Calendário de Eventos</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Acompanhe as conquistas dos nossos alunos, avisos oficiais do MINEDH e os eventos mais marcantes da nossa comunidade.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: News Feed (7 Cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-slate-900 flex items-center gap-2">
                <Newspaper className="w-4 h-4 text-[#084C24]" />
                Destaques da Semana
              </h3>

              {/* Category Pills */}
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {['Todos', 'Pedagógico', 'Institucional', 'Desporto & Cultura'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded text-xs transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#084C24] text-white font-medium shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* News Cards */}
            <div className="space-y-3">
              {filteredNews.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedNews(item)}
                  className="bg-white hover:bg-slate-50/70 rounded-xl border border-slate-200 p-4 shadow-2xs hover:border-[#084C24] transition-all cursor-pointer flex flex-col sm:flex-row gap-4 group"
                >
                  <div className="w-full sm:w-40 h-32 rounded-lg overflow-hidden shrink-0">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex flex-col justify-between space-y-1.5 flex-1">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-[#084C24] bg-[#084C24]/10 px-2 py-0.5 rounded text-[10px]">
                          {item.category}
                        </span>
                        <span className="text-slate-400 text-[11px]">{item.date}</span>
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 group-hover:text-[#084C24] transition-colors leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <span className="text-xs text-[#084C24] font-medium flex items-center gap-1">
                      Ler notícia completa
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Upcoming Events Timeline (5 Cols) */}
          <div className="lg:col-span-5 bg-white text-slate-900 rounded-2xl p-5 sm:p-6 space-y-5 border border-slate-200">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#084C24] bg-[#084C24]/10 px-2 py-0.5 rounded border border-[#084C24]/20">
                  Agenda Oficial
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1.5 flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-[#084C24]" />
                  Próximos Eventos
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              {SCHOOL_EVENTS.map((ev) => {
                const isSaved = savedEventIds.includes(ev.id);
                return (
                  <div
                    key={ev.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 hover:border-[#084C24] transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-[#084C24]/10 text-[#084C24] border border-[#084C24]/20">
                        {ev.category}
                      </span>
                      <button
                        onClick={() => toggleSaveEvent(ev.id)}
                        className={`text-xs font-medium flex items-center gap-1 transition-colors ${
                          isSaved ? 'text-[#084C24] font-semibold' : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#084C24]" />
                            <span>Lembrete Ativo</span>
                          </>
                        ) : (
                          <span>+ Guardar na Agenda</span>
                        )}
                      </button>
                    </div>

                    <h4 className="font-bold text-xs sm:text-sm text-slate-900">{ev.title}</h4>

                    <div className="text-xs text-slate-600 space-y-1 pt-0.5">
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="w-3.5 h-3.5 text-[#084C24] shrink-0" />
                        <span>{ev.date} &bull; {ev.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#084C24] shrink-0" />
                        <span className="truncate">{ev.location}</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 leading-normal pt-1 border-t border-slate-200">
                      {ev.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-1 text-center">
              <a
                href="#contactos"
                className="text-xs text-slate-600 hover:text-[#084C24] underline underline-offset-4 transition-colors font-medium"
              >
                Dúvidas sobre o calendário? Contacte a Secretaria Geral
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* Full News Reader Modal */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-2xl w-full overflow-hidden text-slate-900">
            <div className="relative h-60">
              <img
                src={selectedNews.imageUrl}
                alt={selectedNews.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#084C24] bg-[#084C24]/10 px-2.5 py-0.5 rounded">
                  {selectedNews.category}
                </span>
                <span className="text-slate-400">{selectedNews.date}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{selectedNews.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{selectedNews.content}</p>
              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setSelectedNews(null)}
                  className="px-4 py-2 rounded-lg bg-slate-900 text-white font-medium text-xs"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
