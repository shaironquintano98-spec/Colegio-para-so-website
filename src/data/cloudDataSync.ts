import { collection, doc, getDoc, setDoc, onSnapshot, updateDoc, getDocFromServer } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { StudentRecord, TeacherProfile, AdminUser, StudentGrade } from '../types';
import { EXTENDED_DEFAULT_STUDENTS, DEFAULT_TEACHERS, DEFAULT_ADMIN } from './schoolDefaults';
import { DEFAULT_SITE_INFO, buildDefaultPhotosMap, SiteInfoData } from './siteDefaults';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errMsg = error instanceof Error ? error.message : String(error);
  // Log offline status gently without breaking runtime
  if (errMsg.includes('unavailable') || errMsg.includes('offline') || errMsg.includes('Could not reach Cloud Firestore')) {
    console.warn(`[Firestore Offline Cache Active] ${operationType} on ${path || 'unknown'}: Client operating seamlessly with local cache.`);
    return;
  }
  const errInfo: FirestoreErrorInfo = {
    error: errMsg,
    operationType,
    path,
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
    }
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
}

// Firestore collection & document keys
const SCHOOL_COLLECTION = 'colegio_paraiso_data';
const DOC_STUDENTS = 'students_registry';
const DOC_TEACHERS = 'teachers_registry';
const DOC_ADMIN = 'admin_profile';
const DOC_SITE_INFO = 'site_content_info';
const PHOTOS_COLLECTION = 'colegio_paraiso_site_photos';

// Local storage fallback keys
const LOCAL_STUDENTS = 'colegio_paraiso_students_data_v3';
const LOCAL_TEACHERS = 'colegio_paraiso_teachers_data_v3';
const LOCAL_ADMIN = 'colegio_paraiso_admin_data_v3';
const LOCAL_SITE_INFO = 'colegio_paraiso_site_info_v1';
const LOCAL_SITE_PHOTOS = 'colegio_paraiso_site_photos_v1';

// In-memory cache for fast synchronous React access
let cachedStudents: Record<string, StudentRecord> = EXTENDED_DEFAULT_STUDENTS;
let cachedTeachers: TeacherProfile[] = DEFAULT_TEACHERS;
let cachedAdmin: AdminUser = DEFAULT_ADMIN;
let cachedSiteInfo: SiteInfoData = DEFAULT_SITE_INFO;
let cachedPhotos: Record<string, string> = buildDefaultPhotosMap();

// Load initial state from LocalStorage if present
try {
  const s = localStorage.getItem(LOCAL_STUDENTS);
  if (s) cachedStudents = { ...EXTENDED_DEFAULT_STUDENTS, ...JSON.parse(s) };

  const t = localStorage.getItem(LOCAL_TEACHERS);
  if (t) cachedTeachers = JSON.parse(t);

  const a = localStorage.getItem(LOCAL_ADMIN);
  if (a) cachedAdmin = JSON.parse(a);

  const si = localStorage.getItem(LOCAL_SITE_INFO);
  if (si) cachedSiteInfo = { ...DEFAULT_SITE_INFO, ...JSON.parse(si) };

  const sp = localStorage.getItem(LOCAL_SITE_PHOTOS);
  if (sp) cachedPhotos = { ...buildDefaultPhotosMap(), ...JSON.parse(sp) };
} catch (e) {
  console.warn('Initial cache load error', e);
}

// Global listeners
type Listener = () => void;
const listeners = new Set<Listener>();

function notifyAll() {
  listeners.forEach((l) => {
    try {
      l();
    } catch (e) {
      console.error('Listener notify error', e);
    }
  });
  window.dispatchEvent(new CustomEvent('colegio_paraiso_cloud_synced'));
}

