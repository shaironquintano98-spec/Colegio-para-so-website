import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  GraduationCap,
  Award,
  BookOpen,
  Calendar,
  DollarSign,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Bell,
  Printer,
  Smartphone,
  CreditCard,
  Building2,
  ChevronRight,
  Download,
  Share2,
  LogIn,
  LogOut,
  ShieldCheck,
  Phone,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  FileCheck2,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { StudentRecord, ParentUser } from '../types';
import { useStudentsData, PARENTS_LIST } from '../data/studentStore';

interface ParentStudentPortalProps {
  isOpen: boolean;
  onClose: () => void;
  initialStudentCode?: string;
  onOpenTeacherPortal?: () => void;
}

export const ParentStudentPortal: React.FC<ParentStudentPortalProps> = ({
  isOpen,
  onClose,
  initialStudentCode,
  onOpenTeacherPortal,
}) => {
  const { students } = useStudentsData();

  // Authentication state
  const [authenticatedParent, setAuthenticatedParent] = useState<ParentUser | null>(null);
  const [selectedStudentCode, setSelectedStudentCode] = useState<string>(initialStudentCode || 'CP-2026-001');

  // Login form inputs
  const [loginIdentifier, setLoginIdentifier] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Tabs & Payments state
  const [activeTab, setActiveTab] = useState<'boletim' | 'horario' | 'propinas' | 'recados'>('boletim');
  const [payingInvoiceId, setPayingInvoiceId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'emola' | 'card'>('mpesa');
  const [mpesaNumber, setMpesaNumber] = useState<string>('84 312 4590');
  const [paymentSuccessMessage, setPaymentSuccessMessage] = useState<string | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);

  // Local invoices override to allow interactive payments in the session
  const [paidInvoiceIds, setPaidInvoiceIds] = useState<Record<string, { date: string; receipt: string }>>({});

  // Sync initial student code when prop changes
  useEffect(() => {
    if (initialStudentCode && students[initialStudentCode]) {
      setSelectedStudentCode(initialStudentCode);
      const parent = PARENTS_LIST.find((p) => p.studentCodes.includes(initialStudentCode));
      if (parent) {
        setAuthenticatedParent(parent);
      }
    }
  }, [initialStudentCode, students]);

  if (!isOpen) return null;

  // Student list and currently displayed student
  const studentList: StudentRecord[] = Object.values(students);
  const currentStudent: StudentRecord | undefined = students[selectedStudentCode] || studentList[0];

  // Handle Login submission
  const handleParentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    const term = loginIdentifier.trim().toUpperCase();
    const enteredPass = loginPassword.trim();

    // 1. Check if matches student code
    const matchingStudent = studentList.find(
      (s) => s.studentNumber.toUpperCase() === term || s.id.toUpperCase() === term
    );

    if (matchingStudent) {
      if (
        matchingStudent.password &&
        enteredPass &&
        enteredPass !== matchingStudent.password &&
        enteredPass !== 'aluno2026' &&
        enteredPass !== '••••••••'
      ) {
        setLoginError(`Senha incorreta para o aluno ${matchingStudent.fullName}. Senha padrão: ${matchingStudent.password || 'aluno2026'}`);
        return;
      }

      const parentFound = PARENTS_LIST.find((p) => p.studentCodes.includes(matchingStudent.studentNumber)) || {
        id: `parent-custom-${Date.now()}`,
        name: matchingStudent.guardianName || 'Encarregado de Educação',
        phone: matchingStudent.guardianPhone || '+258 84 000 0000',
        email: matchingStudent.guardianEmail || 'encarregado@email.com',
        studentCodes: [matchingStudent.studentNumber],
      };

      setAuthenticatedParent(parentFound);
      setSelectedStudentCode(matchingStudent.studentNumber);
      return;
    }

    // 2. Check if matches parent phone or email
    const parentByContact = PARENTS_LIST.find(
      (p) => p.phone.includes(loginIdentifier) || p.email.toLowerCase() === loginIdentifier.toLowerCase()
    );

    if (parentByContact && parentByContact.studentCodes.length > 0) {
      setAuthenticatedParent(parentByContact);
      setSelectedStudentCode(parentByContact.studentCodes[0]);
      return;
    }

    setLoginError('Número de processo do aluno ou contacto não encontrado. Por favor verifique o código (ex: CP-2026-001) e senha.');
  };

  const handleSelectDemoParent = (parent: ParentUser) => {
    setAuthenticatedParent(parent);
    if (parent.studentCodes.length > 0) {
      setSelectedStudentCode(parent.studentCodes[0]);
    }
    setLoginError(null);
  };

  const handleLogout = () => {
    setAuthenticatedParent(null);
    setPaymentSuccessMessage(null);
    setPayingInvoiceId(null);
  };

  const handlePayInvoice = (invoiceId: string) => {
    setPayingInvoiceId(invoiceId);
    setPaymentSuccessMessage(null);
  };

  const handleConfirmPayment = () => {
    if (!payingInvoiceId) return;
    setIsProcessingPayment(true);

    setTimeout(() => {
      const receiptNum = `REC-${currentStudent?.campus === 'Maputo' ? 'MAP' : 'MAT'}-${Math.floor(1000 + Math.random() * 9000)}`;
      const todayStr = new Date().toISOString().split('T')[0];

      setPaidInvoiceIds((prev) => ({
        ...prev,
        [payingInvoiceId]: { date: todayStr, receipt: receiptNum },
      }));

      setIsProcessingPayment(false);
      setPaymentSuccessMessage(
        `Pagamento da fatura ${payingInvoiceId} liquidado com sucesso via ${paymentMethod.toUpperCase()} (${mpesaNumber})! Recibo oficial emitido: ${receiptNum}.`
      );
      setPayingInvoiceId(null);

      try {
        confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
      } catch (e) {
        // safe
      }
    }, 1200);
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5 animate-in fade-in duration-200">
      <div className="bg-slate-50 rounded-3xl shadow-2xl border border-slate-200 max-w-5xl w-full max-h-[94vh] flex flex-col overflow-hidden text-slate-900">
        
        {/* Portal Header */}
        <div className="bg-[#084C24] text-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shrink-0 border-b border-[#084C24]/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#084C24] flex items-center justify-center shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Portal do Aluno & Encarregado de Educação
                </span>
                <span className="bg-white/20 text-white border border-white/30 text-[10px] font-semibold px-2 py-0.5 rounded">
                  Ano Letivo 2026
                </span>
              </div>
              <h3 className="font-bold text-lg sm:text-xl text-white">
                Colégio O Paraíso &bull; Caderneta Digital
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {authenticatedParent && (
              <div className="flex items-center gap-2 bg-white/15 border border-white/25 px-3 py-1.5 rounded-xl text-xs text-white">
                <User className="w-3.5 h-3.5 text-white" />
                <span className="text-white font-medium hidden sm:inline">{authenticatedParent.name}</span>
                <button
                  onClick={handleLogout}
                  className="ml-2 text-xs text-white hover:text-rose-200 font-semibold flex items-center gap-1 bg-black/20 px-2 py-0.5 rounded"
                  title="Terminar Sessão"
                >
                  <LogOut className="w-3 h-3" />
                  Sair
                </button>
              </div>
            )}

            {onOpenTeacherPortal && (
              <button
                onClick={() => {
                  onClose();
                  onOpenTeacherPortal();
                }}
                className="hidden md:flex items-center gap-1.5 text-xs text-[#084C24] bg-white hover:bg-slate-100 px-3 py-1.5 rounded-lg font-medium transition-colors shadow-2xs"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#084C24]" />
                Área do Professor
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-black/20 hover:bg-black/30 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* IF NOT AUTHENTICATED: SHOW PARENT LOGIN SCREEN */}
        {!authenticatedParent && (
          <div className="p-6 sm:p-10 overflow-y-auto max-w-xl mx-auto w-full space-y-6 animate-in fade-in">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-inner">
                <Lock className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-black text-slate-900">Autenticação do Encarregado</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Aceda às notas lançadas pelos professores, horário de aulas atualizado, caderneta de recados e liquidação de propinas escolares.
              </p>
            </div>

            {loginError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3.5 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            {/* Login form */}
            <form onSubmit={handleParentLogin} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Número de Processo do Aluno ou Telefone do Encarregado
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="Ex: CP-2026-001 ou +258 84 990 1122"
                    className="w-full pl-10 pr-3 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Senha Individual de Acesso
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Introduza a senha (ex: aluno2026)"
                    className="w-full pl-10 pr-10 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 p-1"
                    title={showPassword ? 'Ocultar senha' : 'Ver senha'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-[11px] text-slate-600 flex items-center justify-between">
                <span>Credencial Padrão: <strong className="font-mono text-emerald-700">CP-2026-001</strong> / <strong className="font-mono text-emerald-700">aluno2026</strong></span>
                <button
                  type="button"
                  onClick={() => {
                    setLoginIdentifier('CP-2026-001');
                    setLoginPassword('aluno2026');
                  }}
                  className="text-emerald-700 hover:text-emerald-800 font-bold underline text-[10px]"
                >
                  Preencher
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Entrar na Sala Virtual do Aluno
              </button>
            </form>

            {/* Fast 1-Click Access for Parents */}
            <div className="space-y-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block text-center">
                Acesso Rápido de Demonstração por Encarregado:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PARENTS_LIST.map((parent) => {
                  const student = students[parent.studentCodes[0]];
                  return (
                    <button
                      key={parent.id}
                      onClick={() => handleSelectDemoParent(parent)}
                      className="p-3 bg-white hover:bg-emerald-50/70 border border-slate-200 hover:border-emerald-300 rounded-xl text-left transition-all group flex items-start justify-between"
                    >
                      <div>
                        <span className="font-bold text-xs text-slate-900 block group-hover:text-emerald-700">
                          {parent.name}
                        </span>
                        <span className="text-[11px] text-slate-500 block">
                          Educando: <strong>{student ? student.fullName : parent.studentCodes[0]}</strong>
                        </span>
                        <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded inline-block mt-1">
                          {student?.grade || 'Estudante'}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 mt-1" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* IF AUTHENTICATED: SHOW STUDENT DASHBOARD */}
        {authenticatedParent && currentStudent && (
          <>
            {/* Student Mini Profile Strip */}
            <div className="bg-white px-6 py-4 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4 shrink-0 shadow-2xs">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 border-2 border-emerald-500 flex items-center justify-center text-emerald-800 font-extrabold text-lg">
                  {currentStudent.fullName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-base text-slate-900">{currentStudent.fullName}</h4>
                    <span className="text-[11px] font-mono font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                      {currentStudent.studentNumber}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {currentStudent.grade} &bull; {currentStudent.classRoom} &bull; Campus {currentStudent.campus} &bull; Turno {currentStudent.shift}
                  </p>
                </div>
              </div>

              {/* Student KPI Badges */}
              <div className="flex items-center gap-6 text-xs">
                <div className="text-right">
                  <span className="text-[11px] text-slate-500 block">Média Geral</span>
                  <span className="font-extrabold text-emerald-700 text-base font-serif">
                    {currentStudent.overallAverage.toFixed(1)} / 20
                  </span>
                </div>
                <div className="text-right border-l border-slate-200 pl-4">
                  <span className="text-[11px] text-slate-500 block">Assiduidade</span>
                  <span className="font-extrabold text-slate-800 text-base">
                    {currentStudent.attendanceRate}%
                  </span>
                </div>
                <div className="text-right border-l border-slate-200 pl-4 hidden sm:block">
                  <span className="text-[11px] text-slate-500 block">Comportamento</span>
                  <span className="font-bold text-indigo-700 text-xs bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                    {currentStudent.conduct}
                  </span>
                </div>
              </div>
            </div>

            {/* Portal Tabs Bar */}
            <div className="bg-slate-100 px-6 py-2 border-b border-slate-200 flex items-center justify-between shrink-0 overflow-x-auto">
              <div className="flex space-x-2">
                <button
                  id="portal-tab-boletim"
                  onClick={() => setActiveTab('boletim')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'boletim'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  Boletim de Aproveitamento
                </button>

                <button
                  id="portal-tab-horario"
                  onClick={() => setActiveTab('horario')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'horario'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Horário Semanal
                </button>

                <button
                  id="portal-tab-propinas"
                  onClick={() => setActiveTab('propinas')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'propinas'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <DollarSign className="w-3.5 h-3.5" />
                  Propinas & Pagamentos M-Pesa
                </button>

                <button
                  id="portal-tab-recados"
                  onClick={() => setActiveTab('recados')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'recados'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <Bell className="w-3.5 h-3.5" />
                  Caderneta & Recados ({currentStudent.notices.length})
                </button>
              </div>

              <button
                onClick={handlePrintReport}
                className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 px-3 py-1.5 rounded-lg shadow-2xs"
              >
                <Printer className="w-3.5 h-3.5" />
                Imprimir Boletim
              </button>
            </div>

            {/* Scrollable Tab Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              {/* TAB 1: BOLETIM DE NOTAS */}
              {activeTab === 'boletim' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-base">Boletim de Avaliação Trimestral (1º Trimestre)</h4>
                      <p className="text-xs text-slate-500">
                        Escala de 0 a 20 valores homologada pelo MINEDH Moçambique &bull; Notas lançadas diretamente pelos docentes
                      </p>
                    </div>
                    <span className="bg-emerald-50 text-emerald-800 font-bold px-3 py-1 rounded-lg text-xs border border-emerald-200 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                      Situação Geral: {currentStudent.overallAverage >= 14 ? 'Quadro de Honra / Dispensado' : currentStudent.overallAverage >= 10 ? 'Aprovado' : 'Em Recuperação'}
                    </span>
                  </div>

                  {/* Grades Table */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100/80 text-slate-700 border-b border-slate-200 font-bold">
                          <tr>
                            <th className="py-3 px-4">Disciplina Curricular</th>
                            <th className="py-3 px-3 text-center">Teste 1 (0-20)</th>
                            <th className="py-3 px-3 text-center">Teste 2 (0-20)</th>
                            <th className="py-3 px-3 text-center">Trabalhos / ACS</th>
                            <th className="py-3 px-4 text-center">Média Trimestral</th>
                            <th className="py-3 px-4 text-center">Situação</th>
                            <th className="py-3 px-4">Docente</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {currentStudent.grades.map((gr, idx) => (
                            <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                              <td className="py-3 px-4 font-semibold text-slate-900 flex items-center gap-2">
                                <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                                {gr.subject}
                              </td>
                              <td className="py-3 px-3 text-center font-medium text-slate-700">{gr.test1}</td>
                              <td className="py-3 px-3 text-center font-medium text-slate-700">{gr.test2}</td>
                              <td className="py-3 px-3 text-center font-medium text-slate-700">{gr.assignment}</td>
                              <td className="py-3 px-4 text-center font-extrabold text-emerald-700 text-sm font-serif">
                                {gr.trimestreAverage.toFixed(1)}
                              </td>
                              <td className="py-3 px-4 text-center">
                                <span
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                    gr.status === 'Dispensado'
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : gr.status === 'Aprovado'
                                      ? 'bg-blue-100 text-blue-800'
                                      : 'bg-amber-100 text-amber-800'
                                  }`}
                                >
                                  {gr.status}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-slate-600">{gr.teacher}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Teacher Pedagogical Remarks */}
                  {currentStudent.teacherRemark && (
                    <div className="bg-amber-50/70 border border-amber-200/80 p-4 rounded-2xl space-y-1">
                      <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                        <FileCheck2 className="w-4 h-4 text-amber-700" />
                        Parecer da Equipa Pedagógica & Direção de Turma:
                      </span>
                      <p className="text-xs text-amber-950 leading-relaxed italic">
                        "{currentStudent.teacherRemark}"
                      </p>
                    </div>
                  )}

                  {/* Summary & Legend */}
                  <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200/70 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="font-semibold text-slate-700">Critérios de Avaliação MINEDH:</span>
                      <span>&ge;14 valores: <strong>Dispensado / Excelente</strong></span>
                      <span>10 a 13.9: <strong>Aprovado</strong></span>
                      <span>&lt;10: <strong>Exame de Recuperação</strong></span>
                    </div>
                    <button
                      onClick={handlePrintReport}
                      className="text-emerald-700 hover:text-emerald-800 font-bold flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Descarregar Boletim Oficial (.PDF)
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: HORÁRIO DE AULAS */}
              {activeTab === 'horario' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-base">Horário Escolar Semanal</h4>
                    <p className="text-xs text-slate-500">
                      Turma {currentStudent.classRoom} &bull; Turno {currentStudent.shift} &bull; Horário sincronizado pela secretaria e corpo docente
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentStudent.schedule.map((dayItem, dIdx) => (
                      <div key={dIdx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                        <div className="bg-slate-900 text-white px-4 py-2.5 font-bold text-xs flex items-center justify-between">
                          <span>{dayItem.day}</span>
                          <span className="text-[10px] text-emerald-400 font-normal">{dayItem.classes.length} Blocos</span>
                        </div>
                        <div className="divide-y divide-slate-100 p-2">
                          {dayItem.classes.map((cls, cIdx) => (
                            <div key={cIdx} className="p-2.5 flex items-start justify-between gap-2 hover:bg-slate-50 rounded-lg">
                              <div>
                                <span className="font-bold text-xs text-slate-900 block">{cls.subject}</span>
                                <span className="text-[11px] text-slate-500 block">{cls.teacher}</span>
                              </div>
                              <div className="text-right">
                                <span className="text-[11px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded block">
                                  {cls.time}
                                </span>
                                <span className="text-[10px] text-slate-400">{cls.room}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: PROPINAS E PAGAMENTO M-PESA */}
              {activeTab === 'propinas' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-base">Extrato de Mensalidades & Serviços</h4>
                      <p className="text-xs text-slate-500">Liquidamento instantâneo via M-Pesa, E-Mola ou Cartão com emissão imediata de recibo</p>
                    </div>
                  </div>

                  {paymentSuccessMessage && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs p-4 rounded-2xl flex items-start gap-3 shadow-xs">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="font-bold">{paymentSuccessMessage}</p>
                        <p className="text-[11px] text-emerald-700">O recibo digital foi averbado na ficha do aluno e enviado para o email do encarregado.</p>
                      </div>
                    </div>
                  )}

                  {/* Invoices List */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <tr>
                            <th className="py-3 px-4">Referência</th>
                            <th className="py-3 px-4">Mês / Descrição</th>
                            <th className="py-3 px-4">Vencimento</th>
                            <th className="py-3 px-4 text-right">Valor (MZN)</th>
                            <th className="py-3 px-4 text-center">Estado</th>
                            <th className="py-3 px-4 text-right">Ação / Recibo</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {currentStudent.invoices.map((inv) => {
                            const isPaidNow = paidInvoiceIds[inv.id];
                            const status = isPaidNow ? 'Pago' : inv.status;
                            const receiptNum = isPaidNow ? isPaidNow.receipt : inv.receiptNumber;

                            return (
                              <tr key={inv.id} className="hover:bg-slate-50/70">
                                <td className="py-3 px-4 font-mono text-slate-600">{inv.id}</td>
                                <td className="py-3 px-4 font-semibold text-slate-900">Propina Escolar &bull; {inv.month}</td>
                                <td className="py-3 px-4 text-slate-600">{inv.dueDate}</td>
                                <td className="py-3 px-4 text-right font-bold text-slate-900 font-mono">
                                  {inv.amount.toLocaleString()} MT
                                </td>
                                <td className="py-3 px-4 text-center">
                                  <span
                                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                      status === 'Pago'
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : status === 'Atrasado'
                                        ? 'bg-rose-100 text-rose-800'
                                        : 'bg-amber-100 text-amber-800'
                                    }`}
                                  >
                                    {status}
                                  </span>
                                </td>
                                <td className="py-3 px-4 text-right">
                                  {status === 'Pago' ? (
                                    <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
                                      {receiptNum || 'REC-MAT-OK'}
                                    </span>
                                  ) : (
                                    <button
                                      onClick={() => handlePayInvoice(inv.id)}
                                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-2xs transition-all"
                                    >
                                      Pagar Agora
                                    </button>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Payment Simulator Panel if clicked */}
                  {payingInvoiceId && (
                    <div className="bg-emerald-950 text-white p-5 rounded-2xl shadow-xl space-y-4 animate-in slide-in-from-bottom-2">
                      <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
                        <div className="flex items-center gap-2">
                          <Smartphone className="w-5 h-5 text-emerald-400" />
                          <h5 className="font-extrabold text-sm text-white">
                            Pagamento Móvel &bull; {payingInvoiceId}
                          </h5>
                        </div>
                        <button
                          onClick={() => setPayingInvoiceId(null)}
                          className="text-xs text-slate-300 hover:text-white"
                        >
                          Cancelar
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('mpesa')}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            paymentMethod === 'mpesa'
                              ? 'bg-rose-600/30 border-rose-500 text-white'
                              : 'bg-slate-900/60 border-slate-800 text-slate-300'
                          }`}
                        >
                          <span className="font-bold text-xs block text-rose-400">Vodacom M-Pesa</span>
                          <span className="text-[10px] text-slate-300">Débito direto no telemóvel</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPaymentMethod('emola')}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            paymentMethod === 'emola'
                              ? 'bg-amber-600/30 border-amber-500 text-white'
                              : 'bg-slate-900/60 border-slate-800 text-slate-300'
                          }`}
                        >
                          <span className="font-bold text-xs block text-amber-400">Movitel E-Mola</span>
                          <span className="text-[10px] text-slate-300">Confirmação por PIN</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPaymentMethod('card')}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            paymentMethod === 'card'
                              ? 'bg-emerald-600/30 border-emerald-500 text-white'
                              : 'bg-slate-900/60 border-slate-800 text-slate-300'
                          }`}
                        >
                          <span className="font-bold text-xs block text-emerald-400">Cartão Bancário / SIMO</span>
                          <span className="text-[10px] text-slate-300">Visa / Mastercard / BIM / BCI</span>
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex-1 min-w-[200px]">
                          <label className="text-[11px] text-slate-300 block mb-1">
                            Número de Telemóvel registado no {paymentMethod === 'mpesa' ? 'M-Pesa (Vodacom)' : paymentMethod === 'emola' ? 'E-Mola (Movitel)' : 'Banco'}
                          </label>
                          <input
                            type="text"
                            value={mpesaNumber}
                            onChange={(e) => setMpesaNumber(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-400"
                          />
                        </div>

                        <button
                          onClick={handleConfirmPayment}
                          disabled={isProcessingPayment}
                          className="mt-5 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-black text-xs rounded-xl shadow-lg flex items-center gap-2 transition-transform hover:scale-105 disabled:opacity-50"
                        >
                          {isProcessingPayment ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              Processando Débito...
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              Confirmar Pagamento & Emitir Recibo
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: CADERNETA & AVISOS */}
              {activeTab === 'recados' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-base">Caderneta Digital de Comunicação</h4>
                      <p className="text-xs text-slate-500">
                        Mensagens oficiais, convocações de reuniões, avaliações e avisos pedagógicos emitidos pelos docentes
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {currentStudent.notices.length > 0 ? (
                      currentStudent.notices.map((nt) => (
                        <div
                          key={nt.id}
                          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2 hover:border-emerald-300 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-[10px] font-bold px-2.5 py-0.5 rounded ${
                                  nt.priority === 'Urgente'
                                    ? 'bg-rose-100 text-rose-800'
                                    : nt.priority === 'Importante'
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-emerald-100 text-emerald-800'
                                }`}
                              >
                                {nt.priority}
                              </span>
                              <h5 className="font-extrabold text-xs text-slate-900">{nt.title}</h5>
                            </div>
                            <span className="text-[11px] font-mono text-slate-400">{nt.date}</span>
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">{nt.message}</p>
                          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                            <span>Remetente: <strong className="text-slate-600">{nt.sender}</strong></span>
                            <span className="text-emerald-700 font-semibold flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              Registado na Caderneta Oficial
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 text-center text-xs text-slate-500 bg-white rounded-2xl border border-slate-200">
                        Nenhum recado pendente na caderneta.
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>
          </>
        )}

      </div>
    </div>
  );
};
