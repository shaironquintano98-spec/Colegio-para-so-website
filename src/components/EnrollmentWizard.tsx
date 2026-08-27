import React, { useState } from 'react';
import {
  X,
  GraduationCap,
  User,
  MapPin,
  FileText,
  CheckCircle,
  AlertCircle,
  Printer,
  Download,
  Share2,
  Calendar,
  Phone,
  Mail,
  Building2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  QrCode
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TUITION_STRUCTURE, SCHOOL_GENERAL_INFO } from '../data/schoolData';
import { EducationLevel } from '../types';

interface EnrollmentWizardProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedLevel?: EducationLevel;
}

export const EnrollmentWizard: React.FC<EnrollmentWizardProps> = ({
  isOpen,
  onClose,
  preselectedLevel,
}) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [applicationId, setApplicationId] = useState<string>('');

  // Form State
  const [formData, setFormData] = useState({
    // Student
    studentFullName: '',
    birthDate: '',
    gender: 'M',
    nationality: 'Moçambicana',
    idDocumentNumber: '',
    previousSchool: '',
    // Level & Campus
    level: preselectedLevel || 'primario',
    targetGrade: '1ª Classe',
    campusPreference: 'matola',
    shiftPreference: 'Integral',
    // Guardian
    guardianFullName: '',
    guardianRelation: 'Mãe',
    guardianPhone: '+258 ',
    guardianEmail: '',
    guardianProfession: '',
    residentialAddress: 'Matola-D',
    // Services
    needTransport: true,
    transportRoute: 'matola-internal',
    needCanteen: true,
    canteenPlan: 'lunch-only',
    extracurriculars: ['natacao-pro'],
    medicalNotes: 'Nenhuma alergia conhecida.',
    termsAccepted: true,
  });

  if (!isOpen) return null;

  const handleLevelChange = (newLevel: EducationLevel) => {
    let defaultGrade = '1ª Classe';
    if (newLevel === 'creche') defaultGrade = 'Sala 1 Ano';
    if (newLevel === 'jardim') defaultGrade = 'Nível 2 (4 Anos)';
    if (newLevel === 'secundario') defaultGrade = '10ª Classe - Ciências';

    setFormData((prev) => ({
      ...prev,
      level: newLevel,
      targetGrade: defaultGrade,
    }));
  };

  const validateStep = (currentStep: number): boolean => {
    if (currentStep === 1) {
      return formData.studentFullName.trim().length > 3 && formData.birthDate.length > 0;
    }
    if (currentStep === 2) {
      return !!formData.targetGrade && !!formData.campusPreference;
    }
    if (currentStep === 3) {
      return formData.guardianFullName.trim().length > 3 && formData.guardianPhone.trim().length > 8;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(prev + 1, 4));
    } else {
      alert('Por favor preencha os campos obrigatórios assinalados antes de prosseguir.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.termsAccepted) {
      alert('Por favor aceite os termos e regulamento interno para submeter a candidatura.');
      return;
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const code = `CP-2026-MAT-${randomNum}`;
    setApplicationId(code);
    setIsSubmitted(true);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      // safe fallback
    }
  };

  const handlePrintSlip = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        
        {/* Modal Header */}
        <div className="bg-[#084C24] text-white p-4 sm:p-5 flex items-center justify-between shrink-0 border-b border-[#084C24]/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white text-[#084C24] flex items-center justify-center shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">
                {isSubmitted ? 'Comprovativo de Inscrição' : 'Candidatura & Matrícula Online 2026'}
              </h3>
              <p className="text-xs text-emerald-100">Centro Infantil e Colégio O Paraíso</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-black/20 text-white hover:bg-black/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Steps Navigation (if not submitted) */}
        {!isSubmitted && (
          <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 shrink-0">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span className={step >= 1 ? 'text-[#084C24] font-bold' : ''}>1. Educando</span>
              <span>&rarr;</span>
              <span className={step >= 2 ? 'text-[#084C24] font-bold' : ''}>2. Nível & Polo</span>
              <span>&rarr;</span>
              <span className={step >= 3 ? 'text-[#084C24] font-bold' : ''}>3. Encarregado</span>
              <span>&rarr;</span>
              <span className={step >= 4 ? 'text-[#084C24] font-bold' : ''}>4. Confirmação</span>
            </div>
            {/* Progress line */}
            <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-[#084C24] h-full transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          
          {isSubmitted ? (
            /* SUBMISSION SUCCESS CONFIRMATION SLIP */
            <div className="space-y-6">
              <div className="text-center p-6 bg-[#084C24]/10 border border-[#084C24]/30 rounded-xl space-y-2">
                <div className="w-12 h-12 bg-[#084C24] text-white rounded-full flex items-center justify-center mx-auto shadow-xs">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">Pré-Inscrição Submetida com Sucesso!</h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  A candidatura foi registada na nossa base de dados oficial. Guarde ou imprima o comprovativo abaixo com o seu número de processo.
                </p>
                <div className="inline-block bg-white px-4 py-2 rounded-lg border border-[#084C24]/30 shadow-2xs mt-2">
                  <span className="text-xs text-slate-500">Nº de Processo / Candidatura:</span>
                  <p className="text-lg font-extrabold text-[#084C24] font-mono tracking-wider">{applicationId}</p>
                </div>
              </div>

              {/* Printable Official Slip Card */}
              <div className="p-6 bg-white border border-dashed border-slate-300 rounded-xl space-y-4 text-xs">
                <div className="flex justify-between items-start border-b border-slate-200 pb-3">
                  <div>
                    <h5 className="font-bold text-sm text-slate-900">COLÉGIO O PARAÍSO &bull; SECRETARIA GERAL</h5>
                    <p className="text-[11px] text-slate-500">Comprovativo Oficial de Pré-Inscrição para o Ano Letivo 2026</p>
                  </div>
                  <span className="bg-[#084C24]/10 text-[#084C24] font-semibold px-2.5 py-1 rounded text-[10px] border border-[#084C24]/20">
                    ESTADO: PRÉ-APROVADO
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-slate-700">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Nome do Aluno:</span>
                    <span className="font-bold text-slate-900 text-sm">{formData.studentFullName || 'Nome do Estudante'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Data de Nascimento:</span>
                    <span>{formData.birthDate || '2015-05-12'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Classe / Nível Pretendido:</span>
                    <span className="font-semibold text-[#084C24]">{formData.targetGrade} ({formData.shiftPreference})</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Polo / Campus:</span>
                    <span className="font-semibold">{formData.campusPreference === 'matola' ? 'Campus Matola-D (Sede)' : 'Campus Maputo Central'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Encarregado de Educação:</span>
                    <span className="font-semibold text-slate-900">{formData.guardianFullName} ({formData.guardianRelation})</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Telefone de Contacto:</span>
                    <span className="font-semibold">{formData.guardianPhone}</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-[11px] text-slate-600 space-y-1">
                  <p className="font-semibold text-slate-800">Próximos Passos para Validação Definitiva:</p>
                  <p>1. Dirija-se à secretaria do campus escolhido no prazo de <strong>5 dias úteis</strong> com cópia do BI/Cédula, 2 fotografias tipo passe e caderneta de vacinas.</p>
                  <p>2. Efetue o pagamento da taxa de inscrição via M-Pesa, E-Mola ou TPA na secretaria.</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  onClick={handlePrintSlip}
                  className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  Imprimir Comprovativo (A4)
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-lg bg-[#084C24] hover:bg-[#06381a] text-white font-medium text-xs"
                >
                  Concluir e Fechar
                </button>
              </div>
            </div>
          ) : (
            /* STEP 1 TO 4 WIZARD FORM */
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* STEP 1: DADOS DO EDUCANDO */}
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-2">
                    <User className="w-4 h-4 text-[#084C24]" />
                    Identificação do Aluno / Educando
                  </h4>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nome Completo do Aluno *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Mauro António Macamo"
                      value={formData.studentFullName}
                      onChange={(e) => setFormData({ ...formData, studentFullName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Data de Nascimento *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.birthDate}
                        onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Género
                      </label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value as 'M' | 'F' })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none bg-white"
                      >
                        <option value="M">Masculino</option>
                        <option value="F">Feminino</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Nº de BI ou Cédula
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: 110293847582B"
                        value={formData.idDocumentNumber}
                        onChange={(e) => setFormData({ ...formData, idDocumentNumber: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Escola de Proveniência / Anterior (se aplicável)
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Escola Primária Completa da Matola"
                      value={formData.previousSchool}
                      onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: NÍVEL, POLO & TURNO */}
              {step === 2 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-2">
                    <GraduationCap className="w-4 h-4 text-[#084C24]" />
                    Opção de Ensino & Localização
                  </h4>

                  {/* Level Picker */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Ciclo de Ensino:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'creche', label: 'Berçário & Creche' },
                        { id: 'jardim', label: 'Jardim Infantil' },
                        { id: 'primario', label: 'Ensino Primário' },
                        { id: 'secundario', label: 'Ensino Secundário' },
                      ].map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => handleLevelChange(lvl.id as EducationLevel)}
                          className={`p-2.5 rounded-lg text-xs font-medium border transition-all ${
                            formData.level === lvl.id
                              ? 'bg-[#084C24] text-white border-[#084C24] font-semibold shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {lvl.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Classe / Sala Pretendida *
                      </label>
                      <select
                        value={formData.targetGrade}
                        onChange={(e) => setFormData({ ...formData, targetGrade: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none bg-white"
                      >
                        {formData.level === 'creche' && (
                          <>
                            <option value="Berçário (3 a 11 meses)">Berçário (3 a 11 meses)</option>
                            <option value="Sala 1 Ano">Sala 1 Ano</option>
                            <option value="Sala 2 Anos">Sala 2 Anos</option>
                          </>
                        )}
                        {formData.level === 'jardim' && (
                          <>
                            <option value="Nível 1 (3 Anos)">Nível 1 (3 Anos)</option>
                            <option value="Nível 2 (4 Anos)">Nível 2 (4 Anos)</option>
                            <option value="Nível 3 (5 Anos - Pré-Alfabetização)">Nível 3 (5 Anos - Pré-Alfabetização)</option>
                          </>
                        )}
                        {formData.level === 'primario' && (
                          <>
                            <option value="1ª Classe">1ª Classe</option>
                            <option value="2ª Classe">2ª Classe</option>
                            <option value="3ª Classe">3ª Classe</option>
                            <option value="4ª Classe">4ª Classe</option>
                            <option value="5ª Classe">5ª Classe</option>
                            <option value="6ª Classe">6ª Classe</option>
                          </>
                        )}
                        {formData.level === 'secundario' && (
                          <>
                            <option value="7ª Classe">7ª Classe</option>
                            <option value="8ª Classe">8ª Classe</option>
                            <option value="9ª Classe">9ª Classe</option>
                            <option value="10ª Classe - Secção de Ciências">10ª Classe - Secção de Ciências</option>
                            <option value="10ª Classe - Secção de Letras">10ª Classe - Secção de Letras</option>
                            <option value="11ª Classe - Secção de Ciências">11ª Classe - Secção de Ciências</option>
                            <option value="11ª Classe - Secção de Letras">11ª Classe - Secção de Letras</option>
                            <option value="12ª Classe - Secção de Ciências">12ª Classe - Secção de Ciências</option>
                            <option value="12ª Classe - Secção de Letras">12ª Classe - Secção de Letras</option>
                          </>
                        )}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Campus Pretendido *
                      </label>
                      <select
                        value={formData.campusPreference}
                        onChange={(e) => setFormData({ ...formData, campusPreference: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none bg-white"
                      >
                        <option value="matola">Campus Matola-D (Sede Completa)</option>
                        <option value="maputo">Campus Maputo (Centro Infantil / Jardim)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Turno / Regime de Frequência:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Manhã (07h00 - 12h30)', 'Tarde (12h45 - 17h30)', 'Integral (07h00 - 17h30)'].map((shift) => (
                        <button
                          key={shift}
                          type="button"
                          onClick={() => setFormData({ ...formData, shiftPreference: shift.split(' ')[0] as any })}
                          className={`p-2 rounded-lg text-xs text-center border transition-all ${
                            formData.shiftPreference === shift.split(' ')[0]
                              ? 'bg-[#084C24] text-white font-semibold border-[#084C24]'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {shift}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: ENCARREGADO DE EDUCAÇÃO */}
              {step === 3 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-2">
                    <User className="w-4 h-4 text-[#084C24]" />
                    Dados do Encarregado de Educação
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Nome Completo do Pai / Mãe / Tutor *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Alberto João Santos"
                        value={formData.guardianFullName}
                        onChange={(e) => setFormData({ ...formData, guardianFullName: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Grau de Parentesco
                      </label>
                      <select
                        value={formData.guardianRelation}
                        onChange={(e) => setFormData({ ...formData, guardianRelation: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none bg-white"
                      >
                        <option value="Mãe">Mãe</option>
                        <option value="Pai">Pai</option>
                        <option value="Tutor Legal">Tutor Legal</option>
                        <option value="Tio/Tia">Tio / Tia</option>
                        <option value="Avô/Avó">Avô / Avó</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Contacto Telefónico / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+258 84 312 4590"
                        value={formData.guardianPhone}
                        onChange={(e) => setFormData({ ...formData, guardianPhone: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email Principal
                      </label>
                      <input
                        type="email"
                        placeholder="alberto.santos@gmail.com"
                        value={formData.guardianEmail}
                        onChange={(e) => setFormData({ ...formData, guardianEmail: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Bairro / Zona de Residência
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Matola-D, Malhangalene, Machava..."
                        value={formData.residentialAddress}
                        onChange={(e) => setFormData({ ...formData, residentialAddress: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Profissão / Local de Trabalho
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Engenheiro / Matola Gas Company"
                        value={formData.guardianProfession}
                        onChange={(e) => setFormData({ ...formData, guardianProfession: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: SERVIÇOS & REVISÃO */}
              {step === 4 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-2">
                    <CheckCircle className="w-4 h-4 text-[#084C24]" />
                    Serviços Opcionais & Confirmação
                  </h4>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      <label className="font-semibold text-slate-800 flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={formData.needTransport}
                          onChange={(e) => setFormData({ ...formData, needTransport: e.target.checked })}
                          className="w-4 h-4 text-[#084C24] focus:ring-[#084C24] rounded"
                        />
                        Necessita de Transporte Escolar (Rotas Matola/Maputo)
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <label className="font-semibold text-slate-800 flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={formData.needCanteen}
                          onChange={(e) => setFormData({ ...formData, needCanteen: e.target.checked })}
                          className="w-4 h-4 text-[#084C24] focus:ring-[#084C24] rounded"
                        />
                        Plano de Refeição no Refeitório (Almoço Quente)
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Observações de Saúde ou Alergias (Opcional):
                    </label>
                    <textarea
                      rows={2}
                      value={formData.medicalNotes}
                      onChange={(e) => setFormData({ ...formData, medicalNotes: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-[#084C24] focus:border-[#084C24] focus:outline-none"
                      placeholder="Indique se tem restrições alimentares, asma ou cuidados especiais."
                    />
                  </div>

                  <div className="p-3 bg-[#084C24]/10 border border-[#084C24]/20 rounded-lg">
                    <label className="flex items-start gap-2 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.termsAccepted}
                        onChange={(e) => setFormData({ ...formData, termsAccepted: e.target.checked })}
                        className="w-4 h-4 text-[#084C24] focus:ring-[#084C24] rounded mt-0.5"
                      />
                      <span>
                        Declaro que as informações prestadas são verdadeiras e aceito o Regulamento Interno e as condições de admissão do <strong>Colégio O Paraíso</strong>.
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* Wizard Nav Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 font-medium text-xs flex items-center gap-1.5 hover:bg-slate-50"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Anterior
                  </button>
                ) : (
                  <div></div>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-5 py-2 rounded-lg bg-[#084C24] hover:bg-[#06381a] text-white font-medium text-xs flex items-center gap-2 shadow-xs"
                  >
                    Próximo Passo
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#084C24] hover:bg-[#06381a] text-white font-bold text-xs flex items-center gap-2 shadow-xs"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Submeter Pré-Inscrição Oficial
                  </button>
                )}
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
