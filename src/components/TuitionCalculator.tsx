import React, { useState, useMemo } from 'react';
import {
  Calculator,
  Check,
  Printer,
  Info,
  DollarSign,
  Bus,
  Utensils,
  Trophy,
  ArrowRight,
  ShieldAlert,
  Download,
  GraduationCap
} from 'lucide-react';
import { TUITION_STRUCTURE } from '../data/schoolData';

interface TuitionCalculatorProps {
  openEnrollmentModal: (preselectedLevel?: any) => void;
}

export const TuitionCalculator: React.FC<TuitionCalculatorProps> = ({
  openEnrollmentModal,
}) => {
  const [selectedLevelId, setSelectedLevelId] = useState<string>('primario-1-3');
  const [regime, setRegime] = useState<'half' | 'full'>('full');
  const [isReEnrollment, setIsReEnrollment] = useState<boolean>(false);
  const [selectedTransport, setSelectedTransport] = useState<string>('none');
  const [selectedCanteen, setSelectedCanteen] = useState<string>('lunch-only');
  const [selectedClubs, setSelectedClubs] = useState<string[]>(['natacao-pro']);
  const [siblingCount, setSiblingCount] = useState<number>(0);
  const [hasCopiedQuote, setHasCopiedQuote] = useState<boolean>(false);

  const selectedLevel = useMemo(() => {
    return TUITION_STRUCTURE.levels.find((l) => l.id === selectedLevelId) || TUITION_STRUCTURE.levels[2];
  }, [selectedLevelId]);

  const transportCost = useMemo(() => {
    if (selectedTransport === 'none') return 0;
    const route = TUITION_STRUCTURE.transportRoutes.find((r) => r.id === selectedTransport);
    return route ? route.monthlyFee : 0;
  }, [selectedTransport]);

  const canteenCost = useMemo(() => {
    const plan = TUITION_STRUCTURE.canteenMealPlans.find((p) => p.id === selectedCanteen);
    return plan ? plan.monthlyFee : 0;
  }, [selectedCanteen]);

  const clubsCost = useMemo(() => {
    return selectedClubs.reduce((acc, clubId) => {
      const club = TUITION_STRUCTURE.extracurricularClubs.find((c) => c.id === clubId);
      return acc + (club ? club.monthlyFee : 0);
    }, 0);
  }, [selectedClubs]);

  const baseMonthlyTuition = regime === 'full' 
    ? selectedLevel.monthlyTuitionFullDay 
    : selectedLevel.monthlyTuitionHalfDay;

  // Sibling discount: 10% on 2nd, 15% on 3rd+
  const discountRate = siblingCount === 1 ? 0.10 : siblingCount >= 2 ? 0.15 : 0;
  const tuitionDiscountAmount = Math.round(baseMonthlyTuition * discountRate);
  const finalMonthlyTuition = baseMonthlyTuition - tuitionDiscountAmount;

  const totalMonthlyFee = finalMonthlyTuition + transportCost + canteenCost + clubsCost;
  
  const initialEnrollmentFee = isReEnrollment ? selectedLevel.reRegistrationFee : selectedLevel.enrollmentFee;
  const annualMaterialsFee = selectedLevel.materialsAnnualFee;

  // Annual calculation (10 monthly payments for academic year)
  const annualTotalEstimate = (totalMonthlyFee * 10) + initialEnrollmentFee + annualMaterialsFee;

  const toggleClub = (clubId: string) => {
    setSelectedClubs((prev) =>
      prev.includes(clubId) ? prev.filter((id) => id !== clubId) : [...prev, clubId]
    );
  };

  const handlePrintQuote = () => {
    window.print();
  };

  const formatMZN = (val: number) => {
    return new Intl.NumberFormat('pt-MZ', { style: 'currency', currency: 'MZN', maximumFractionDigits: 0 })
      .format(val)
      .replace('MZN', '')
      .trim() + ' MT';
  };

  return (
    <section id="calculadora" className="py-16 sm:py-20 bg-slate-50/50 text-slate-900 relative overflow-hidden border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#084C24]/10 border border-[#084C24]/20 text-[#084C24] text-xs font-semibold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5 text-[#084C24]" />
            Transparência Financeira
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Simulador de <span className="text-[#084C24] font-serif-display italic">Propinas & Serviços</span> 2026
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Calcule com precisão a mensalidade escolar, transporte, alimentação e atividades extracurriculares em Meticais (MZN).
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Controls Panel (Left 7 Cols) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5 shadow-xs">
            
            {/* 1. Cycle & Grade Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#084C24] mb-2">
                1. Selecione a Classe / Nível de Ensino:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {TUITION_STRUCTURE.levels.map((lvl) => (
                  <button
                    key={lvl.id}
                    id={`calc-lvl-${lvl.id}`}
                    onClick={() => setSelectedLevelId(lvl.id)}
                    className={`p-2.5 rounded-lg text-left text-xs transition-all border ${
                      selectedLevelId === lvl.id
                        ? 'bg-[#084C24] border-[#084C24] text-white font-semibold shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {lvl.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Regime & Admission Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#084C24] mb-2">
                  2. Regime de Frequência:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setRegime('half')}
                    className={`p-2 rounded-lg text-xs text-center border transition-all ${
                      regime === 'half'
                        ? 'bg-[#084C24] text-white border-[#084C24] font-semibold shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Meio Período
                  </button>
                  <button
                    onClick={() => setRegime('full')}
                    className={`p-2 rounded-lg text-xs text-center border transition-all ${
                      regime === 'full'
                        ? 'bg-[#084C24] text-white border-[#084C24] font-semibold shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Tempo Integral
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#084C24] mb-2">
                  Tipo de Inscrição:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setIsReEnrollment(false)}
                    className={`p-2 rounded-lg text-xs text-center border transition-all ${
                      !isReEnrollment
                        ? 'bg-[#084C24] text-white border-[#084C24] font-semibold shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Novo Ingresso
                  </button>
                  <button
                    onClick={() => setIsReEnrollment(true)}
                    className={`p-2 rounded-lg text-xs text-center border transition-all ${
                      isReEnrollment
                        ? 'bg-[#084C24] text-white border-[#084C24] font-semibold shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Renovação
                  </button>
                </div>
              </div>
            </div>

            {/* 3. Transport Options */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#084C24] mb-2 flex items-center gap-1.5">
                <Bus className="w-3.5 h-3.5 text-[#084C24]" />
                3. Transporte Escolar com Rastreio GPS:
              </label>
              <div className="space-y-1.5">
                <button
                  onClick={() => setSelectedTransport('none')}
                  className={`w-full p-2.5 rounded-lg text-left text-xs border flex items-center justify-between transition-all ${
                    selectedTransport === 'none'
                      ? 'bg-[#084C24]/10 border-[#084C24] text-[#084C24] font-semibold'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>Sem Transporte (Transporte Próprio da Família)</span>
                  <span>+0 MT</span>
                </button>
                {TUITION_STRUCTURE.transportRoutes.map((route) => (
                  <button
                    key={route.id}
                    onClick={() => setSelectedTransport(route.id)}
                    className={`w-full p-2.5 rounded-lg text-left text-xs border flex items-center justify-between transition-all ${
                      selectedTransport === route.id
                        ? 'bg-[#084C24]/10 border-[#084C24] text-[#084C24] font-semibold'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{route.name}</span>
                    <span className="font-semibold text-[#084C24]">+{formatMZN(route.monthlyFee)}/mês</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Canteen Options */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#084C24] mb-2 flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5 text-[#084C24]" />
                4. Alimentação / Refeitório Escolar:
              </label>
              <div className="space-y-1.5">
                {TUITION_STRUCTURE.canteenMealPlans.map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedCanteen(plan.id)}
                    className={`w-full p-2.5 rounded-lg text-left text-xs border flex items-center justify-between transition-all ${
                      selectedCanteen === plan.id
                        ? 'bg-[#084C24]/10 border-[#084C24] text-[#084C24] font-semibold'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{plan.name}</span>
                    <span className="font-semibold text-[#084C24]">
                      {plan.monthlyFee === 0 ? '0 MT' : `+${formatMZN(plan.monthlyFee)}/mês`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Extracurricular Clubs */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#084C24] mb-2 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-[#084C24]" />
                5. Clubes & Atividades Extracurriculares (Opcional):
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {TUITION_STRUCTURE.extracurricularClubs.map((club) => {
                  const isChecked = selectedClubs.includes(club.id);
                  return (
                    <button
                      key={club.id}
                      onClick={() => toggleClub(club.id)}
                      className={`p-2.5 rounded-lg text-left text-xs border flex items-center justify-between transition-all ${
                        isChecked
                          ? 'bg-[#084C24]/10 border-[#084C24] text-[#084C24] font-semibold'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center text-[10px] ${
                            isChecked ? 'bg-[#084C24] text-white' : 'border border-slate-400 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3" />}
                        </div>
                        <span className="truncate">{club.name}</span>
                      </div>
                      <span className="text-[#084C24] font-semibold text-[11px] shrink-0">
                        +{formatMZN(club.monthlyFee)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6. Sibling Discount */}
            <div className="p-3.5 rounded-xl bg-[#084C24]/5 border border-[#084C24]/20 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900">Desconto para Irmãos no Colégio</p>
                <p className="text-[11px] text-slate-600">2º educando: 10% desc. | 3º ou mais: 15% desc. na propina base</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setSiblingCount(Math.max(0, siblingCount - 1))}
                  className="w-7 h-7 rounded bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs border border-slate-300 shadow-2xs"
                >
                  -
                </button>
                <span className="w-6 text-center font-bold text-sm text-[#084C24]">{siblingCount}</span>
                <button
                  onClick={() => setSiblingCount(Math.min(3, siblingCount + 1))}
                  className="w-7 h-7 rounded bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs border border-slate-300 shadow-2xs"
                >
                  +
                </button>
              </div>
            </div>

          </div>

          {/* Quotation Summary Card (Right 5 Cols) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5 shadow-xs sticky top-24">
            
            <div className="border-b border-slate-100 pb-3.5 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-white bg-[#084C24] px-2 py-0.5 rounded">
                  Cotação Oficial 2026
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 mt-1">Resumo de Propinas</h3>
              </div>
              <button
                onClick={handlePrintQuote}
                className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors"
                title="Imprimir Cotação"
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>

            {/* Itemized Breakdown */}
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Nível Selecionado:</span>
                <span className="font-semibold text-slate-900 text-right">{selectedLevel.name}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Regime:</span>
                <span className="font-semibold text-[#084C24]">
                  {regime === 'full' ? 'Tempo Integral' : 'Meio Período'}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Propina Base Mensal:</span>
                <span className="font-semibold text-slate-900">{formatMZN(baseMonthlyTuition)}</span>
              </div>

              {tuitionDiscountAmount > 0 && (
                <div className="flex justify-between text-slate-900 font-medium bg-[#084C24]/10 border border-[#084C24]/20 p-1.5 rounded">
                  <span>Desconto de Irmão ({discountRate * 100}%):</span>
                  <span className="text-[#084C24] font-semibold">-{formatMZN(tuitionDiscountAmount)}</span>
                </div>
              )}

              {transportCost > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Transporte Escolar:</span>
                  <span className="font-semibold text-slate-900">+{formatMZN(transportCost)}</span>
                </div>
              )}

              {canteenCost > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Refeitório / Alimentação:</span>
                  <span className="font-semibold text-slate-900">+{formatMZN(canteenCost)}</span>
                </div>
              )}

              {clubsCost > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Clubes ({selectedClubs.length}):</span>
                  <span className="font-semibold text-slate-900">+{formatMZN(clubsCost)}</span>
                </div>
              )}

              {/* Monthly Total Box */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center my-3">
                <p className="text-[11px] uppercase font-semibold tracking-wider text-slate-500">
                  Total Mensal Estimado
                </p>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#084C24] font-serif-display mt-0.5">
                  {formatMZN(totalMonthlyFee)}
                  <span className="text-xs text-slate-500 font-sans font-normal ml-1">/mês</span>
                </p>
              </div>

              {/* Initial Payments at Enrollment */}
              <div className="pt-2 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-500">
                <div className="flex justify-between">
                  <span>Taxa de {isReEnrollment ? 'Renovação' : 'Matrícula (Única)'}:</span>
                  <span className="font-medium text-slate-700">{formatMZN(initialEnrollmentFee)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Material Didático & Seguro Anual:</span>
                  <span className="font-medium text-slate-700">{formatMZN(annualMaterialsFee)}</span>
                </div>
                <div className="flex justify-between pt-1 font-semibold text-xs text-slate-800 border-t border-slate-100">
                  <span>Total Anual Estimado (10 Meses):</span>
                  <span className="text-[#084C24]">{formatMZN(annualTotalEstimate)}</span>
                </div>
              </div>
            </div>

            {/* Direct Action */}
            <div className="pt-2 space-y-2">
              <button
                id="calc-apply-btn"
                onClick={() => openEnrollmentModal()}
                className="w-full py-2.5 px-4 rounded-lg bg-[#084C24] hover:bg-[#06381a] active:bg-[#042611] text-white font-medium text-xs flex items-center justify-center gap-2 transition-all border border-[#084C24]"
              >
                <GraduationCap className="w-4 h-4 text-white" />
                <span>Iniciar Pré-Inscrição com este Plano</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[10px] text-center text-slate-400">
                Pagamentos aceites via M-Pesa, E-Mola, BCI, Millennium BIM e Standard Bank.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
