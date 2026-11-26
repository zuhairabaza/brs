import { http } from './http';
import type { AcademicTerm, AcademicYear, Campus, College, Cohort, Department, Level, TermWeeks } from './types';

export const lookupsApi = {
  colleges: () => http.get<College[]>('/colleges'),
  departments: () => http.get<Department[]>('/departments'),
  levels: () => http.get<Level[]>('/levels'),
  campuses: () => http.get<Campus[]>('/campuses'),
  cohorts: (campus_id?: number | null) => http.get<Cohort[]>('/cohorts', { campus_id }),
  academicYears: () => http.get<AcademicYear[]>('/academic-calendar/years'),
  academicTerms: (yearId: number) => http.get<AcademicTerm[]>('/academic-calendar/terms', { year_id: yearId }),
  progressWeeks: (termId: number) => http.get<TermWeeks>('/reports/calendar-weeks', { term_id: termId }),
  attendanceWeeks: (termId: number) => http.get<TermWeeks>('/reports/attendance-weeks', { term_id: termId }),
};
