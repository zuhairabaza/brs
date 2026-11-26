export type Role = 'admin' | 'coordinator' | 'dean' | 'supervisor' | 'viewer';

export interface User {
  id: number;
  username: string;
  full_name: string;
  role: Role;
  department_code: string | null;
  campus_id: number | null;
  campus_name: string | null;
  college_id: number | null;
  college_name: string | null;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface College { id: number; name_ar: string; code: string }
export interface Department { id: number; name_ar: string; code: string; college_id: number }
export interface Level { id: number; level_number: number }
export interface Campus { id: number; name_ar: string; code: string }
export interface Cohort {
  id: number;
  name: string;
  dept_code: string;
  level_number: number;
  campus_id: number | null;
  campus_name: string | null;
}
export interface AcademicYear { id: number; name_ar: string; is_active: number | boolean }
export interface AcademicTerm {
  id: number;
  name_ar: string;
  start_date: string;
  end_date: string;
  is_active: number | boolean;
}
export interface CalendarWeek { week_number: number; date_from: string; date_to: string }
export interface TermWeeks {
  term: { id: number; name_ar: string; year_name_ar: string; start_date: string; end_date: string };
  total_weeks: number;
  weeks: CalendarWeek[];
}

export type ReportKind = 'progress' | 'attendance';

export interface ReportParams {
  college_id: number;
  dept_id: number;
  term_id: number;
  week: number;
  level_id?: number;
  cohort_id?: number;
  campus_id?: number;
}

export interface FilterNames {
  college_name: string;
  dept_name: string;
  level_label: string;
  cohort_name: string;
  campus_name: string;
  year_name?: string;
  term_name?: string;
}

export interface ProgressCourse {
  course_name_en: string;
  course_code: string;
  instructor: string;
  ta: string;
  total_lectures_all: number;
  present_lectures: number;
  total_labs_all: number;
  present_labs: number;
  total_midterm: number;
  total_quiz: number;
  total_seminar: number;
  total_test: number;
  has_lab: number | boolean;
  teaching_mode: string | null;
}
export interface ProgressCohort { id: number; name: string; courses: ProgressCourse[] }
export interface ProgressDepartment { id: number; name_ar: string; code: string; cohorts: ProgressCohort[] }
export interface ProgressCollege { id: number; name_ar: string; departments: ProgressDepartment[] }
export interface ProgressReport {
  university: { name_ar: string };
  period: { week_number: number; date_from: string; date_to: string };
  term: { id: number; name_ar: string; year_name_ar: string; start_date: string; end_date: string; total_weeks: number };
  filters: FilterNames;
  colleges: ProgressCollege[];
}

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';
export interface AttendanceRecord {
  date: string;
  day_name: string;
  status: AttendanceStatus;
  status_label: string;
  lectures_delivered: number;
  notes: string;
}
export interface AttendanceSummary { present: number; absent: number; late: number; excused: number }
export interface AttendanceCourse {
  course_name_en: string;
  course_code: string;
  has_lab: number | boolean;
  instructor: string;
  ta: string;
  teaching_mode: string | null;
  records: AttendanceRecord[];
  summary: AttendanceSummary & { lectures_delivered: number };
}
export interface AttendanceTotals extends AttendanceSummary { records: number; lectures_delivered: number }
export interface AttendanceCohort {
  id: number;
  name: string;
  dept_name_ar: string;
  level_number: number;
  courses: AttendanceCourse[];
  totals: AttendanceTotals;
}
export interface AttendanceReport {
  university: { name_ar: string };
  filters: FilterNames;
  term: { id: number; name_ar: string; year_name_ar: string; start_date: string; end_date: string; total_weeks: number };
  week: CalendarWeek;
  total_weeks: number;
  cohorts: AttendanceCohort[];
  grandTotals: AttendanceTotals;
}