export function subscribeToCloudStore(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Safe document reference builder
function getSchoolDocRef(docId: string) {
  if (!db) return null;
  try {
    return doc(db, SCHOOL_COLLECTION, docId);
  } catch (err) {
    console.warn(`[Firestore] Unable to create document reference for ${docId}:`, err);
    return null;
  }
}

// Safe collection reference builder
function getPhotosColRef() {
  if (!db) return null;
  try {
    return collection(db, PHOTOS_COLLECTION);
  } catch (err) {
    console.warn(`[Firestore] Unable to create photos collection reference:`, err);
    return null;
  }
}

// Initialized Firestore Real-time Listeners
let isFirestoreInitialized = false;

export function initFirebaseSync() {
  if (isFirestoreInitialized || !db) return;
  isFirestoreInitialized = true;

  try {
    // 1. Students Snapshot Listener
    const studentsRef = getSchoolDocRef(DOC_STUDENTS);
    if (studentsRef) {
      onSnapshot(
        studentsRef,
        (snap) => {
          const isFromCache = snap.metadata?.fromCache;
          if (snap.exists()) {
            const data = snap.data();
            if (data && data.records) {
              cachedStudents = data.records as Record<string, StudentRecord>;
              localStorage.setItem(LOCAL_STUDENTS, JSON.stringify(cachedStudents));
              notifyAll();
            }
          } else if (!isFromCache) {
            // Seed to Firestore on first connected run
            setDoc(studentsRef, { records: cachedStudents }, { merge: true }).catch((err) =>
              handleFirestoreError(err, OperationType.WRITE, `${SCHOOL_COLLECTION}/${DOC_STUDENTS}`)
            );
          }
        },
        (err) => handleFirestoreError(err, OperationType.GET, `${SCHOOL_COLLECTION}/${DOC_STUDENTS}`)
      );
    }

    // 2. Teachers Snapshot Listener
    const teachersRef = getSchoolDocRef(DOC_TEACHERS);
    if (teachersRef) {
      onSnapshot(
        teachersRef,
        (snap) => {
          const isFromCache = snap.metadata?.fromCache;
          if (snap.exists()) {
            const data = snap.data();
            if (data && Array.isArray(data.list)) {
              cachedTeachers = data.list as TeacherProfile[];
              localStorage.setItem(LOCAL_TEACHERS, JSON.stringify(cachedTeachers));
              notifyAll();
            }
          } else if (!isFromCache) {
            setDoc(teachersRef, { list: cachedTeachers }, { merge: true }).catch((err) =>
              handleFirestoreError(err, OperationType.WRITE, `${SCHOOL_COLLECTION}/${DOC_TEACHERS}`)
            );
          }
        },
        (err) => handleFirestoreError(err, OperationType.GET, `${SCHOOL_COLLECTION}/${DOC_TEACHERS}`)
      );
    }

    // 3. Admin Snapshot Listener
    const adminRef = getSchoolDocRef(DOC_ADMIN);
    if (adminRef) {
      onSnapshot(
        adminRef,
        (snap) => {
          const isFromCache = snap.metadata?.fromCache;
          if (snap.exists()) {
            const data = snap.data();
            if (data && data.profile) {
              cachedAdmin = data.profile as AdminUser;
              localStorage.setItem(LOCAL_ADMIN, JSON.stringify(cachedAdmin));
              notifyAll();
            }
          } else if (!isFromCache) {
            setDoc(adminRef, { profile: cachedAdmin }, { merge: true }).catch((err) =>
              handleFirestoreError(err, OperationType.WRITE, `${SCHOOL_COLLECTION}/${DOC_ADMIN}`)
            );
          }
        },
        (err) => handleFirestoreError(err, OperationType.GET, `${SCHOOL_COLLECTION}/${DOC_ADMIN}`)
      );
    }

    // 4. Site Content (Info & Texts) Snapshot Listener
    const siteInfoRef = getSchoolDocRef(DOC_SITE_INFO);
    if (siteInfoRef) {
      onSnapshot(
        siteInfoRef,
        (snap) => {
          const isFromCache = snap.metadata?.fromCache;
          if (snap.exists()) {
            const data = snap.data();
            if (data && data.info) {
              cachedSiteInfo = { ...DEFAULT_SITE_INFO, ...(data.info as SiteInfoData) };
              localStorage.setItem(LOCAL_SITE_INFO, JSON.stringify(cachedSiteInfo));
              notifyAll();
            }
          } else if (!isFromCache) {
            setDoc(siteInfoRef, { info: cachedSiteInfo }, { merge: true }).catch((err) =>
              handleFirestoreError(err, OperationType.WRITE, `${SCHOOL_COLLECTION}/${DOC_SITE_INFO}`)
            );
          }
        },
        (err) => handleFirestoreError(err, OperationType.GET, `${SCHOOL_COLLECTION}/${DOC_SITE_INFO}`)
      );
    }

    // 5. Site Photos Individual Documents Snapshot Listener
    const photosColRef = getPhotosColRef();
    if (photosColRef) {
      onSnapshot(
        photosColRef,
        (snapshot) => {
          let hasUpdates = false;
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            if (data && data.id && data.url) {
              if (cachedPhotos[data.id] !== data.url) {
                cachedPhotos[data.id] = data.url;
                hasUpdates = true;
              }
            }
          });
          if (hasUpdates) {
            localStorage.setItem(LOCAL_SITE_PHOTOS, JSON.stringify(cachedPhotos));
            notifyAll();
          }
        },
        (err) => handleFirestoreError(err, OperationType.GET, PHOTOS_COLLECTION)
      );
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, SCHOOL_COLLECTION);
  }
}

