import { useState, useEffect } from 'react';
import { StudentRecord, TeacherProfile, ParentUser, StudentGrade, AdminUser } from '../types';
import {
  getCloudStudents,
  getCloudTeachers,
  getCloudAdmin,
  persistStudentsToCloud,
  persistTeachersToCloud,
  persistAdminToCloud,
  subscribeToCloudStore,
} from './cloudDataSync';
import {
  DEFAULT_TEACHERS,
  DEFAULT_ADMIN,
  PARENTS_LIST,
  EXTENDED_DEFAULT_STUDENTS,
} from './schoolDefaults';

export { DEFAULT_TEACHERS, DEFAULT_ADMIN, PARENTS_LIST, EXTENDED_DEFAULT_STUDENTS };

const STUDENTS_STORAGE_KEY = 'colegio_paraiso_students_data_v3';
const TEACHERS_STORAGE_KEY = 'colegio_paraiso_teachers_data_v3';
const ADMIN_STORAGE_KEY = 'colegio_paraiso_admin_data_v3';
const EVENT_NAME = 'colegio_paraiso_data_updated';

// GETTERS AND SETTERS FOR STUDENTS
export function getStoredStudents(): Record<string, StudentRecord> {
  const cloud = getCloudStudents();
  if (cloud && Object.keys(cloud).length > 0) return cloud;
  try {
    const raw = localStorage.getItem(STUDENTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && Object.keys(parsed).length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Erro ao carregar dados de estudantes:', err);
  }
  return EXTENDED_DEFAULT_STUDENTS;
}

export function saveStoredStudents(records: Record<string, StudentRecord>) {
  persistStudentsToCloud(records);
  try {
    localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(records));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { type: 'students', data: records } }));
  } catch (err) {
    console.error('Erro ao guardar estudantes:', err);
  }
}

// GETTERS AND SETTERS FOR TEACHERS
export function getStoredTeachers(): TeacherProfile[] {
  const cloud = getCloudTeachers();
  if (cloud && cloud.length > 0) return cloud;
  try {
    const raw = localStorage.getItem(TEACHERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Erro ao carregar dados de professores:', err);
  }
  return DEFAULT_TEACHERS;
}

export function saveStoredTeachers(teachers: TeacherProfile[]) {
  persistTeachersToCloud(teachers);
  try {
    localStorage.setItem(TEACHERS_STORAGE_KEY, JSON.stringify(teachers));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { type: 'teachers', data: teachers } }));
  } catch (err) {
    console.error('Erro ao guardar professores:', err);
  }
}

// GETTERS AND SETTERS FOR ADMIN
export function getStoredAdmin(): AdminUser {
  const cloud = getCloudAdmin();
  if (cloud && cloud.email) return cloud;
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.email) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Erro ao carregar dados da direcção:', err);
  }
  return DEFAULT_ADMIN;
}

export function saveStoredAdmin(admin: AdminUser) {
  persistAdminToCloud(admin);
  try {
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(admin));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { type: 'admin', data: admin } }));
  } catch (err) {
    console.error('Erro ao guardar direcção:', err);
  }
}

// GRADE STATUS HELPER
export function calculateGradeStatus(average: number): 'Dispensado' | 'Aprovado' | 'Em Avaliação' | 'Atenção Necessária' {
  if (average >= 14) return 'Dispensado';
  if (average >= 10) return 'Aprovado';
  if (average >= 8) return 'Em Avaliação';
  return 'Atenção Necessária';
}

// TEACHER OPERATIONS
export function addTeacherProfile(newTeacher: Omit<TeacherProfile, 'id'>): TeacherProfile {
  const current = getStoredTeachers();
  const id = `prof-${Date.now().toString().slice(-6)}`;
  const teacher: TeacherProfile = {
    ...newTeacher,
    id,
    password: newTeacher.password || 'prof2026',
    subjectsList: newTeacher.subjectsList || (newTeacher.subject ? [newTeacher.subject] : []),
  };
  const updated = [...current, teacher];
  saveStoredTeachers(updated);
  return teacher;
}

export function updateTeacherProfile(teacherId: string, updates: Partial<TeacherProfile>): boolean {
  const current = getStoredTeachers();
  const index = current.findIndex((t) => t.id === teacherId);
  if (index === -1) return false;

  current[index] = {
    ...current[index],
    ...updates,
  };
  saveStoredTeachers(current);
  return true;
}

export function deleteTeacherProfile(teacherId: string): boolean {
  const current = getStoredTeachers();
  const filtered = current.filter((t) => t.id !== teacherId);
  if (filtered.length === current.length) return false;
  saveStoredTeachers(filtered);
  return true;
}

// STUDENT OPERATIONS
export function updateStudentGradeDetails(
  studentCode: string,
  updatedGrades: StudentGrade[],
  attendanceRate?: number,
  conduct?: 'Excelente' | 'Muito Bom' | 'Bom' | 'Regular',
  teacherRemark?: string
) {
  const current = getStoredStudents();
  const student = current[studentCode];
  if (!student) return false;

  const total = updatedGrades.reduce((acc, g) => acc + g.trimestreAverage, 0);
  const overallAvg = updatedGrades.length > 0 ? Number((total / updatedGrades.length).toFixed(1)) : student.overallAverage;

  const updatedStudent: StudentRecord = {
    ...student,
    grades: updatedGrades,
    overallAverage: overallAvg,
    attendanceRate: attendanceRate !== undefined ? attendanceRate : student.attendanceRate,
    conduct: conduct || student.conduct,
    teacherRemark: teacherRemark !== undefined ? teacherRemark : student.teacherRemark,
  };

  const updatedRecords = {
    ...current,
    [studentCode]: updatedStudent,
  };

  saveStoredStudents(updatedRecords);
  return true;
}

