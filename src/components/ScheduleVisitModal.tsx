import React, { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Building2,
  Phone,
  User,
  Mail
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ScheduleVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScheduleVisitModal: React.FC<ScheduleVisitModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '+258 ',
    email: '',
    campus: 'matola',
    targetLevel: 'Ensino Primário (1ª à 6ª Classe)',
    preferredDate: '',
    preferredTime: '10:00',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } catch (err) {}
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden text-slate-900">
        
        {/* Header */}
        <div className="bg-[#084C24] text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-white text-[#084C24] shadow-xs">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base">Agendar Visita Guiada</h3>
              <p className="text-xs text-emerald-100">Venha conhecer as instalações do Colégio O Paraíso</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-black/20 hover:bg-black/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#084C24]/10 text-[#084C24] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">Visita Agendada com Sucesso!</h4>
              <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                Confirmámos a sua visita para o <strong>{formData.campus === 'matola' ? 'Campus Matola-D' : 'Campus Maputo'}</strong> no dia <strong>{formData.preferredDate}</strong> às <strong>{formData.preferredTime}</strong>.
              </p>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-500">
                A nossa equipa pedagógica entrará em contacto via WhatsApp no número <strong>{formData.phone}</strong> para os detalhes de receção.
              </div>
              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-lg bg-[#084C24] text-white font-medium text-xs hover:bg-[#06381a]"
              >
                Concluir
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Nome do Encarregado de Educação *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Dra. Maria Mondlane"
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Telefone / WhatsApp *
                  </label>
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
                  <label className="block font-medium text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="exemplo@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Polo Pretendido:
                  </label>
                  <select
                    value={formData.campus}
                    onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none bg-white"
                  >
                    <option value="matola">Campus Matola-D (Sede)</option>
                    <option value="maputo">Campus Maputo Central</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Nível de Interesse:
                  </label>
                  <select
                    value={formData.targetLevel}
                    onChange={(e) => setFormData({ ...formData, targetLevel: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none bg-white"
                  >
                    <option value="Berçário & Creche">Berçário & Creche</option>
                    <option value="Jardim Infantil">Jardim Infantil</option>
                    <option value="Ensino Primário">Ensino Primário</option>
                    <option value="Ensino Secundário Geral">Ensino Secundário Geral</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Data Pretendida *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Hora Pretendida *
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none bg-white"
                  >
                    <option value="08:30">08:30</option>
                    <option value="10:00">10:00</option>
                    <option value="11:30">11:30</option>
                    <option value="14:00">14:00</option>
                    <option value="15:30">15:30</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#084C24] hover:bg-[#06381a] text-white font-medium text-xs shadow-xs transition-colors"
                >
                  Confirmar Agendamento de Visita
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
