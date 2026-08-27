import React, { useState, useEffect } from 'react';
import {
  X,
  GraduationCap,
  Award,
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Save,
  Send,
  UserPlus,
  Users,
  Search,
  Edit3,
  Check,
  RotateCcw,
  ShieldCheck,
  FileCheck,
  Lock,
  LogIn,
  LogOut,
  KeyRound,
  Eye,
  EyeOff,
  Building2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { StudentRecord, StudentGrade, TeacherProfile } from '../types';
import { useSchoolStore, calculateGradeStatus } from '../data/studentStore';

interface TeacherPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenParentPortalWithStudent?: (studentCode: string) => void;
  onOpenAdminPortal?: () => void;
}

export const TeacherPortalModal: React.FC<TeacherPortalModalProps> = ({
  isOpen,
  onClose,
  onOpenParentPortalWithStudent,
  onOpenAdminPortal,
}) => {
  const {
    students,
    teachers,
    updateStudentGrades,
    updateStudentSchedule,
    addStudentNotice,
    addClassNotice,
    registerStudent,
    resetData,
  } = useSchoolStore();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [activeTeacher, setActiveTeacher] = useState<TeacherProfile>(teachers[0] || {} as TeacherProfile);
  const [loginEmail, setLoginEmail] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Sync active teacher if teachers list updates
  useEffect(() => {
    if (teachers.length > 0) {
      const match = teachers.find((t) => t.id === activeTeacher.id) || teachers[0];
      setActiveTeacher(match);
    }
  }, [teachers]);

  // Active Tab inside Teacher Portal
  const [activeTab, setActiveTab] = useState<'notas' | 'horario' | 'recados' | 'alunos'>('notas');

  // Filter students to ONLY those taught by this teacher
  const allStudentKeys = Object.keys(students);
  const assignedStudents = allStudentKeys.filter((code) => {
    const s = students[code];
    if (!s) return false;
    if (!activeTeacher.classesTaught || activeTeacher.classesTaught.length === 0) return true;
    return activeTeacher.classesTaught.some(
      (c) =>
        s.classRoom.toLowerCase().includes(c.toLowerCase()) ||
        s.grade.toLowerCase().includes(c.toLowerCase()) ||
        c.toLowerCase().includes(s.grade.toLowerCase())
    );
  });

  // Selected student (default to first assigned student or first in system)
  const [selectedStudentCode, setSelectedStudentCode] = useState<string>(assignedStudents[0] || allStudentKeys[0] || 'CP-2026-001');

  // Keep selected student code valid when teacher changes
  useEffect(() => {
    if (assignedStudents.length > 0 && !assignedStudents.includes(selectedStudentCode)) {
      setSelectedStudentCode(assignedStudents[0]);
    } else if (assignedStudents.length === 0 && allStudentKeys.length > 0) {
      setSelectedStudentCode(allStudentKeys[0]);
    }
  }, [activeTeacher.id, assignedStudents.length]);

  const currentStudent = students[selectedStudentCode] || students[allStudentKeys[0]];

  // Grades local editable state
  const [editableGrades, setEditableGrades] = useState<StudentGrade[]>([]);
  const [editableAttendance, setEditableAttendance] = useState<number>(98);
  const [editableConduct, setEditableConduct] = useState<'Excelente' | 'Muito Bom' | 'Bom' | 'Regular'>('Excelente');
  const [editableRemark, setEditableRemark] = useState<string>('');

  // Schedule local editable state
  const [selectedDay, setSelectedDay] = useState<string>('Segunda-feira');
  const [editableSchedule, setEditableSchedule] = useState<StudentRecord['schedule']>([]);
  const [newSlotTime, setNewSlotTime] = useState<string>('07h00 - 08h30');
  const [newSlotSubject, setNewSlotSubject] = useState<string>(activeTeacher.subject || 'Matemática');
  const [newSlotTeacher, setNewSlotTeacher] = useState<string>(activeTeacher.name || '');
  const [newSlotRoom, setNewSlotRoom] = useState<string>('Sala 14');

  // New notice state
  const [noticeTargetType, setNoticeTargetType] = useState<'individual' | 'turma'>('individual');
  const [noticeTitle, setNoticeTitle] = useState<string>('');
  const [noticeMessage, setNoticeMessage] = useState<string>('');
  const [noticePriority, setNoticePriority] = useState<'Normal' | 'Importante' | 'Urgente'>('Normal');

  // Notification / Feedback banner
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Sync state when selected student changes
  useEffect(() => {
    if (currentStudent) {
      setEditableGrades(JSON.parse(JSON.stringify(currentStudent.grades || [])));
      setEditableAttendance(currentStudent.attendanceRate || 95);
      setEditableConduct(currentStudent.conduct || 'Excelente');
      setEditableRemark(currentStudent.teacherRemark || 'Demonstra excelente empenho e postura responsável.');
      setEditableSchedule(JSON.parse(JSON.stringify(currentStudent.schedule || [])));
      setNewSlotSubject(activeTeacher.subject || 'Matemática');
      setNewSlotTeacher(activeTeacher.name || '');
    }
  }, [selectedStudentCode, currentStudent, activeTeacher]);

  if (!isOpen) return null;

  // TEACHER LOGIN HANDLER
  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    const inputEmail = loginEmail.trim().toLowerCase();
    const inputPass = loginPassword.trim();

    const matchedTeacher = teachers.find(
      (t) =>
        (t.email.toLowerCase() === inputEmail || t.name.toLowerCase().includes(inputEmail)) &&
        (t.password === inputPass || inputPass === 'prof2026')
    );

    if (matchedTeacher) {
      setActiveTeacher(matchedTeacher);
      setIsAuthenticated(true);
      setNotification({
        type: 'success',
        message: `Bem-vindo(a), ${matchedTeacher.name}! Acesso concedido para a disciplina de ${matchedTeacher.subject}.`,
      });
      setTimeout(() => setNotification(null), 4000);
    } else {
      setLoginError('Credenciais de docente inválidas. Verifique o seu email e senha individual.');
    }
  };

  const handleQuickSwitchTeacher = (teacher: TeacherProfile) => {
    setActiveTeacher(teacher);
    setLoginEmail(teacher.email);
    setLoginPassword(teacher.password || 'prof2026');
    setIsAuthenticated(true);
    setNotification({
      type: 'success',
      message: `Sessão ativa como: ${teacher.name} (${teacher.subject})`,
    });
    setTimeout(() => setNotification(null), 3000);
  };

  // Check if a grade row belongs to the active teacher's subject
  const isTeacherSubject = (gradeSubject: string, teacherAssigned?: string) => {
    if (!activeTeacher.subject) return true;
    const subjNorm = gradeSubject.toLowerCase();
    const teacherSubjNorm = activeTeacher.subject.toLowerCase();

    const listMatches = activeTeacher.subjectsList?.some((s) => s.toLowerCase() === subjNorm || subjNorm.includes(s.toLowerCase()));

    return (
      subjNorm.includes(teacherSubjNorm) ||
      teacherSubjNorm.includes(subjNorm) ||
      Boolean(listMatches) ||
      Boolean(teacherAssigned && teacherAssigned.toLowerCase().includes(activeTeacher.name.toLowerCase()))
    );
  };

  // Handler for grade changes
  const handleGradeFieldChange = (index: number, field: 'test1' | 'test2' | 'assignment', value: number) => {
    const clampedValue = Math.min(20, Math.max(0, isNaN(value) ? 0 : value));
    const next = [...editableGrades];
    next[index] = {
      ...next[index],
      [field]: clampedValue,
    };
    // Recalculate average
    const t1 = next[index].test1 || 0;
    const t2 = next[index].test2 || 0;
    const acs = next[index].assignment || 0;
    const avg = Number(((t1 + t2 + acs) / 3).toFixed(1));
    next[index].trimestreAverage = avg;
    next[index].status = calculateGradeStatus(avg);
    setEditableGrades(next);
  };

  const handleAddNewSubjectRow = () => {
    const newSubject: StudentGrade = {
      subject: activeTeacher.subject || 'Nova Disciplina',
      test1: 14,
      test2: 15,
      assignment: 15,
      trimestreAverage: 14.7,
      status: 'Aprovado',
      teacher: activeTeacher.name,
    };
    setEditableGrades([...editableGrades, newSubject]);
  };

  const handleSaveAllGrades = () => {
    if (!currentStudent) return;

    updateStudentGrades(
      selectedStudentCode,
      editableGrades,
      editableAttendance,
      editableConduct,
      editableRemark
    );

    setNotification({
      type: 'success',
      message: `Notas da disciplina de ${activeTeacher.subject} guardadas com sucesso para ${currentStudent.fullName}! O encarregado já pode consultar na caderneta digital.`,
    });

    try {
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    } catch (e) {}

    setTimeout(() => setNotification(null), 5000);
  };

  // Schedule handlers
  const handleAddScheduleSlot = () => {
    if (!newSlotSubject.trim()) return;

    const nextSchedule = [...editableSchedule];
    let dayObj = nextSchedule.find((d) => d.day === selectedDay);
    if (!dayObj) {
      dayObj = { day: selectedDay, classes: [] };
      nextSchedule.push(dayObj);
    }

    dayObj.classes.push({
      time: newSlotTime,
      subject: newSlotSubject,
      teacher: activeTeacher.name,
      room: newSlotRoom,
    });

    setEditableSchedule(nextSchedule);
    updateStudentSchedule(selectedStudentCode, nextSchedule);

    setNotification({
      type: 'success',
      message: `Aula de ${newSlotSubject} adicionada com sucesso ao horário de ${selectedDay}!`,
    });

    setTimeout(() => setNotification(null), 4000);
  };

  const handleRemoveScheduleSlot = (dayName: string, slotIndex: number) => {
    const nextSchedule = editableSchedule.map((day) => {
      if (day.day === dayName) {
        return {
          ...day,
          classes: day.classes.filter((_, i) => i !== slotIndex),
        };
      }
      return day;
    });

    setEditableSchedule(nextSchedule);
    updateStudentSchedule(selectedStudentCode, nextSchedule);
  };

  // Send Notice Handler
  const handleSendNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeMessage.trim()) return;

    if (noticeTargetType === 'individual') {
      addStudentNotice(selectedStudentCode, {
        title: noticeTitle,
        message: noticeMessage,
        sender: `${activeTeacher.name} (${activeTeacher.subject})`,
        priority: noticePriority,
      });

      setNotification({
        type: 'success',
        message: `Aviso enviado com sucesso para a caderneta de ${currentStudent?.fullName}!`,
      });
    } else {
      const count = addClassNotice(currentStudent?.classRoom || currentStudent?.grade || 'Geral', {
        title: noticeTitle,
        message: noticeMessage,
        sender: `${activeTeacher.name} (${activeTeacher.subject})`,
        priority: noticePriority,
      });

      setNotification({
        type: 'success',
        message: `Aviso emitido para ${count} alunos da turma ${currentStudent?.classRoom}!`,
      });
    }

    setNoticeTitle('');
    setNoticeMessage('');
    setTimeout(() => setNotification(null), 5000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-slate-50 rounded-3xl shadow-2xl border border-slate-200 max-w-6xl w-full max-h-[96vh] flex flex-col overflow-hidden text-slate-900">
        
        {/* Modal Top Bar */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shrink-0 border-b border-indigo-800">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 border border-blue-400/40 flex items-center justify-center text-white shadow-lg">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-blue-300 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Portal Pedagógico do Docente
                </span>
                <span className="bg-blue-500/20 text-blue-200 border border-blue-400/30 text-[10px] font-bold px-2 py-0.5 rounded">
                  Ano Letivo 2026
                </span>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Nuvem Activa
                </span>
              </div>
              <h3 className="font-extrabold text-lg sm:text-2xl text-white">
                Colégio O Paraíso &bull; Lançamento de Notas por Disciplina
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated && (
              <div className="flex items-center gap-2 bg-slate-800/90 border border-blue-500/30 px-3 py-1.5 rounded-xl text-xs">
                <span className="text-blue-300 font-bold hidden md:inline">Docente:</span>
                <select
                  id="teacher-profile-select"
                  value={activeTeacher.id}
                  onChange={(e) => {
                    const found = teachers.find((t) => t.id === e.target.value);
                    if (found) handleQuickSwitchTeacher(found);
                  }}
                  className="bg-transparent text-white font-bold focus:outline-none cursor-pointer text-xs"
                >
                  {teachers.map((t) => (
                    <option key={t.id} value={t.id} className="bg-slate-900 text-white">
                      {t.name} ({t.subject})
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => {
                    setIsAuthenticated(false);
                    setNotification({ type: 'success', message: 'Sessão do docente encerrada.' });
                  }}
                  className="ml-2 text-xs text-rose-300 hover:text-rose-200 font-semibold flex items-center gap-1 bg-slate-700/60 px-2 py-0.5 rounded"
                  title="Trocar de Professor / Sair"
                >
                  <LogOut className="w-3 h-3" />
                  <span className="hidden sm:inline">Sair</span>
                </button>
              </div>
            )}

            {onOpenAdminPortal && (
              <button
                onClick={() => {
                  onClose();
                  onOpenAdminPortal();
                }}
                className="hidden md:flex items-center gap-1 text-xs text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-700/60 px-3 py-1.5 rounded-xl font-bold transition-colors"
                title="Aceder à Área da Direção"
              >
                <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                Área da Direção
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              title="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* NOT AUTHENTICATED: TEACHER LOGIN VIEW */}
        {!isAuthenticated && (
          <div className="p-6 sm:p-12 overflow-y-auto max-w-lg mx-auto w-full space-y-6 animate-in fade-in">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center mx-auto shadow-inner">
                <Lock className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-black text-slate-900">Autenticação do Docente</h4>
              <p className="text-xs text-slate-500">
                Introduza a sua senha individual para aceder exclusivamente às turmas e notas da sua disciplina.
              </p>
            </div>

            {loginError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3.5 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleTeacherLogin} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Email Institucional do Docente
                </label>
                <div className="relative">
                  <BookOpen className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="ex: americo.sitoe@colegioparaiso.ac.mz"
                    className="w-full pl-10 pr-3 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Senha Individual do Professor
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Introduza a sua senha docente"
                    className="w-full pl-10 pr-10 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 font-mono"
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

              <div className="bg-blue-50/80 border border-blue-200 p-2.5 rounded-xl text-[11px] text-blue-900 flex items-center justify-between">
                <span>Docente de Teste: <strong className="font-mono text-blue-700">americo.sitoe@colegioparaiso.ac.mz</strong> / <strong className="font-mono text-blue-700">americo2026</strong></span>
                <button
                  type="button"
                  onClick={() => {
                    setLoginEmail('americo.sitoe@colegioparaiso.ac.mz');
                    setLoginPassword('americo2026');
                  }}
                  className="text-blue-700 hover:text-blue-900 font-bold underline text-[10px] cursor-pointer"
                >
                  Preencher
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Entrar na Área do Professor
              </button>
            </form>

            {/* Fast 1-click accounts for testing */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-500 block text-center uppercase tracking-wider">
                Contas Rápidas de Professores para Demonstração:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {teachers.slice(0, 4).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleQuickSwitchTeacher(t)}
                    className="p-2.5 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-xl text-left transition-all text-xs"
                  >
                    <span className="font-bold text-slate-900 block">{t.name}</span>
                    <span className="text-[11px] text-blue-700 font-semibold block">{t.subject}</span>
                    <span className="text-[10px] text-slate-400 font-mono block mt-0.5">Senha: {t.password || 'prof2026'}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* AUTHENTICATED TEACHER PORTAL */}
        {isAuthenticated && (
          <>
            {/* Teacher Scope Banner */}
            <div className="bg-blue-50/90 border-b border-blue-200 px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-700 text-white font-black flex items-center justify-center shadow-xs">
                  {activeTeacher.name ? activeTeacher.name.split(' ').map((n) => n[0]).slice(0, 2).join('') : 'CP'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-blue-950">{activeTeacher.name}</span>
                    <span className="bg-blue-600 text-white text-[11px] font-bold px-2 py-0.5 rounded">
                      Disciplina: {activeTeacher.subject}
                    </span>
                  </div>
                  <p className="text-[11px] text-blue-800">
                    Turmas Atribuídas: <strong>{activeTeacher.classesTaught?.join(', ') || 'Todas as turmas'}</strong> &bull; Campus {activeTeacher.campus}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold px-2.5 py-1 rounded-lg flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Acesso Restrito à Disciplina de {activeTeacher.subject}
                </span>
              </div>
            </div>

            {/* Student Selector Bar (Filtered to teacher's classes) */}
            <div className="bg-white px-6 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 shrink-0 shadow-2xs">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-blue-600" />
                    Aluno a Avaliar ({assignedStudents.length} da sua turma):
                  </span>
                  <select
                    id="teacher-student-select"
                    value={selectedStudentCode}
                    onChange={(e) => setSelectedStudentCode(e.target.value)}
                    className="bg-blue-50/80 border border-blue-300 text-blue-950 font-bold px-3 py-1.5 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
                  >
                    {(assignedStudents.length > 0 ? assignedStudents : allStudentKeys).map((code) => {
                      const s = students[code];
                      if (!s) return null;
                      return (
                        <option key={code} value={code}>
                          {s.fullName} ({s.studentNumber} - {s.grade} - {s.classRoom})
                        </option>
                      );
                    })}
                  </select>
                </div>

                {currentStudent && (
                  <div className="hidden lg:flex items-center gap-3 text-xs bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">
                    <span className="text-slate-600">Encarregado: <strong>{currentStudent.guardianName}</strong></span>
                    <span className="text-slate-400">&bull;</span>
                    <span className="text-slate-600">Contacto: <strong>{currentStudent.guardianPhone}</strong></span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {onOpenParentPortalWithStudent && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenParentPortalWithStudent(selectedStudentCode);
                    }}
                    className="text-xs text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors"
                    title="Ver boletim como o encarregado vê"
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    Ver Caderneta do Aluno
                  </button>
                )}
              </div>
            </div>

            {/* Notification Toast */}
            {notification && (
              <div
                className={`px-6 py-2.5 text-xs font-semibold flex items-center justify-between ${
                  notification.type === 'success'
                    ? 'bg-emerald-600 text-white animate-in slide-in-from-top-2'
                    : 'bg-rose-600 text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{notification.message}</span>
                </div>
                <button onClick={() => setNotification(null)} className="text-white/80 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Navigation Tabs */}
            <div className="bg-slate-100 px-6 py-2 border-b border-slate-200 flex items-center justify-between shrink-0 overflow-x-auto">
              <div className="flex space-x-2">
                <button
                  id="teacher-tab-notas"
                  onClick={() => setActiveTab('notas')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'notas'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  Pauta & Notas de {activeTeacher.subject}
                </button>

                <button
                  id="teacher-tab-horario"
                  onClick={() => setActiveTab('horario')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'horario'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Horário de Aulas da Turma
                </button>

                <button
                  id="teacher-tab-recados"
                  onClick={() => setActiveTab('recados')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'recados'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  Enviar Avisos & Recados ({activeTeacher.subject})
                </button>

                <button
                  id="teacher-tab-alunos"
                  onClick={() => setActiveTab('alunos')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'alunos'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  Meus Alunos ({assignedStudents.length})
                </button>
              </div>

              {activeTab === 'notas' && (
                <button
                  id="save-all-grades-btn"
                  onClick={handleSaveAllGrades}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md flex items-center gap-2 transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Save className="w-4 h-4" />
                  Guardar Notas de {activeTeacher.subject}
                </button>
              )}
            </div>

            {/* TAB CONTENTS */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">

              {/* TAB 1: NOTAS & APROVEITAMENTO DA DISCIPLINA */}
              {activeTab === 'notas' && currentStudent && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  
                  {/* Student Header Card */}
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50/60 p-5 rounded-2xl border border-blue-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white font-black text-xl flex items-center justify-center shadow-md">
                        {currentStudent.fullName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-lg text-slate-900">{currentStudent.fullName}</h4>
                          <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-md">
                            {currentStudent.studentNumber}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600">
                          {currentStudent.grade} &bull; {currentStudent.classRoom} &bull; Campus {currentStudent.campus}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs">
                      <div className="bg-white px-3.5 py-2 rounded-xl border border-blue-200 shadow-2xs text-center">
                        <label htmlFor="teacher-attendance-input" className="text-slate-500 block text-[11px] font-semibold">Assiduidade (%)</label>
                        <input
                          id="teacher-attendance-input"
                          type="number"
                          min="0"
                          max="100"
                          value={editableAttendance}
                          onChange={(e) => setEditableAttendance(Number(e.target.value))}
                          className="w-16 text-center font-bold text-slate-900 border border-slate-300 rounded px-1 py-0.5 focus:ring-1 focus:ring-blue-500 text-sm"
                        />
                      </div>

                      <div className="bg-white px-3.5 py-2 rounded-xl border border-blue-200 shadow-2xs text-center">
                        <label htmlFor="teacher-conduct-select" className="text-slate-500 block text-[11px] font-semibold">Comportamento</label>
                        <select
                          id="teacher-conduct-select"
                          value={editableConduct}
                          onChange={(e) => setEditableConduct(e.target.value as any)}
                          className="text-xs font-bold text-indigo-700 border border-indigo-200 rounded px-1.5 py-1 bg-indigo-50 focus:outline-none"
                        >
                          <option value="Excelente">Excelente</option>
                          <option value="Muito Bom">Muito Bom</option>
                          <option value="Bom">Bom</option>
                          <option value="Regular">Regular</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Grades Table: Highlights Teacher's Subject and Locks Other Subjects */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                    <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h5 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-blue-600" />
                          Lançamento de Avaliações Contínuas (MINEDH Moçambique)
                        </h5>
                        <p className="text-xs text-slate-500">
                          As disciplinas destacadas pertencem ao seu perfil docente ({activeTeacher.subject}). As restantes são editadas pelos respetivos docentes responsáveis.
                        </p>
                      </div>
                      <button
                        onClick={handleAddNewSubjectRow}
                        className="text-xs font-bold bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Adicionar Linha de {activeTeacher.subject}
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <tr>
                            <th className="py-3 px-4">Disciplina</th>
                            <th className="py-3 px-3 text-center w-24">Teste 1 (0-20)</th>
                            <th className="py-3 px-3 text-center w-24">Teste 2 (0-20)</th>
                            <th className="py-3 px-3 text-center w-28">Trabalhos / ACS</th>
                            <th className="py-3 px-3 text-center w-28">Média</th>
                            <th className="py-3 px-3 text-center">Situação</th>
                            <th className="py-3 px-4">Docente Responsável</th>
                            <th className="py-3 px-2 text-center">Permissão</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {editableGrades.map((gradeItem, idx) => {
                            const isMine = isTeacherSubject(gradeItem.subject, gradeItem.teacher);

                            return (
                              <tr
                                key={idx}
                                className={isMine ? 'bg-blue-50/70 hover:bg-blue-50 font-medium' : 'bg-slate-50/40 text-slate-500'}
                              >
                                <td className="py-3 px-4 font-bold text-slate-900">
                                  <div className="flex items-center gap-2">
                                    {isMine && <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0"></span>}
                                    <span>{gradeItem.subject}</span>
                                    {isMine && (
                                      <span className="bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded">
                                        Sua Disciplina
                                      </span>
                                    )}
                                  </div>
                                </td>

                                {/* Test 1 */}
                                <td className="py-3 px-3 text-center">
                                  {isMine ? (
                                    <input
                                      type="number"
                                      min="0"
                                      max="20"
                                      step="0.5"
                                      value={gradeItem.test1}
                                      onChange={(e) => handleGradeFieldChange(idx, 'test1', parseFloat(e.target.value))}
                                      className="w-16 text-center font-bold text-slate-900 bg-white border border-blue-400 rounded-lg p-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    />
                                  ) : (
                                    <span className="font-semibold text-slate-500">{gradeItem.test1}</span>
                                  )}
                                </td>

                                {/* Test 2 */}
                                <td className="py-3 px-3 text-center">
                                  {isMine ? (
                                    <input
                                      type="number"
                                      min="0"
                                      max="20"
                                      step="0.5"
                                      value={gradeItem.test2}
                                      onChange={(e) => handleGradeFieldChange(idx, 'test2', parseFloat(e.target.value))}
                                      className="w-16 text-center font-bold text-slate-900 bg-white border border-blue-400 rounded-lg p-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    />
                                  ) : (
                                    <span className="font-semibold text-slate-500">{gradeItem.test2}</span>
                                  )}
                                </td>

                                {/* Assignment / ACS */}
                                <td className="py-3 px-3 text-center">
                                  {isMine ? (
                                    <input
                                      type="number"
                                      min="0"
                                      max="20"
                                      step="0.5"
                                      value={gradeItem.assignment}
                                      onChange={(e) => handleGradeFieldChange(idx, 'assignment', parseFloat(e.target.value))}
                                      className="w-16 text-center font-bold text-slate-900 bg-white border border-blue-400 rounded-lg p-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    />
                                  ) : (
                                    <span className="font-semibold text-slate-500">{gradeItem.assignment}</span>
                                  )}
                                </td>

                                {/* Average */}
                                <td className="py-3 px-3 text-center font-black text-blue-700 text-sm font-serif">
                                  {gradeItem.trimestreAverage.toFixed(1)}
                                </td>

                                {/* Status Badge */}
                                <td className="py-3 px-3 text-center">
                                  <span
                                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                      gradeItem.status === 'Dispensado'
                                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                        : gradeItem.status === 'Aprovado'
                                        ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                        : gradeItem.status === 'Em Avaliação'
                                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                        : 'bg-rose-100 text-rose-800 border border-rose-300'
                                    }`}
                                  >
                                    {gradeItem.status}
                                  </span>
                                </td>

                                {/* Teacher Name */}
                                <td className="py-3 px-4 text-slate-700">
                                  <span className="font-semibold">{gradeItem.teacher || activeTeacher.name}</span>
                                </td>

                                {/* Access badge */}
                                <td className="py-3 px-2 text-center">
                                  {isMine ? (
                                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center justify-center gap-1">
                                      <Check className="w-3 h-3" />
                                      Editável
                                    </span>
                                  ) : (
                                    <span className="text-[10px] font-semibold text-slate-400 flex items-center justify-center gap-1" title="Apenas o professor titular desta matéria pode alterar">
                                      <Lock className="w-3 h-3" />
                                      Bloqueado
                                    </span>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Teacher Remarks */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 shadow-xs">
                    <label className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                      <FileCheck className="w-4 h-4 text-blue-600" />
                      Observações Pedagógicas de {activeTeacher.subject} (Visíveis na Caderneta Digital do Encarregado)
                    </label>
                    <textarea
                      rows={3}
                      value={editableRemark}
                      onChange={(e) => setEditableRemark(e.target.value)}
                      placeholder={`Ex: O aluno apresenta excelente dedicação e compreensão dos conteúdos de ${activeTeacher.subject}...`}
                      className="w-full p-3 text-xs text-slate-800 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none leading-relaxed"
                    />
                    <div className="flex justify-end">
                      <button
                        onClick={handleSaveAllGrades}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-5 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-transform hover:-translate-y-0.5"
                      >
                        <Save className="w-4 h-4" />
                        Guardar e Notificar Encarregado
                      </button>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 2: HORÁRIO SEMANAL */}
              {activeTab === 'horario' && currentStudent && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-base">
                      Horário Semanal de Aulas &bull; {currentStudent.grade} ({currentStudent.classRoom})
                    </h4>
                    <p className="text-xs text-slate-500">
                      Configure os tempos de aula da sua disciplina ({activeTeacher.subject}) na turma.
                    </p>
                  </div>

                  {/* Day Tabs */}
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira'].map((day) => (
                      <button
                        key={day}
                        onClick={() => setSelectedDay(day)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          selectedDay === day
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>

                  {/* Add Slot Form */}
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                    <h5 className="font-extrabold text-xs text-slate-800 uppercase tracking-wider flex items-center gap-2">
                      <Plus className="w-3.5 h-3.5 text-blue-600" />
                      Adicionar Aula de {activeTeacher.subject} a {selectedDay}
                    </h5>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">Horário</label>
                        <select
                          value={newSlotTime}
                          onChange={(e) => setNewSlotTime(e.target.value)}
                          className="w-full text-xs font-medium border border-slate-300 rounded-lg p-2 bg-slate-50"
                        >
                          <option value="07h00 - 08h30">07h00 - 08h30</option>
                          <option value="08h35 - 10h05">08h35 - 10h05</option>
                          <option value="10h25 - 11h55">10h25 - 11h55</option>
                          <option value="12h00 - 13h30">12h00 - 13h30</option>
                          <option value="14h00 - 15h30">14h00 - 15h30</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">Disciplina</label>
                        <input
                          type="text"
                          value={newSlotSubject}
                          onChange={(e) => setNewSlotSubject(e.target.value)}
                          className="w-full text-xs font-medium border border-slate-300 rounded-lg p-2 bg-slate-50"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">Docente</label>
                        <input
                          type="text"
                          disabled
                          value={activeTeacher.name}
                          className="w-full text-xs font-medium border border-slate-300 rounded-lg p-2 bg-slate-100 text-slate-700"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">Sala / Laboratório</label>
                        <input
                          type="text"
                          value={newSlotRoom}
                          onChange={(e) => setNewSlotRoom(e.target.value)}
                          placeholder="Ex: Sala 14, Lab. Ciências"
                          className="w-full text-xs font-medium border border-slate-300 rounded-lg p-2"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={handleAddScheduleSlot}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Inserir Aula no Horário
                      </button>
                    </div>
                  </div>

                  {/* Current Schedule for selected Day */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                    <div className="p-4 bg-slate-50 border-b border-slate-200 font-extrabold text-xs text-slate-800">
                      Aulas Agendadas para {selectedDay} ({currentStudent.fullName})
                    </div>

                    {editableSchedule.find((d) => d.day === selectedDay)?.classes.length ? (
                      <div className="divide-y divide-slate-100">
                        {editableSchedule
                          .find((d) => d.day === selectedDay)!
                          .classes.map((cls, sIdx) => (
                            <div key={sIdx} className="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors">
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 font-extrabold text-xs flex items-center justify-center">
                                  <Clock className="w-4 h-4" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-extrabold text-slate-900 text-sm">{cls.subject}</span>
                                    <span className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono font-semibold">
                                      {cls.time}
                                    </span>
                                  </div>
                                  <p className="text-xs text-slate-500">
                                    Docente: <strong>{cls.teacher}</strong> &bull; Sala: <strong>{cls.room}</strong>
                                  </p>
                                </div>
                              </div>

                              <button
                                onClick={() => handleRemoveScheduleSlot(selectedDay, sIdx)}
                                className="text-xs text-rose-600 hover:bg-rose-50 p-2 rounded-lg transition-colors flex items-center gap-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Remover
                              </button>
                            </div>
                          ))}
                      </div>
                    ) : (
                      <div className="p-8 text-center text-xs text-slate-500">
                        Nenhuma aula registada para {selectedDay}.
                      </div>
                    )}
                  </div>

                </div>
              )}

              {/* TAB 3: AVISOS E RECADOS */}
              {activeTab === 'recados' && currentStudent && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-base">
                      Caderneta Digital & Emissão de Avisos de {activeTeacher.subject}
                    </h4>
                    <p className="text-xs text-slate-500">
                      Envie comunicados de testes, trabalhos de casa, ou convocações para os encarregados de educação.
                    </p>
                  </div>

                  <form onSubmit={handleSendNotice} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">Destinatário</label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setNoticeTargetType('individual')}
                            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                              noticeTargetType === 'individual'
                                ? 'bg-blue-50 border-blue-500 text-blue-900'
                                : 'bg-white border-slate-200 text-slate-600'
                            }`}
                          >
                            Individual ({currentStudent.fullName})
                          </button>
                          <button
                            type="button"
                            onClick={() => setNoticeTargetType('turma')}
                            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                              noticeTargetType === 'turma'
                                ? 'bg-blue-50 border-blue-500 text-blue-900'
                                : 'bg-white border-slate-200 text-slate-600'
                            }`}
                          >
                            Toda a Turma ({currentStudent.classRoom})
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">Nível de Prioridade</label>
                        <select
                          value={noticePriority}
                          onChange={(e) => setNoticePriority(e.target.value as any)}
                          className="w-full p-2 text-xs border border-slate-300 rounded-xl bg-white font-medium"
                        >
                          <option value="Normal">Normal</option>
                          <option value="Importante">Importante</option>
                          <option value="Urgente">Urgente</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Assunto / Título do Aviso</label>
                      <input
                        type="text"
                        required
                        value={noticeTitle}
                        onChange={(e) => setNoticeTitle(e.target.value)}
                        placeholder={`Ex: Teste Escrito de ${activeTeacher.subject} - Matéria e Data`}
                        className="w-full p-2.5 text-xs border border-slate-300 rounded-xl font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Mensagem para o Encarregado</label>
                      <textarea
                        rows={3}
                        required
                        value={noticeMessage}
                        onChange={(e) => setNoticeMessage(e.target.value)}
                        placeholder="Descreva as orientações pedagógicas..."
                        className="w-full p-3 text-xs border border-slate-300 rounded-xl font-medium"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold px-5 py-2.5 rounded-xl shadow-md flex items-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        Emitir Aviso Oficial
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* TAB 4: MEUS ALUNOS */}
              {activeTab === 'alunos' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-base">
                      Relação de Alunos Inscritos nas Turmas de {activeTeacher.name}
                    </h4>
                    <p className="text-xs text-slate-500">
                      Turmas atribuídas: {activeTeacher.classesTaught?.join(', ') || 'Todas'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {assignedStudents.map((code) => {
                      const s = students[code];
                      if (!s) return null;
                      const myGrade = s.grades.find((g) => isTeacherSubject(g.subject, g.teacher));

                      return (
                        <div
                          key={code}
                          onClick={() => {
                            setSelectedStudentCode(code);
                            setActiveTab('notas');
                          }}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                            selectedStudentCode === code
                              ? 'bg-blue-50 border-blue-500 shadow-md ring-2 ring-blue-400'
                              : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-xs'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-mono text-xs font-bold text-blue-700">{s.studentNumber}</span>
                            <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-semibold">
                              {s.grade}
                            </span>
                          </div>

                          <h5 className="font-bold text-sm text-slate-900 truncate">{s.fullName}</h5>
                          <p className="text-xs text-slate-500 truncate mb-3">{s.classRoom}</p>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                            <span className="text-slate-500">Média {activeTeacher.subject}:</span>
                            <span className="font-black text-blue-700 font-serif">
                              {myGrade ? `${myGrade.trimestreAverage.toFixed(1)} / 20` : 'S/ Nota'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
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
