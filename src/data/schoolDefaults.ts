import { StudentRecord, TeacherProfile, ParentUser, AdminUser } from '../types';
import { SAMPLE_STUDENT_RECORDS } from './schoolData';

export const DEFAULT_TEACHERS: TeacherProfile[] = [
  {
    id: 'prof-americo',
    name: 'Prof. Américo Sitoe',
    role: 'Docente de Matemática & Coordenador STEM',
    subject: 'Matemática',
    subjectsList: ['Matemática', 'Matemática Superior', 'Cálculo'],
    classesTaught: ['10ª Classe - Turma A', '12ª Classe - Turma A', 'Turma 10-A (Sala 14)', 'Turma 12-A (Sala 18)', '10ª Classe', '12ª Classe', '7ª Classe'],
    campus: 'Matola',
    email: 'americo.sitoe@colegioparaiso.ac.mz',
    password: 'americo2026',
  },
  {
    id: 'profa-teresa',
    name: 'Profª. Teresa Nhantumbo',
    role: 'Professora Titular do Ensino Primário',
    subject: 'Língua Portuguesa & Matemática (Primário)',
    subjectsList: ['Língua Portuguesa', 'Matemática', 'Ciências Naturais', 'Ciências Sociais', 'Português & Ditado', 'Matemática e Cálculo Mental'],
    classesTaught: ['3ª Classe - Turma B', '4ª Classe - Turma A', 'Turma 3-B (Sala 06)', '3ª Classe', '4ª Classe'],
    campus: 'Matola',
    email: 'teresa.nhantumbo@colegioparaiso.ac.mz',
    password: 'teresa2026',
  },
  {
    id: 'prof-tomas',
    name: 'Prof. Tomás Nhaca',
    role: 'Docente de Biologia e Ciências da Terra',
    subject: 'Biologia',
    subjectsList: ['Biologia', 'Ciências Naturais', 'Biologia Molecular', 'Ciências / Biologia'],
    classesTaught: ['9ª Classe - Turma A', '10ª Classe - Turma A', '11ª Classe - Turma B', '12ª Classe - Turma A', 'Turma 10-A (Sala 14)', 'Turma 12-A (Sala 18)', '10ª Classe', '12ª Classe', '7ª Classe'],
    campus: 'Matola',
    email: 'tomas.nhaca@colegioparaiso.ac.mz',
    password: 'tomas2026',
  },
  {
    id: 'dra-luisa',
    name: 'Dra. Luísa Cossa',
    role: 'Docente de Química Laboratorial',
    subject: 'Química',
    subjectsList: ['Química', 'Química Orgânica', 'Química Laboratorial'],
    classesTaught: ['10ª Classe - Turma A', '12ª Classe - Turma A', 'Turma 10-A (Sala 14)', 'Turma 12-A (Sala 18)', '10ª Classe', '12ª Classe'],
    campus: 'Matola',
    email: 'luisa.cossa@colegioparaiso.ac.mz',
    password: 'luisa2026',
  },
  {
    id: 'prof-sergio',
    name: 'Prof. Sérgio Manhiça',
    role: 'Docente de Física & Mecânica',
    subject: 'Física',
    subjectsList: ['Física', 'Física Geral II', 'Física (Teoria + Problemas)'],
    classesTaught: ['10ª Classe - Turma A', '12ª Classe - Turma A', 'Turma 10-A (Sala 14)', 'Turma 12-A (Sala 18)', '10ª Classe', '12ª Classe'],
    campus: 'Matola',
    email: 'sergio.manhica@colegioparaiso.ac.mz',
    password: 'sergio2026',
  },
  {
    id: 'dra-judite',
    name: 'Dra. Judite Mondlane',
    role: 'Docente de Língua Portuguesa & Literatura',
    subject: 'Língua Portuguesa',
    subjectsList: ['Língua Portuguesa', 'Língua Portuguesa XII', 'Literatura Moçambicana'],
    classesTaught: ['7ª Classe - Turma A', '10ª Classe - Turma A', '12ª Classe - Turma A', 'Turma 10-A (Sala 14)', 'Turma 12-A (Sala 18)', 'Turma 7-A (Sala 09)', '7ª Classe', '10ª Classe', '12ª Classe'],
    campus: 'Matola',
    email: 'judite.mondlane@colegioparaiso.ac.mz',
    password: 'judite2026',
  },
];

export const DEFAULT_ADMIN: AdminUser = {
  id: 'admin-direccao',
  name: 'Direção Geral & Secretaria Pedagógica',
  role: 'Direção da Escola (Administração Completa)',
  email: 'direccao@colegioparaiso.ac.mz',
  password: 'admin2026',
};

