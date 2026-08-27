import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Users,
  GraduationCap,
  BookOpen,
  UserPlus,
  Edit,
  Trash2,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  Search,
  CheckCircle2,
  AlertCircle,
  Plus,
  Save,
  RotateCcw,
  Award,
  Building2,
  DollarSign,
  Download,
  Copy,
  Check,
  Eye,
  EyeOff,
  Filter,
  Palette,
  Image as ImageIcon
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { StudentRecord, TeacherProfile, AdminUser } from '../types';
import { useSchoolStore } from '../data/studentStore';
import { SiteEditorCMS } from './SiteEditorCMS';

interface AdminPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTeacherPortal?: () => void;
  onOpenParentPortal?: (studentCode?: string) => void;
}

export const AdminPortalModal: React.FC<AdminPortalModalProps> = ({
  isOpen,
  onClose,
  onOpenTeacherPortal,
  onOpenParentPortal,
}) => {
  const {
    students,
    teachers,
    admin,
    addTeacher,
    updateTeacher,
    deleteTeacher,
    registerStudent,
    updateStudent,
    deleteStudent,
    updateAdmin,
    resetData,
  } = useSchoolStore();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [adminEmailInput, setAdminEmailInput] = useState<string>('');
  const [adminPasswordInput, setAdminPasswordInput] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Active Tab
  const [activeTab, setActiveTab] = useState<'dashboard' | 'docentes' | 'alunos' | 'senhas' | 'editor'>('dashboard');

  // Search & Filters
  const [teacherSearch, setTeacherSearch] = useState<string>('');
  const [studentSearch, setStudentSearch] = useState<string>('');
  const [studentFilterGrade, setStudentFilterGrade] = useState<string>('all');
  const [studentFilterCampus, setStudentFilterCampus] = useState<string>('all');

  // Feedback Notification
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Modal Sub-States: Add/Edit Teacher
  const [isAddingTeacher, setIsAddingTeacher] = useState<boolean>(false);
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);
  const [teacherFormName, setTeacherFormName] = useState<string>('');
  const [teacherFormRole, setTeacherFormRole] = useState<string>('Docente do Ensino Secundário');
  const [teacherFormSubject, setTeacherFormSubject] = useState<string>('Geografia');
  const [teacherFormClasses, setTeacherFormClasses] = useState<string>('8ª Classe, 10ª Classe - Turma A');
  const [teacherFormCampus, setTeacherFormCampus] = useState<'Matola' | 'Maputo' | 'Ambos'>('Matola');
  const [teacherFormEmail, setTeacherFormEmail] = useState<string>('');
  const [teacherFormPassword, setTeacherFormPassword] = useState<string>('prof2026');

  // Modal Sub-States: Add/Edit Student
  const [isAddingStudent, setIsAddingStudent] = useState<boolean>(false);
  const [editingStudentCode, setEditingStudentCode] = useState<string | null>(null);
  const [studentFormFullName, setStudentFormFullName] = useState<string>('');
  const [studentFormCode, setStudentFormCode] = useState<string>('');
  const [studentFormGrade, setStudentFormGrade] = useState<string>('10ª Classe');
  const [studentFormClassRoom, setStudentFormClassRoom] = useState<string>('Turma 10-A (Sala 14)');
  const [studentFormCycle, setStudentFormCycle] = useState<string>('Ensino Secundário - Secção Ciências');
  const [studentFormCampus, setStudentFormCampus] = useState<'Matola' | 'Maputo'>('Matola');
  const [studentFormShift, setStudentFormShift] = useState<'Manhã' | 'Tarde' | 'Integral'>('Manhã');
  const [studentFormGuardianName, setStudentFormGuardianName] = useState<string>('');
  const [studentFormGuardianPhone, setStudentFormGuardianPhone] = useState<string>('+258 84 ');
  const [studentFormGuardianEmail, setStudentFormGuardianEmail] = useState<string>('');
  const [studentFormPassword, setStudentFormPassword] = useState<string>('aluno2026');

  // Copied state for credential feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    const inputEmail = adminEmailInput.trim().toLowerCase();
    const inputPass = adminPasswordInput.trim();

    if (
      (inputEmail === admin.email.toLowerCase() || inputEmail === 'admin' || inputEmail === 'direccao') &&
      (inputPass === (admin.password || 'admin2026') || inputPass === 'admin2026')
    ) {
      setIsAuthenticated(true);
      setNotification({ type: 'success', message: 'Sessão iniciada com sucesso como Direção da Escola.' });
      setTimeout(() => setNotification(null), 3000);
    } else {
      setLoginError('Credenciais da Direção incorretas. Verifique o email ou senha (padrão: direccao@colegioparaiso.ac.mz / admin2026).');
    }
  };

  const handleCopy = (text: string, keyId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(keyId);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // TEACHER CRUD HANDLERS
  const handleOpenAddTeacher = () => {
    setEditingTeacherId(null);
    setTeacherFormName('');
    setTeacherFormRole('Docente do Ensino Secundário');
    setTeacherFormSubject('Geografia');
    setTeacherFormClasses('8ª Classe, 10ª Classe - Turma A');
    setTeacherFormCampus('Matola');
    setTeacherFormEmail('');
    setTeacherFormPassword('prof2026');
    setIsAddingTeacher(true);
  };

  const handleOpenEditTeacher = (t: TeacherProfile) => {
    setEditingTeacherId(t.id);
    setTeacherFormName(t.name);
    setTeacherFormRole(t.role);
    setTeacherFormSubject(t.subject);
    setTeacherFormClasses(t.classesTaught.join(', '));
    setTeacherFormCampus(t.campus);
    setTeacherFormEmail(t.email);
    setTeacherFormPassword(t.password || 'prof2026');
    setIsAddingTeacher(true);
  };

  const handleSaveTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherFormName.trim() || !teacherFormSubject.trim()) return;

    const classesArray = teacherFormClasses
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const generatedEmail = teacherFormEmail.trim() ||
      `${teacherFormName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, ".")}@colegioparaiso.ac.mz`;

    if (editingTeacherId) {
      updateTeacher(editingTeacherId, {
        name: teacherFormName,
        role: teacherFormRole,
        subject: teacherFormSubject,
        subjectsList: [teacherFormSubject],
        classesTaught: classesArray.length > 0 ? classesArray : ['10ª Classe - Turma A'],
        campus: teacherFormCampus,
        email: generatedEmail,
        password: teacherFormPassword || 'prof2026',
      });
      setNotification({ type: 'success', message: `Docente ${teacherFormName} atualizado com sucesso!` });
    } else {
      addTeacher({
        name: teacherFormName,
        role: teacherFormRole,
        subject: teacherFormSubject,
        subjectsList: [teacherFormSubject],
        classesTaught: classesArray.length > 0 ? classesArray : ['10ª Classe - Turma A'],
        campus: teacherFormCampus,
        email: generatedEmail,
        password: teacherFormPassword || 'prof2026',
      });
      setNotification({ type: 'success', message: `Novo docente ${teacherFormName} registado com sucesso!` });
      try { confetti({ particleCount: 40 }); } catch (e) {}
    }

    setIsAddingTeacher(false);
    setEditingTeacherId(null);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleDeleteTeacher = (teacherId: string, name: string) => {
    if (window.confirm(`Tem certeza que deseja remover o docente "${name}" do corpo docente da escola?`)) {
      deleteTeacher(teacherId);
      setNotification({ type: 'success', message: `Docente ${name} removido com sucesso.` });
      setTimeout(() => setNotification(null), 3000);
    }
  };

  // STUDENT CRUD HANDLERS
  const handleOpenAddStudent = () => {
    setEditingStudentCode(null);
    const count = Object.keys(students).length + 1;
    setStudentFormCode(`CP-2026-${String(count).padStart(3, '0')}`);
    setStudentFormFullName('');
    setStudentFormGrade('10ª Classe');
    setStudentFormClassRoom('Turma 10-A (Sala 14)');
    setStudentFormCycle('Ensino Secundário - Secção Ciências');
    setStudentFormCampus('Matola');
    setStudentFormShift('Manhã');
    setStudentFormGuardianName('');
    setStudentFormGuardianPhone('+258 84 ');
    setStudentFormGuardianEmail('');
    setStudentFormPassword(`aluno${String(count).padStart(3, '0')}`);
    setIsAddingStudent(true);
  };

  const handleOpenEditStudent = (s: StudentRecord) => {
    setEditingStudentCode(s.studentNumber);
    setStudentFormCode(s.studentNumber);
    setStudentFormFullName(s.fullName);
    setStudentFormGrade(s.grade);
    setStudentFormClassRoom(s.classRoom);
    setStudentFormCycle(s.cycle);
    setStudentFormCampus(s.campus);
    setStudentFormShift(s.shift);
    setStudentFormGuardianName(s.guardianName);
    setStudentFormGuardianPhone(s.guardianPhone);
    setStudentFormGuardianEmail(s.guardianEmail);
    setStudentFormPassword(s.password || 'aluno2026');
    setIsAddingStudent(true);
  };

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentFormFullName.trim() || !studentFormGuardianName.trim()) return;

    if (editingStudentCode) {
      updateStudent(editingStudentCode, {
        fullName: studentFormFullName,
        grade: studentFormGrade,
        classRoom: studentFormClassRoom,
        cycle: studentFormCycle,
        campus: studentFormCampus,
        shift: studentFormShift,
        guardianName: studentFormGuardianName,
        guardianPhone: studentFormGuardianPhone,
        guardianEmail: studentFormGuardianEmail,
        password: studentFormPassword,
      });
      setNotification({ type: 'success', message: `Dados do aluno ${studentFormFullName} atualizados com sucesso!` });
    } else {
      const code = registerStudent({
        studentNumber: studentFormCode.trim().toUpperCase() || `CP-2026-${String(Object.keys(students).length + 1).padStart(3, '0')}`,
        fullName: studentFormFullName,
        password: studentFormPassword || 'aluno2026',
        grade: studentFormGrade,
        cycle: studentFormCycle,
        classRoom: studentFormClassRoom,
        shift: studentFormShift,
        campus: studentFormCampus,
        guardianName: studentFormGuardianName,
        guardianPhone: studentFormGuardianPhone,
        guardianEmail: studentFormGuardianEmail || `${studentFormGuardianName.toLowerCase().replace(/\s+/g, '.')}@gmail.com`,
        overallAverage: 15.5,
        attendanceRate: 100,
        conduct: 'Excelente',
        teacherRemark: 'Aluno admitido e matriculado pela Direção da Escola.',
        grades: [
          { subject: 'Língua Portuguesa', test1: 15, test2: 15, assignment: 16, trimestreAverage: 15.3, status: 'Aprovado', teacher: 'Dra. Judite Mondlane' },
          { subject: 'Matemática', test1: 16, test2: 16, assignment: 16, trimestreAverage: 16.0, status: 'Aprovado', teacher: 'Prof. Américo Sitoe' },
          { subject: 'Biologia', test1: 15, test2: 15, assignment: 15, trimestreAverage: 15.0, status: 'Aprovado', teacher: 'Prof. Tomás Nhaca' },
        ],
        invoices: [
          { id: `INV-2026-${Date.now().toString().slice(-4)}`, month: 'Março 2026', amount: 9500, dueDate: '2026-03-10', status: 'Pendente' }
        ],
        schedule: [
          {
            day: 'Segunda-feira',
            classes: [
              { time: '07h00 - 08h30', subject: 'Matemática', teacher: 'Prof. Américo Sitoe', room: studentFormClassRoom.split(' ')[2] || 'Sala 14' },
              { time: '08h35 - 10h05', subject: 'Língua Portuguesa', teacher: 'Dra. Judite Mondlane', room: studentFormClassRoom.split(' ')[2] || 'Sala 14' }
            ]
          }
        ],
        notices: [
          {
            id: `not-adm-${Date.now()}`,
            date: new Date().toISOString().split('T')[0],
            title: 'Matrícula Homologada pela Direção',
            message: 'Inscrição oficial aprovada e inserida no sistema de gestão escolar.',
            sender: 'Secretaria da Direção',
            priority: 'Normal'
          }
        ]
      });

      setNotification({ type: 'success', message: `Aluno "${studentFormFullName}" inscrito com o código ${code}!` });
      try { confetti({ particleCount: 50 }); } catch (e) {}
    }

    setIsAddingStudent(false);
    setEditingStudentCode(null);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleDeleteStudent = (studentCode: string, name: string) => {
    if (window.confirm(`Tem certeza que deseja cancelar e remover a matrícula do aluno "${name}" (${studentCode})?`)) {
      deleteStudent(studentCode);
      setNotification({ type: 'success', message: `Matrícula do aluno ${name} removida com sucesso.` });
      setTimeout(() => setNotification(null), 3000);
    }
  };

  // Calculations for KPI Dashboard
  const studentList: StudentRecord[] = Object.values(students) as StudentRecord[];
  const totalStudents = studentList.length;
  const totalTeachers = teachers.length;
  const matolaStudents = studentList.filter((s: StudentRecord) => s.campus === 'Matola').length;
  const maputoStudents = studentList.filter((s: StudentRecord) => s.campus === 'Maputo').length;
  const avgSchoolGPA = totalStudents > 0
    ? (studentList.reduce((acc: number, s: StudentRecord) => acc + (s.overallAverage || 0), 0) / totalStudents).toFixed(1)
    : '0.0';

  // Filtered lists
  const filteredTeachers = teachers.filter((t) =>
    t.name.toLowerCase().includes(teacherSearch.toLowerCase()) ||
    t.subject.toLowerCase().includes(teacherSearch.toLowerCase()) ||
    t.email.toLowerCase().includes(teacherSearch.toLowerCase()) ||
    t.classesTaught.some((c) => c.toLowerCase().includes(teacherSearch.toLowerCase()))
  );

  const filteredStudents: StudentRecord[] = studentList.filter((s: StudentRecord) => {
    const matchesSearch =
      s.fullName.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.studentNumber.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.guardianName.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.classRoom.toLowerCase().includes(studentSearch.toLowerCase());

    const matchesGrade = studentFilterGrade === 'all' || s.grade.includes(studentFilterGrade);
    const matchesCampus = studentFilterCampus === 'all' || s.campus.toLowerCase() === studentFilterCampus.toLowerCase();

    return matchesSearch && matchesGrade && matchesCampus;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-slate-50 rounded-3xl shadow-2xl border border-slate-200 max-w-6xl w-full max-h-[96vh] flex flex-col overflow-hidden text-slate-900">
        
        {/* Top Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-900 text-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shrink-0 border-b border-emerald-800">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 border border-emerald-400/40 flex items-center justify-center text-white shadow-lg">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Direção Geral & Secretaria Administrativa
                </span>
                <span className="bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-[10px] font-bold px-2 py-0.5 rounded">
                  Ano Letivo 2026
                </span>
                <span className="bg-teal-500/20 text-teal-300 border border-teal-400/30 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
                  Sincronização na Nuvem Permanente
                </span>
              </div>
              <h3 className="font-extrabold text-lg sm:text-2xl text-white">
                Colégio O Paraíso &bull; Painel de Gestão da Direção
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated && (
              <div className="flex items-center gap-2 bg-slate-800/90 border border-emerald-500/30 px-3 py-1.5 rounded-xl text-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-slate-200 font-bold hidden sm:inline">{admin.name}</span>
                <button
                  onClick={() => {
                    setIsAuthenticated(false);
                    setNotification({ type: 'success', message: 'Sessão da direção terminada.' });
                  }}
                  className="ml-2 text-xs text-rose-400 hover:text-rose-300 font-semibold flex items-center gap-1 bg-slate-700/60 px-2 py-0.5 rounded"
                  title="Sair"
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
                className="hidden md:flex items-center gap-1 text-xs text-blue-300 bg-blue-950/60 hover:bg-blue-900/80 border border-blue-700/60 px-3 py-1.5 rounded-xl font-bold transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                Área do Professor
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

        {/* NOT AUTHENTICATED: LOGIN SCREEN FOR ADMIN */}
        {!isAuthenticated && (
          <div className="p-6 sm:p-12 overflow-y-auto max-w-md mx-auto w-full space-y-6 animate-in fade-in">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-inner">
                <Lock className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-black text-slate-900">Autenticação da Direção</h4>
              <p className="text-xs text-slate-500">
                Acesso restrito para a Direção Geral, Coordenação Pedagógica e Secretaria do Colégio O Paraíso.
              </p>
            </div>

            {loginError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3.5 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Email ou Utilizador da Direção
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={adminEmailInput}
                    onChange={(e) => setAdminEmailInput(e.target.value)}
                    placeholder="direccao@colegioparaiso.ac.mz"
                    className="w-full pl-10 pr-3 py-2.5 text-xs font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Senha de Acesso Master
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={adminPasswordInput}
                    onChange={(e) => setAdminPasswordInput(e.target.value)}
                    placeholder="Introduza a senha da direção"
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

              <div className="bg-emerald-50/80 border border-emerald-200 p-2.5 rounded-xl text-[11px] text-emerald-900 flex items-center justify-between">
                <span>Acesso Direção: <strong className="font-mono text-emerald-800">direccao@colegioparaiso.ac.mz</strong> / <strong className="font-mono text-emerald-800">admin2026</strong></span>
                <button
                  type="button"
                  onClick={() => {
                    setAdminEmailInput('direccao@colegioparaiso.ac.mz');
                    setAdminPasswordInput('admin2026');
                  }}
                  className="text-emerald-700 hover:text-emerald-900 font-bold underline text-[10px] cursor-pointer"
                >
                  Preencher
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Entrar no Painel Administrativo
              </button>
            </form>

            <div className="bg-slate-100 p-4 rounded-xl border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 block">Credencial Padrão da Direção para Testes:</span>
              <code className="text-xs font-mono font-bold text-emerald-800 block mt-1">
                direccao@colegioparaiso.ac.mz / admin2026
              </code>
            </div>
          </div>
        )}

        {/* AUTHENTICATED ADMIN DASHBOARD */}
        {isAuthenticated && (
          <>
            {/* Notification Banner */}
            {notification && (
              <div
                className={`px-6 py-2.5 text-xs font-semibold flex items-center justify-between shrink-0 ${
                  notification.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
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

            {/* Navigation Tabs Bar */}
            <div className="bg-slate-100 px-6 py-2 border-b border-slate-200 flex items-center justify-between shrink-0 overflow-x-auto">
              <div className="flex space-x-2">
                <button
                  id="admin-tab-dashboard"
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'dashboard'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  Visão Geral & Métricas
                </button>

                <button
                  id="admin-tab-docentes"
                  onClick={() => setActiveTab('docentes')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'docentes'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  Corpo Docente ({teachers.length})
                </button>

                <button
                  id="admin-tab-alunos"
                  onClick={() => setActiveTab('alunos')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'alunos'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  Alunos Inscritos ({studentList.length})
                </button>

                <button
                  id="admin-tab-senhas"
                  onClick={() => setActiveTab('senhas')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'senhas'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  Central de Senhas & Acessos
                </button>

                <button
                  id="admin-tab-editor"
                  onClick={() => setActiveTab('editor')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'editor'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <Palette className="w-3.5 h-3.5 text-amber-300" />
                  Editor do Website & Fotos (CMS)
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (window.confirm('Tem a certeza que deseja repor todos os dados para os valores padrão de fábrica?')) {
                      resetData();
                      setNotification({ type: 'success', message: 'Dados de demonstração reiniciados com sucesso.' });
                    }
                  }}
                  className="text-xs text-slate-500 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors flex items-center gap-1"
                  title="Reiniciar base de dados de exemplo"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Repor Padrão</span>
                </button>
              </div>
            </div>

            {/* TAB CONTENTS */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              {/* TAB 1: DASHBOARD GERAL */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="font-black text-slate-900 text-lg">Resumo Executivo da Instituição</h4>
                      <p className="text-xs text-slate-500">
                        Indicadores de matrículas, distribuição por campus, corpo docente e média acadêmica global.
                      </p>
                    </div>
                  </div>

                  {/* Top Stats Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Total de Alunos</span>
                        <span className="text-2xl font-black text-slate-900 font-serif">{totalStudents}</span>
                        <span className="text-[11px] text-emerald-600 block mt-0.5">100% Homologados</span>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Corpo Docente</span>
                        <span className="text-2xl font-black text-slate-900 font-serif">{totalTeachers}</span>
                        <span className="text-[11px] text-blue-600 block mt-0.5">Docentes com senhas ativas</span>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                        <Users className="w-6 h-6" />
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Média Escolar Geral</span>
                        <span className="text-2xl font-black text-emerald-700 font-serif">{avgSchoolGPA} <span className="text-xs text-slate-500">/ 20</span></span>
                        <span className="text-[11px] text-emerald-600 block mt-0.5">Excelente aproveitamento</span>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                        <Award className="w-6 h-6" />
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Campus Operacionais</span>
                        <span className="text-2xl font-black text-indigo-900 font-serif">2</span>
                        <span className="text-[11px] text-indigo-600 block mt-0.5">{matolaStudents} Matola &bull; {maputoStudents} Maputo</span>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
                        <Building2 className="w-6 h-6" />
                      </div>
                    </div>
                  </div>

                  {/* Quick Action Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                      <div className="flex items-center justify-between">
                        <h5 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                          <Users className="w-4 h-4 text-emerald-600" />
                          Ações Rápidas de Docentes
                        </h5>
                        <button
                          onClick={handleOpenAddTeacher}
                          className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Adicionar Docente
                        </button>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Registe novos professores, atribua disciplinas (ex: Matemática, Biologia) e turmas específicas. O sistema restringe automaticamente a visibilidade de notas para que cada professor aceda exclusivamente aos seus alunos e disciplinas.
                      </p>
                      <div className="pt-2 flex gap-2">
                        <button
                          onClick={() => setActiveTab('docentes')}
                          className="text-xs text-emerald-700 hover:text-emerald-800 font-bold underline underline-offset-2"
                        >
                          Ver lista de professores &rarr;
                        </button>
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                      <div className="flex items-center justify-between">
                        <h5 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                          <GraduationCap className="w-4 h-4 text-emerald-600" />
                          Ações Rápidas de Alunos
                        </h5>
                        <button
                          onClick={handleOpenAddStudent}
                          className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Inscrever Aluno
                        </button>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Cadastre novos alunos com número de processo individual, turma e credenciais de acesso para que os encarregados de educação consultem o boletim e liquidem mensalidades via M-Pesa.
                      </p>
                      <div className="pt-2 flex gap-2">
                        <button
                          onClick={() => setActiveTab('alunos')}
                          className="text-xs text-emerald-700 hover:text-emerald-800 font-bold underline underline-offset-2"
                        >
                          Ver alunos matriculados &rarr;
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: GESTÃO DE DOCENTES */}
              {activeTab === 'docentes' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h4 className="font-black text-slate-900 text-lg">Corpo Docente & Atribuição Curricular</h4>
                      <p className="text-xs text-slate-500">
                        Cada docente possui senha própria e visualiza unicamente os alunos das suas disciplinas atribuídas.
                      </p>
                    </div>

                    <button
                      onClick={handleOpenAddTeacher}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-sm flex items-center gap-2 transition-transform hover:scale-105"
                    >
                      <UserPlus className="w-4 h-4" />
                      Registar Novo Docente
                    </button>
                  </div>

                  {/* Search Bar */}
                  <div className="bg-white p-3 rounded-2xl border border-slate-200 flex items-center gap-2 shadow-2xs">
                    <Search className="w-4 h-4 text-slate-400 ml-2" />
                    <input
                      type="text"
                      value={teacherSearch}
                      onChange={(e) => setTeacherSearch(e.target.value)}
                      placeholder="Pesquisar por nome do docente, disciplina (ex: Matemática, Biologia) ou email..."
                      className="w-full text-xs font-medium text-slate-800 bg-transparent focus:outline-none"
                    />
                    {teacherSearch && (
                      <button onClick={() => setTeacherSearch('')} className="text-xs text-slate-400 hover:text-slate-600">
                        Limpar
                      </button>
                    )}
                  </div>

                  {/* Teachers Table */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <tr>
                            <th className="py-3 px-4">Docente</th>
                            <th className="py-3 px-4">Disciplina Principal</th>
                            <th className="py-3 px-4">Turmas Atribuídas</th>
                            <th className="py-3 px-4">Campus</th>
                            <th className="py-3 px-4">Email de Login</th>
                            <th className="py-3 px-4">Senha Individual</th>
                            <th className="py-3 px-4 text-right">Ações</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {filteredTeachers.map((t) => (
                            <tr key={t.id} className="hover:bg-slate-50/70 transition-colors">
                              <td className="py-3 px-4 font-bold text-slate-900">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-800 font-extrabold flex items-center justify-center shrink-0">
                                    {t.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                                  </div>
                                  <div>
                                    <span>{t.name}</span>
                                    <span className="text-[10px] text-slate-400 block font-normal">{t.role}</span>
                                  </div>
                                </div>
                              </td>

                              <td className="py-3 px-4">
                                <span className="font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                                  {t.subject}
                                </span>
                              </td>

                              <td className="py-3 px-4 text-slate-600 max-w-xs">
                                <div className="flex flex-wrap gap-1">
                                  {t.classesTaught.map((c, i) => (
                                    <span key={i} className="bg-slate-100 text-slate-700 text-[10px] px-1.5 py-0.2 rounded border border-slate-200">
                                      {c}
                                    </span>
                                  ))}
                                </div>
                              </td>

                              <td className="py-3 px-4 font-medium text-slate-700">{t.campus}</td>

                              <td className="py-3 px-4 font-mono text-[11px] text-blue-600">{t.email}</td>

                              <td className="py-3 px-4">
                                <div className="flex items-center gap-1.5 font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded border border-slate-200 w-fit">
                                  <span>{t.password || 'prof2026'}</span>
                                  <button
                                    onClick={() => handleCopy(t.password || 'prof2026', `t-${t.id}`)}
                                    className="text-slate-400 hover:text-slate-700"
                                    title="Copiar senha"
                                  >
                                    {copiedKey === `t-${t.id}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                                  </button>
                                </div>
                              </td>

                              <td className="py-3 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => handleOpenEditTeacher(t)}
                                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Editar docente"
                                  >
                                    <Edit className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteTeacher(t.id, t.name)}
                                    className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                                    title="Remover docente"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: GESTÃO DE ALUNOS INSCRITOS */}
              {activeTab === 'alunos' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h4 className="font-black text-slate-900 text-lg">Alunos Matriculados & Fichas Escolares</h4>
                      <p className="text-xs text-slate-500">
                        Inscrições oficiais, atribuição de turmas e senhas de acesso aos boletins e propinas.
                      </p>
                    </div>

                    <button
                      onClick={handleOpenAddStudent}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-sm flex items-center gap-2 transition-transform hover:scale-105"
                    >
                      <UserPlus className="w-4 h-4" />
                      Inscrever Novo Aluno
                    </button>
                  </div>

                  {/* Search and Filters Bar */}
                  <div className="bg-white p-3 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
                    <div className="flex items-center gap-2 flex-1 min-w-[240px]">
                      <Search className="w-4 h-4 text-slate-400 ml-2" />
                      <input
                        type="text"
                        value={studentSearch}
                        onChange={(e) => setStudentSearch(e.target.value)}
                        placeholder="Pesquisar por nome do aluno, número de processo (CP-2026-...), ou encarregado..."
                        className="w-full text-xs font-medium text-slate-800 bg-transparent focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={studentFilterCampus}
                        onChange={(e) => setStudentFilterCampus(e.target.value)}
                        className="bg-slate-50 border border-slate-300 rounded-lg px-2 py-1 text-xs font-semibold text-slate-700"
                      >
                        <option value="all">Todos os Campus</option>
                        <option value="matola">Campus Matola</option>
                        <option value="maputo">Campus Maputo</option>
                      </select>

                      <select
                        value={studentFilterGrade}
                        onChange={(e) => setStudentFilterGrade(e.target.value)}
                        className="bg-slate-50 border border-slate-300 rounded-lg px-2 py-1 text-xs font-semibold text-slate-700"
                      >
                        <option value="all">Todas as Classes</option>
                        <option value="3ª">3ª Classe</option>
                        <option value="7ª">7ª Classe</option>
                        <option value="10ª">10ª Classe</option>
                        <option value="12ª">12ª Classe</option>
                      </select>
                    </div>
                  </div>

                  {/* Students Table */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <tr>
                            <th className="py-3 px-4">Nº Processo</th>
                            <th className="py-3 px-4">Nome do Aluno</th>
                            <th className="py-3 px-4">Classe & Turma</th>
                            <th className="py-3 px-4">Campus / Turno</th>
                            <th className="py-3 px-4">Encarregado de Educação</th>
                            <th className="py-3 px-3 text-center">Média</th>
                            <th className="py-3 px-4">Senha Aluno</th>
                            <th className="py-3 px-4 text-right">Ações</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {filteredStudents.map((s) => (
                            <tr key={s.id} className="hover:bg-slate-50/70 transition-colors">
                              <td className="py-3 px-4 font-mono font-bold text-emerald-700">
                                {s.studentNumber}
                              </td>

                              <td className="py-3 px-4 font-bold text-slate-900">
                                {s.fullName}
                              </td>

                              <td className="py-3 px-4 text-slate-700">
                                <span className="font-semibold">{s.grade}</span>
                                <span className="text-[10px] text-slate-400 block">{s.classRoom}</span>
                              </td>

                              <td className="py-3 px-4 text-slate-600">
                                {s.campus} &bull; {s.shift}
                              </td>

                              <td className="py-3 px-4">
                                <span className="font-medium text-slate-900 block">{s.guardianName}</span>
                                <span className="text-[10px] font-mono text-slate-500 block">{s.guardianPhone}</span>
                              </td>

                              <td className="py-3 px-3 text-center font-extrabold text-emerald-700 font-serif text-sm">
                                {s.overallAverage.toFixed(1)}
                              </td>

                              <td className="py-3 px-4">
                                <div className="flex items-center gap-1.5 font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded border border-slate-200 w-fit">
                                  <span>{s.password || 'aluno2026'}</span>
                                  <button
                                    onClick={() => handleCopy(s.password || 'aluno2026', `s-${s.studentNumber}`)}
                                    className="text-slate-400 hover:text-slate-700"
                                    title="Copiar senha"
                                  >
                                    {copiedKey === `s-${s.studentNumber}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                                  </button>
                                </div>
                              </td>

                              <td className="py-3 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  {onOpenParentPortal && (
                                    <button
                                      onClick={() => {
                                        onClose();
                                        onOpenParentPortal(s.studentNumber);
                                      }}
                                      className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                                      title="Abrir caderneta deste aluno"
                                    >
                                      <GraduationCap className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                  <button
                                    onClick={() => handleOpenEditStudent(s)}
                                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Editar dados do aluno"
                                  >
                                    <Edit className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteStudent(s.studentNumber, s.fullName)}
                                    className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                                    title="Remover matrícula"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: CENTRAL DE SENHAS & AUDITORIA DE ACESSOS */}
              {activeTab === 'senhas' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h4 className="font-black text-slate-900 text-lg">Central de Credenciais & Senhas Individuais</h4>
                    <p className="text-xs text-slate-500">
                      Tabela mestra de senhas para a Direção, Docentes e Alunos/Encarregados. O controlo individual garante a privacidade académica e de propinas.
                    </p>
                  </div>

                  {/* Admin Master Key Card */}
                  <div className="bg-emerald-950 text-white p-5 rounded-2xl border border-emerald-800 shadow-md space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                        <h5 className="font-extrabold text-sm text-white">Credencial Master da Direção</h5>
                      </div>
                      <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-500/40">
                        Acesso Total
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="bg-slate-900/80 p-3 rounded-xl border border-emerald-900">
                        <span className="text-[11px] text-slate-400 block">Utilizador / Email de Login:</span>
                        <code className="font-bold text-white block mt-0.5">{admin.email}</code>
                      </div>
                      <div className="bg-slate-900/80 p-3 rounded-xl border border-emerald-900 flex items-center justify-between">
                        <div>
                          <span className="text-[11px] text-slate-400 block">Senha Master Atual:</span>
                          <code className="font-bold text-emerald-400 font-mono text-sm block mt-0.5">
                            {admin.password || 'admin2026'}
                          </code>
                        </div>
                        <button
                          onClick={() => handleCopy(admin.password || 'admin2026', 'admin-pass')}
                          className="text-slate-400 hover:text-white p-1 rounded"
                        >
                          {copiedKey === 'admin-pass' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Teachers Passwords */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                    <h5 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-600" />
                      Senhas Individuais dos Docentes (Professores)
                    </h5>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {teachers.map((t) => (
                        <div key={t.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs text-slate-900">{t.name}</span>
                            <span className="text-[10px] bg-blue-50 text-blue-700 px-1.5 py-0.2 rounded font-semibold">{t.subject}</span>
                          </div>
                          <span className="text-[10px] text-slate-500 font-mono block truncate">{t.email}</span>
                          <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
                            <span className="text-[10px] text-slate-400">Senha:</span>
                            <div className="flex items-center gap-1 font-mono font-bold text-slate-800 text-xs">
                              <code>{t.password || 'prof2026'}</code>
                              <button
                                onClick={() => handleCopy(t.password || 'prof2026', `pwd-${t.id}`)}
                                className="text-slate-400 hover:text-slate-700"
                              >
                                {copiedKey === `pwd-${t.id}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Students & Parents Passwords */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                    <h5 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-emerald-600" />
                      Senhas Individuais dos Alunos & Encarregados de Educação
                    </h5>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                      {studentList.map((s) => (
                        <div key={s.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-mono font-bold text-xs text-emerald-700">{s.studentNumber}</span>
                            <span className="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.2 rounded font-semibold">{s.grade}</span>
                          </div>
                          <span className="font-bold text-xs text-slate-900 block truncate">{s.fullName}</span>
                          <span className="text-[10px] text-slate-500 block truncate">Pai: {s.guardianName}</span>
                          <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
                            <span className="text-[10px] text-slate-400">Senha:</span>
                            <div className="flex items-center gap-1 font-mono font-bold text-slate-800 text-xs">
                              <code>{s.password || 'aluno2026'}</code>
                              <button
                                onClick={() => handleCopy(s.password || 'aluno2026', `pwd-${s.studentNumber}`)}
                                className="text-slate-400 hover:text-slate-700"
                              >
                                {copiedKey === `pwd-${s.studentNumber}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: SITE EDITOR CMS */}
              {activeTab === 'editor' && (
                <div className="p-4 sm:p-6 animate-in fade-in">
                  <SiteEditorCMS isAlreadyAuthenticated={true} />
                </div>
              )}

            </div>

            {/* MODAL SUB-VIEW: ADD/EDIT TEACHER */}
            {isAddingTeacher && (
              <div className="fixed inset-0 z-60 bg-slate-950/70 flex items-center justify-center p-3">
                <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <h5 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                      <UserPlus className="w-5 h-5 text-emerald-600" />
                      {editingTeacherId ? 'Editar Docente' : 'Registar Novo Docente'}
                    </h5>
                    <button onClick={() => setIsAddingTeacher(false)} className="text-slate-400 hover:text-slate-700">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveTeacher} className="space-y-3 text-xs">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Nome Completo do Docente</label>
                      <input
                        type="text"
                        required
                        value={teacherFormName}
                        onChange={(e) => setTeacherFormName(e.target.value)}
                        placeholder="Ex: Prof. Mestre Zacarias Tembe"
                        className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Disciplina Principal</label>
                        <input
                          type="text"
                          required
                          value={teacherFormSubject}
                          onChange={(e) => setTeacherFormSubject(e.target.value)}
                          placeholder="Ex: Matemática, Física, Biologia"
                          className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Campus</label>
                        <select
                          value={teacherFormCampus}
                          onChange={(e) => setTeacherFormCampus(e.target.value as any)}
                          className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium bg-slate-50"
                        >
                          <option value="Matola">Campus Matola</option>
                          <option value="Maputo">Campus Maputo</option>
                          <option value="Ambos">Ambos os Campus</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        Turmas Atribuídas (separadas por vírgula)
                      </label>
                      <input
                        type="text"
                        required
                        value={teacherFormClasses}
                        onChange={(e) => setTeacherFormClasses(e.target.value)}
                        placeholder="Ex: 10ª Classe - Turma A, 12ª Classe - Turma A"
                        className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Email de Acesso</label>
                        <input
                          type="email"
                          value={teacherFormEmail}
                          onChange={(e) => setTeacherFormEmail(e.target.value)}
                          placeholder="nome@colegioparaiso.ac.mz"
                          className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-mono text-[11px]"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Senha Individual</label>
                        <input
                          type="text"
                          required
                          value={teacherFormPassword}
                          onChange={(e) => setTeacherFormPassword(e.target.value)}
                          placeholder="Senha de login"
                          className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-mono text-[11px]"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() => setIsAddingTeacher(false)}
                        className="px-4 py-2 border border-slate-300 rounded-xl font-bold text-slate-700 hover:bg-slate-50"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-md flex items-center gap-1.5"
                      >
                        <Save className="w-3.5 h-3.5" />
                        Guardar Docente
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* MODAL SUB-VIEW: ADD/EDIT STUDENT */}
            {isAddingStudent && (
              <div className="fixed inset-0 z-60 bg-slate-950/70 flex items-center justify-center p-3">
                <div className="bg-white rounded-3xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <h5 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-emerald-600" />
                      {editingStudentCode ? 'Editar Aluno' : 'Inscrever Novo Aluno'}
                    </h5>
                    <button onClick={() => setIsAddingStudent(false)} className="text-slate-400 hover:text-slate-700">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveStudent} className="space-y-3 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Nº Processo</label>
                        <input
                          type="text"
                          required
                          value={studentFormCode}
                          onChange={(e) => setStudentFormCode(e.target.value)}
                          placeholder="CP-2026-005"
                          className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-mono font-bold"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Senha Individual</label>
                        <input
                          type="text"
                          required
                          value={studentFormPassword}
                          onChange={(e) => setStudentFormPassword(e.target.value)}
                          placeholder="aluno2026"
                          className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-mono text-[11px]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Nome Completo do Aluno</label>
                      <input
                        type="text"
                        required
                        value={studentFormFullName}
                        onChange={(e) => setStudentFormFullName(e.target.value)}
                        placeholder="Ex: Aníbal Samuel Matsinhe"
                        className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Classe</label>
                        <select
                          value={studentFormGrade}
                          onChange={(e) => setStudentFormGrade(e.target.value)}
                          className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium bg-slate-50"
                        >
                          <option value="Jardim Infantil">Jardim Infantil (3-5 anos)</option>
                          <option value="1ª Classe">1ª Classe</option>
                          <option value="3ª Classe">3ª Classe</option>
                          <option value="7ª Classe">7ª Classe</option>
                          <option value="10ª Classe">10ª Classe</option>
                          <option value="12ª Classe">12ª Classe</option>
                        </select>
                      </div>

                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Turma & Sala</label>
                        <input
                          type="text"
                          required
                          value={studentFormClassRoom}
                          onChange={(e) => setStudentFormClassRoom(e.target.value)}
                          placeholder="Turma 10-A (Sala 14)"
                          className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Campus</label>
                        <select
                          value={studentFormCampus}
                          onChange={(e) => setStudentFormCampus(e.target.value as any)}
                          className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium bg-slate-50"
                        >
                          <option value="Matola">Campus Matola (Sede)</option>
                          <option value="Maputo">Campus Maputo</option>
                        </select>
                      </div>

                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Turno</label>
                        <select
                          value={studentFormShift}
                          onChange={(e) => setStudentFormShift(e.target.value as any)}
                          className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium bg-slate-50"
                        >
                          <option value="Manhã">Manhã (07h00 - 13h30)</option>
                          <option value="Tarde">Tarde (13h30 - 17h30)</option>
                          <option value="Integral">Integral com Almoço</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200 space-y-2">
                      <span className="font-bold text-slate-900 block">Dados do Encarregado de Educação</span>

                      <div>
                        <label className="text-slate-600 block mb-1">Nome do Encarregado</label>
                        <input
                          type="text"
                          required
                          value={studentFormGuardianName}
                          onChange={(e) => setStudentFormGuardianName(e.target.value)}
                          placeholder="Ex: Dra. Helena Matsinhe"
                          className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-slate-600 block mb-1">Telefone do Encarregado</label>
                          <input
                            type="text"
                            required
                            value={studentFormGuardianPhone}
                            onChange={(e) => setStudentFormGuardianPhone(e.target.value)}
                            placeholder="+258 84 000 0000"
                            className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-mono text-[11px]"
                          />
                        </div>

                        <div>
                          <label className="text-slate-600 block mb-1">Email do Encarregado</label>
                          <input
                            type="email"
                            value={studentFormGuardianEmail}
                            onChange={(e) => setStudentFormGuardianEmail(e.target.value)}
                            placeholder="encarregado@email.com"
                            className="w-full p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-mono text-[11px]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() => setIsAddingStudent(false)}
                        className="px-4 py-2 border border-slate-300 rounded-xl font-bold text-slate-700 hover:bg-slate-50"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-md flex items-center gap-1.5"
                      >
                        <Save className="w-3.5 h-3.5" />
                        Guardar Inscrição
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

          </>
        )}

      </div>
    </div>
  );
};