export function updateStudentScheduleData(studentCode: string, schedule: StudentRecord['schedule']) {
  const current = getStoredStudents();
  const student = current[studentCode];
  if (!student) return false;

  const updatedRecords = {
    ...current,
    [studentCode]: {
      ...student,
      schedule,
    },
  };

  saveStoredStudents(updatedRecords);
  return true;
}

export function addNoticeToStudent(
  studentCode: string,
  notice: { title: string; message: string; sender: string; priority: 'Normal' | 'Urgente' | 'Importante' }
) {
  const current = getStoredStudents();
  const student = current[studentCode];
  if (!student) return false;

  const newNotice = {
    id: `not-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    title: notice.title,
    message: notice.message,
    sender: notice.sender,
    priority: notice.priority,
  };

  const updatedRecords = {
    ...current,
    [studentCode]: {
      ...student,
      notices: [newNotice, ...student.notices],
    },
  };

  saveStoredStudents(updatedRecords);
  return true;
}

export function addNoticeToEntireClass(
  classRoom: string,
  notice: { title: string; message: string; sender: string; priority: 'Normal' | 'Urgente' | 'Importante' }
) {
  const current = getStoredStudents();
  const newNotice = {
    id: `not-class-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    title: notice.title,
    message: notice.message,
    sender: notice.sender,
    priority: notice.priority,
  };

  let count = 0;
  const updatedRecords = { ...current };
  Object.keys(updatedRecords).forEach((key) => {
    if (updatedRecords[key].classRoom.includes(classRoom) || updatedRecords[key].grade.includes(classRoom)) {
      updatedRecords[key] = {
        ...updatedRecords[key],
        notices: [newNotice, ...updatedRecords[key].notices],
      };
      count++;
    }
  });

  saveStoredStudents(updatedRecords);
  return count;
}

export function registerNewStudent(studentData: Omit<StudentRecord, 'id'>): string {
  const current = getStoredStudents();
  const studentId = `student-${Date.now()}`;
  const code = studentData.studentNumber?.trim().toUpperCase() || `CP-2026-${String(Object.keys(current).length + 1).padStart(3, '0')}`;

  const newRecord: StudentRecord = {
    ...studentData,
    id: studentId,
    studentNumber: code,
    password: studentData.password || `aluno${code.slice(-3)}`,
  };

  const updated = {
    ...current,
    [code]: newRecord,
  };

  saveStoredStudents(updated);
  return code;
}

export function updateStudentRecord(studentCode: string, updates: Partial<StudentRecord>): boolean {
  const current = getStoredStudents();
  const student = current[studentCode];
  if (!student) return false;

  current[studentCode] = {
    ...student,
    ...updates,
  };
  saveStoredStudents(current);
  return true;
}

export function deleteStudentRecord(studentCode: string): boolean {
  const current = getStoredStudents();
  if (!current[studentCode]) return false;
  delete current[studentCode];
  saveStoredStudents(current);
  return true;
}

export function resetAllSchoolData() {
  localStorage.removeItem(STUDENTS_STORAGE_KEY);
  localStorage.removeItem(TEACHERS_STORAGE_KEY);
  localStorage.removeItem(ADMIN_STORAGE_KEY);
  saveStoredStudents(EXTENDED_DEFAULT_STUDENTS);
  saveStoredTeachers(DEFAULT_TEACHERS);
  saveStoredAdmin(DEFAULT_ADMIN);
}

// React Hook to subscribe to full School state in real-time
export function useSchoolStore() {
  const [students, setStudents] = useState<Record<string, StudentRecord>>(getStoredStudents);
  const [teachers, setTeachers] = useState<TeacherProfile[]>(getStoredTeachers);
  const [admin, setAdmin] = useState<AdminUser>(getStoredAdmin);

  useEffect(() => {
    setStudents(getStoredStudents());
    setTeachers(getStoredTeachers());
    setAdmin(getStoredAdmin());

    const handleUpdate = () => {
      setStudents(getStoredStudents());
      setTeachers(getStoredTeachers());
      setAdmin(getStoredAdmin());
    };

    window.addEventListener(EVENT_NAME, handleUpdate);
    window.addEventListener('storage', handleUpdate);
    window.addEventListener('colegio_paraiso_cloud_synced', handleUpdate);
    const unsubscribeCloud = subscribeToCloudStore(handleUpdate);

    return () => {
      window.removeEventListener(EVENT_NAME, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('colegio_paraiso_cloud_synced', handleUpdate);
      unsubscribeCloud();
    };
  }, []);

  return {
    students,
    teachers,
    admin,
    // Teacher functions
    addTeacher: addTeacherProfile,
    updateTeacher: updateTeacherProfile,
    deleteTeacher: deleteTeacherProfile,
    // Student functions
    registerStudent: registerNewStudent,
    updateStudent: updateStudentRecord,
    deleteStudent: deleteStudentRecord,
    updateStudentGrades: updateStudentGradeDetails,
    updateStudentSchedule: updateStudentScheduleData,
    addStudentNotice: addNoticeToStudent,
    addClassNotice: addNoticeToEntireClass,
    // Admin functions
    updateAdmin: saveStoredAdmin,
    resetData: resetAllSchoolData,
  };
}

// Alias for backwards compatibility
export const useStudentsData = useSchoolStore;
export const TEACHERS_LIST = DEFAULT_TEACHERS;