export const PARENTS_LIST: ParentUser[] = [
  {
    id: 'parent-1',
    name: 'Dr. Alberto Santos',
    phone: '+258 84 990 1122',
    email: 'alberto.santos@gmail.com',
    password: 'yara2026',
    studentCodes: ['CP-2026-001'],
  },
  {
    id: 'parent-2',
    name: 'Dra. Cláudia Macamo',
    phone: '+258 82 441 9900',
    email: 'claudia.macamo@empresa.co.mz',
    password: 'kael2026',
    studentCodes: ['CP-2026-002'],
  },
  {
    id: 'parent-3',
    name: 'Eng. Ibraimo Tembe',
    phone: '+258 84 771 3344',
    email: 'ibraimo.tembe@gmail.com',
    password: 'samir2026',
    studentCodes: ['CP-2026-003'],
  },
  {
    id: 'parent-4',
    name: 'Sra. Fátima Daúde',
    phone: '+258 86 112 8899',
    email: 'fatima.daude@hotmail.com',
    password: 'amina2026',
    studentCodes: ['CP-2026-004'],
  },
];

export const EXTENDED_DEFAULT_STUDENTS: Record<string, StudentRecord> = {
  'CP-2026-001': {
    ...SAMPLE_STUDENT_RECORDS['CP-2026-001'],
    password: 'yara2026',
  },
  'CP-2026-002': {
    ...SAMPLE_STUDENT_RECORDS['CP-2026-002'],
    password: 'kael2026',
  },
  'CP-2026-003': {
    id: 'student-3',
    studentNumber: 'CP-2026-003',
    fullName: 'Samir Ibraimo Tembe',
    password: 'samir2026',
    grade: '12ª Classe',
    cycle: 'Ensino Secundário - Pré-Universitário',
    classRoom: 'Turma 12-A (Sala 18)',
    shift: 'Manhã',
    campus: 'Matola',
    guardianName: 'Eng. Ibraimo Tembe',
    guardianPhone: '+258 84 771 3344',
    guardianEmail: 'ibraimo.tembe@gmail.com',
    overallAverage: 17.6,
    attendanceRate: 97.8,
    conduct: 'Excelente',
    teacherRemark: 'Candidato de topo para ingresso em Engenharia Informática e Medicina. Excelente rigor nos relatórios.',
    grades: [
      { subject: 'Matemática', test1: 18, test2: 19, assignment: 18, trimestreAverage: 18.3, status: 'Dispensado', teacher: 'Prof. Américo Sitoe' },
      { subject: 'Física', test1: 17, test2: 18, assignment: 17, trimestreAverage: 17.3, status: 'Dispensado', teacher: 'Prof. Sérgio Manhiça' },
      { subject: 'Química', test1: 16, test2: 17, assignment: 17, trimestreAverage: 16.7, status: 'Dispensado', teacher: 'Dra. Luísa Cossa' },
      { subject: 'Biologia', test1: 18, test2: 17, assignment: 18, trimestreAverage: 17.7, status: 'Dispensado', teacher: 'Prof. Tomás Nhaca' },
      { subject: 'Língua Portuguesa', test1: 16, test2: 16, assignment: 17, trimestreAverage: 16.3, status: 'Dispensado', teacher: 'Dra. Judite Mondlane' },
      { subject: 'Língua Inglesa', test1: 19, test2: 19, assignment: 19, trimestreAverage: 19.0, status: 'Dispensado', teacher: 'Prof. David Mabunda' },
      { subject: 'TIC & Programação', test1: 19, test2: 20, assignment: 20, trimestreAverage: 19.7, status: 'Dispensado', teacher: 'Eng. Rui Langa' },
    ],
    invoices: [
      { id: 'INV-2026-S01', month: 'Janeiro 2026', amount: 9800, dueDate: '2026-01-10', status: 'Pago', paidDate: '2026-01-07', receiptNumber: 'REC-SEC-1011' },
      { id: 'INV-2026-S02', month: 'Fevereiro 2026', amount: 9800, dueDate: '2026-02-10', status: 'Pago', paidDate: '2026-02-04', receiptNumber: 'REC-SEC-1089' },
      { id: 'INV-2026-S03', month: 'Março 2026', amount: 9800, dueDate: '2026-03-10', status: 'Pendente' },
    ],
    schedule: [
      {
        day: 'Segunda-feira',
        classes: [
          { time: '07h00 - 08h30', subject: 'Matemática Superior', teacher: 'Prof. Américo Sitoe', room: 'Sala 18' },
          { time: '08h35 - 10h05', subject: 'Física Geral II', teacher: 'Prof. Sérgio Manhiça', room: 'Sala 18' },
          { time: '10h25 - 11h55', subject: 'Química Orgânica', teacher: 'Dra. Luísa Cossa', room: 'Lab. Ciências' },
          { time: '12h00 - 13h30', subject: 'Língua Portuguesa XII', teacher: 'Dra. Judite Mondlane', room: 'Sala 18' },
        ]
      },
      {
        day: 'Terça-feira',
        classes: [
          { time: '07h00 - 08h30', subject: 'Biologia Molecular', teacher: 'Prof. Tomás Nhaca', room: 'Sala 18' },
          { time: '08h35 - 10h05', subject: 'Inglês Pré-Universitário', teacher: 'Prof. David Mabunda', room: 'Sala Multimédia' },
          { time: '10h25 - 11h55', subject: 'Programação & Algoritmos', teacher: 'Eng. Rui Langa', room: 'Lab. STEM' },
        ]
      }
    ],
    notices: [
      {
        id: 'not-samir-1',
        date: '2026-02-22',
        title: 'Preparação Especial para Exames Nacionais MINEDH 2026',
        message: 'Aulas de reforço aos sábados para candidatos da 12ª Classe com simulados oficiais.',
        sender: 'Coordenação Pedagógica do Secundário',
        priority: 'Importante',
      }
    ]
  },
  'CP-2026-004': {
    id: 'student-4',
    studentNumber: 'CP-2026-004',
    fullName: 'Amina Yussuf Daúde',
    password: 'amina2026',
    grade: '7ª Classe',
    cycle: 'Ensino Secundário Geral - 1º Ciclo',
    classRoom: 'Turma 7-A (Sala 09)',
    shift: 'Manhã',
    campus: 'Matola',
    guardianName: 'Sra. Fátima Daúde',
    guardianPhone: '+258 86 112 8899',
    guardianEmail: 'fatima.daude@hotmail.com',
    overallAverage: 15.5,
    attendanceRate: 96.0,
    conduct: 'Muito Bom',
    teacherRemark: 'Boa participação em aula, aluna muito dedicada na leitura e línguas.',
    grades: [
      { subject: 'Língua Portuguesa', test1: 16, test2: 17, assignment: 16, trimestreAverage: 16.3, status: 'Aprovado', teacher: 'Dra. Judite Mondlane' },
      { subject: 'Matemática', test1: 14, test2: 15, assignment: 15, trimestreAverage: 14.7, status: 'Aprovado', teacher: 'Prof. Américo Sitoe' },
      { subject: 'Ciências Naturais', test1: 15, test2: 16, assignment: 16, trimestreAverage: 15.7, status: 'Aprovado', teacher: 'Prof. Tomás Nhaca' },
      { subject: 'História & Geografia', test1: 16, test2: 15, assignment: 16, trimestreAverage: 15.7, status: 'Aprovado', teacher: 'Prof. Manuel Cuna' },
      { subject: 'Inglês', test1: 17, test2: 16, assignment: 17, trimestreAverage: 16.7, status: 'Aprovado', teacher: 'Prof. David Mabunda' },
      { subject: 'Educação Visual', test1: 15, test2: 15, assignment: 16, trimestreAverage: 15.3, status: 'Aprovado', teacher: 'Prof. Belmiro' },
    ],
    invoices: [
      { id: 'INV-2026-J01', month: 'Janeiro 2026', amount: 8900, dueDate: '2026-01-10', status: 'Pago', paidDate: '2026-01-09', receiptNumber: 'REC-SEC-0912' },
      { id: 'INV-2026-J02', month: 'Fevereiro 2026', amount: 8900, dueDate: '2026-02-10', status: 'Pago', paidDate: '2026-02-09', receiptNumber: 'REC-SEC-0975' },
      { id: 'INV-2026-J03', month: 'Março 2026', amount: 8900, dueDate: '2026-03-10', status: 'Pendente' },
    ],
    schedule: [
      {
        day: 'Segunda-feira',
        classes: [
          { time: '07h00 - 08h30', subject: 'Língua Portuguesa', teacher: 'Dra. Judite Mondlane', room: 'Sala 09' },
          { time: '08h35 - 10h05', subject: 'Matemática', teacher: 'Prof. Américo Sitoe', room: 'Sala 09' },
          { time: '10h25 - 11h55', subject: 'Ciências Naturais', teacher: 'Prof. Tomás Nhaca', room: 'Sala 09' },
        ]
      }
    ],
    notices: [
      {
        id: 'not-amina-1',
        date: '2026-02-17',
        title: 'Boas-vindas ao 1º Ciclo do Ensino Secundário',
        message: 'A transição para o secundário exige estudo diário e organização com a caderneta.',
        sender: 'Coordenação de Turma',
        priority: 'Normal',
      }
    ]
  }
};
