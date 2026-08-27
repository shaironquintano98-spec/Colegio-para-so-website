import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Building2,
  MessageSquare
} from 'lucide-react';
import { CAMPUSES, SCHOOL_GENERAL_INFO } from '../data/schoolData';

export const ContactSection: React.FC = () => {
  const [selectedMapCampus, setSelectedMapCampus] = useState<'matola' | 'maputo'>('matola');
  const [messageSent, setMessageSent] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Informações de Matrícula',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessageSent(true);
    setTimeout(() => {
      setMessageSent(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Informações de Matrícula',
        message: '',
      });
    }, 4000);
  };

  const currentCampus = CAMPUSES.find((c) => c.id === selectedMapCampus) || CAMPUSES[0];

  return (
    <section id="contactos" className="py-16 sm:py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#084C24]/10 text-[#084C24] text-xs font-semibold uppercase tracking-wider border border-[#084C24]/20">
            <Mail className="w-3.5 h-3.5 text-[#084C24]" />
            Atendimento & Localizações
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Fale Connosco & <span className="text-[#084C24] font-serif-display italic">Visite os Nossos Campus</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            A nossa equipa da Secretaria Geral está sempre disponível para esclarecer dúvidas e apresentar o nosso projeto educativo.
          </p>
        </div>

        {/* Campuses Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {CAMPUSES.map((campus) => (
            <div
              key={campus.id}
              className="bg-white p-5 sm:p-6 rounded-xl border border-slate-200 shadow-2xs space-y-3.5 hover:border-[#084C24] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold text-[#084C24] bg-[#084C24]/10 px-2 py-0.5 rounded border border-[#084C24]/20 uppercase">
                  {campus.neighborhood}
                </span>
                <span className="text-xs text-slate-500 font-medium">{campus.city}</span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900">{campus.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{campus.tagline}</p>
              </div>

              <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#084C24] shrink-0 mt-0.5" />
                  <span className="font-medium text-slate-800">{campus.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#084C24] shrink-0" />
                  <div className="flex flex-wrap gap-2">
                    {campus.phone.map((ph, idx) => (
                      <a key={idx} href={`tel:${ph.replace(/\s+/g, '')}`} className="font-medium text-slate-900 hover:text-[#084C24]">
                        {ph}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#084C24] shrink-0" />
                  <a href={`mailto:${campus.email}`} className="text-[#084C24] hover:underline font-medium">
                    {campus.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#084C24] shrink-0" />
                  <span>{campus.hours}</span>
                </div>
              </div>

              <div className="pt-1">
                <button
                  onClick={() => setSelectedMapCampus(campus.id)}
                  className={`w-full py-2 rounded-lg text-xs font-medium transition-all border ${
                    selectedMapCampus === campus.id
                      ? 'bg-[#084C24] text-white border-[#084C24] shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {selectedMapCampus === campus.id ? '✓ Mapa Selecionado Abaixo' : 'Ver no Mapa'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Map & Inquiry Form Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Map Preview (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs flex flex-col min-h-[380px]">
            <div className="p-3.5 bg-[#084C24] text-white flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium">
                <MapPin className="w-4 h-4 text-white" />
                <span>Localização: {currentCampus.name}</span>
              </div>
              <span className="text-[11px] text-emerald-100">{currentCampus.address}</span>
            </div>
            <div className="flex-1 w-full h-full relative min-h-[340px]">
              <iframe
                title="Mapa de Localização do Colégio"
                src={currentCampus.googleMapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '340px' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Quick Inquiry Form (5 Cols) */}
          <div className="lg:col-span-5 bg-white p-5 sm:p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#084C24]" />
                Envie uma Mensagem Direta
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Respondemos no próprio dia útil através de chamada ou WhatsApp.
              </p>
            </div>

            {messageSent ? (
              <div className="p-5 bg-[#084C24]/10 rounded-xl border border-[#084C24]/20 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-[#084C24] mx-auto" />
                <h4 className="font-bold text-sm text-slate-900">Mensagem Enviada com Sucesso!</h4>
                <p className="text-xs text-slate-600">Agradecemos o seu contacto. A nossa equipa entrará em contacto muito em breve.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Seu Nome Completo *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Carlos Sitoe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Telefone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+258 84..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Email</label>
                    <input
                      type="email"
                      placeholder="exemplo@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">Assunto</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none bg-white"
                  >
                    <option value="Informações de Matrícula">Informações de Matrícula</option>
                    <option value="Valores de Propinas & Bolsas">Valores de Propinas & Bolsas</option>
                    <option value="Transporte & Rotas">Transporte & Rotas</option>
                    <option value="Outro Assunto">Outro Assunto</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">Sua Mensagem *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Como podemos ajudar?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#084C24] hover:bg-[#06381a] active:bg-[#042813] text-white font-medium text-xs shadow-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                  Enviar Mensagem à Secretaria
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
