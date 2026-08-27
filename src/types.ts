export type EducationLevel = 'creche' | 'jardim' | 'primario' | 'secundario';

export interface EducationProgram {
  id: EducationLevel;
  title: string;
  subtitle: string;
  ageRange: string;
  grades: string;
  description: string;
  features: string[];
  schedule: string;
  curriculumHighlights: string[];
  bannerImage: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: 'Institucional' | 'Pedagógico' | 'Desporto & Cultura' | 'Avisos MINEDH';
  date: string;
  summary: string;
  content: string;
  imageUrl: string;
  featured?: boolean;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'Académico' | 'Cultural' | 'Desportivo' | 'Reunião';
  description: string;
}

export interface CampusInfo {
  id: 'matola' | 'maputo';
  name: string;
  tagline: string;
  address: string;
  neighborhood: string;
  city: string;
  phone: string[];
  email: string;
  levelsOffered: string[];
  facilities: {
    icon: string;
    title: string;
    description: string;
  }[];
  hours: string;
  googleMapEmbedUrl: string;
  image: string;
}

export interface StudentGrade {
  subject: string;
  test1: number;
  test2: number;
  assignment: number;
  trimestreAverage: number;
  status: 'Aprovado' | 'Dispensado' | 'Em Avaliação' | 'Atenção Necessária';
  teacher: string;
  notes?: string;
}

export interface StudentRecord {
  id: string;
  studentNumber: string;
  fullName: string;
  password?: string;
  grade: string;
  cycle: string;
  classRoom: string;
  shift: 'Manhã' | 'Tarde' | 'Integral';
  campus: 'Matola' | 'Maputo';
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  overallAverage: number;
  attendanceRate: number;
  conduct: 'Excelente' | 'Muito Bom' | 'Bom' | 'Regular';
  teacherRemark?: string;
  grades: StudentGrade[];
  invoices: {
    id: string;
    month: string;
    amount: number;
    dueDate: string;
    status: 'Pago' | 'Pendente' | 'Atrasado';
    paidDate?: string;
    receiptNumber?: string;
  }[];
  schedule: {
    day: string;
    classes: { time: string; subject: string; teacher: string; room: string }[];
  }[];
  notices: {
    id: string;
    date: string;
    title: string;
    message: string;
    sender: string;
    priority: 'Normal' | 'Urgente' | 'Importante';
  }[];
}

export interface TeacherProfile {
  id: string;
  name: string;
  role: string;
  subject: string;
  subjectsList?: string[];
  classesTaught: string[];
  campus: 'Matola' | 'Maputo' | 'Ambos';
  avatar?: string;
  email: string;
  password?: string;
}

export interface ParentUser {
  id: string;
  name: string;
  phone: string;
  email: string;
  password?: string;
  studentCodes: string[];
}

export interface AdminUser {
  id: string;
  name: string;
  role: string;
  email: string;
  password?: string;
}

export interface PreEnrollmentData {
  studentFullName: string;
  birthDate: string;
  gender: 'M' | 'F';
  nationality: string;
  idDocumentNumber: string;
  level: EducationLevel;
  targetGrade: string;
  campusPreference: 'matola' | 'maputo';
  shiftPreference: 'Manhã' | 'Tarde' | 'Integral';
  previousSchool: string;
  guardianFullName: string;
  guardianRelation: string;
  guardianPhone: string;
  guardianEmail: string;
  guardianProfession: string;
  residentialAddress: string;
  needTransport: boolean;
  transportZone?: string;
  needCanteen: boolean;
  specialMedicalNeeds: string;
  termsAccepted: boolean;
}

export interface StudyResource {
  id: string;
  title: string;
  grade: string;
  subject: string;
  type: 'Exame Nacional' | 'Ficha de Exercícios' | 'Guia de Estudo' | 'Plano Curricular';
  fileSize: string;
  year?: string;
  downloadsCount: number;
}