async function testFirestoreConnection() {
  if (!db) return;
  try {
    const testDoc = getSchoolDocRef('_connection_test');
    if (testDoc) {
      await getDocFromServer(testDoc);
    }
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.info('Firestore offline status noted: Local cache will seamlessly serve application state.');
    }
  }
}

// Synchronous Getters from active Memory/Cloud cache
export const getCloudStudents = (): Record<string, StudentRecord> => cachedStudents;
export const getCloudTeachers = (): TeacherProfile[] => cachedTeachers;
export const getCloudAdmin = (): AdminUser => cachedAdmin;
export const getCloudSiteInfo = (): SiteInfoData => cachedSiteInfo;
export const getCloudPhotos = (): Record<string, string> => cachedPhotos;

// Persistence functions (Write to LocalStorage & Firestore simultaneously)
export async function persistStudentsToCloud(students: Record<string, StudentRecord>) {
  cachedStudents = students;
  try {
    localStorage.setItem(LOCAL_STUDENTS, JSON.stringify(students));
  } catch (e) {}
  notifyAll();

  try {
    const ref = getSchoolDocRef(DOC_STUDENTS);
    if (ref) {
      await setDoc(ref, { records: students }, { merge: true });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${SCHOOL_COLLECTION}/${DOC_STUDENTS}`);
  }
}

export async function persistTeachersToCloud(teachers: TeacherProfile[]) {
  cachedTeachers = teachers;
  try {
    localStorage.setItem(LOCAL_TEACHERS, JSON.stringify(teachers));
  } catch (e) {}
  notifyAll();

  try {
    const ref = getSchoolDocRef(DOC_TEACHERS);
    if (ref) {
      await setDoc(ref, { list: teachers }, { merge: true });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${SCHOOL_COLLECTION}/${DOC_TEACHERS}`);
  }
}

export async function persistAdminToCloud(admin: AdminUser) {
  cachedAdmin = admin;
  try {
    localStorage.setItem(LOCAL_ADMIN, JSON.stringify(admin));
  } catch (e) {}
  notifyAll();

  try {
    const ref = getSchoolDocRef(DOC_ADMIN);
    if (ref) {
      await setDoc(ref, { profile: admin }, { merge: true });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${SCHOOL_COLLECTION}/${DOC_ADMIN}`);
  }
}

export async function persistSiteInfoToCloud(info: Partial<SiteInfoData>) {
  cachedSiteInfo = { ...cachedSiteInfo, ...info };
  try {
    localStorage.setItem(LOCAL_SITE_INFO, JSON.stringify(cachedSiteInfo));
  } catch (e) {}
  notifyAll();

  try {
    const ref = getSchoolDocRef(DOC_SITE_INFO);
    if (ref) {
      await setDoc(ref, { info: cachedSiteInfo }, { merge: true });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${SCHOOL_COLLECTION}/${DOC_SITE_INFO}`);
  }
}

export async function persistPhotosToCloud(photos: Record<string, string>) {
  cachedPhotos = { ...cachedPhotos, ...photos };
  try {
    localStorage.setItem(LOCAL_SITE_PHOTOS, JSON.stringify(cachedPhotos));
  } catch (e) {}
  notifyAll();

  if (!db) return;

  // Persist each changed photo slot as an independent document in PHOTOS_COLLECTION
  // This completely eliminates single-document 1MB quota limits
  const entries = Object.entries(photos);
  for (const [slotId, url] of entries) {
    if (!slotId || !url) continue;
    try {
      const slotDocRef = doc(db, PHOTOS_COLLECTION, slotId);
      await setDoc(slotDocRef, { id: slotId, url, updatedAt: Date.now() }, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `${PHOTOS_COLLECTION}/${slotId}`);
    }
  }
}

// Auto-start sync safely after bundle load
if (typeof window !== 'undefined') {
  setTimeout(() => {
    initFirebaseSync();
  }, 10);
}

