import { Directory, File, Paths } from 'expo-file-system';
import { getToken, http } from './http';
import type { AttendanceReport, ProgressReport, ReportKind, ReportParams } from './types';

function toQuery(p: ReportParams) {
  return {
    college_id: p.college_id,
    dept_id: p.dept_id,
    term_id: p.term_id,
    week: p.week,
    level_id: p.level_id,
    cohort_id: p.cohort_id,
    campus_id: p.campus_id,
  };
}

const PATHS: Record<ReportKind, { json: string; preview: string; pdf: string }> = {
  progress: { json: '/reports/weekly', preview: '/reports/weekly/preview', pdf: '/reports/weekly/pdf' },
  attendance: {
    json: '/reports/attendance-weekly',
    preview: '/reports/attendance-weekly/preview',
    pdf: '/reports/attendance-weekly/pdf',
  },
};

export const reportsApi = {
  getProgress: (p: ReportParams) => http.get<ProgressReport>(PATHS.progress.json, toQuery(p)),
  getAttendance: (p: ReportParams) => http.get<AttendanceReport>(PATHS.attendance.json, toQuery(p)),

  /** Absolute URL of the server-rendered HTML preview, to hand to a WebView. */
  previewUrl: (kind: ReportKind, p: ReportParams) => http.buildUrl(PATHS[kind].preview, toQuery(p)),

  /** Auth header to pass alongside the preview URL (WebView source.headers). */
  authHeader(): Record<string, string> {
    const token = getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  },

  /** Downloads the server-generated PDF into the cache directory and returns the local file. */
  async downloadPdf(kind: ReportKind, p: ReportParams, suggestedName: string): Promise<File> {
    const url = http.buildUrl(PATHS[kind].pdf, toQuery(p));
    const token = getToken();
    const dir = new Directory(Paths.cache, 'brs-reports');
    try {
      dir.create({ intermediates: true, idempotent: true });
    } catch {
      // directory may already exist
    }
    const destination = new File(dir, suggestedName);
    try {
      return await File.downloadFileAsync(url, destination, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        idempotent: true,
      });
    } catch {
      throw new Error('تعذر توليد ملف PDF، يرجى المحاولة مرة أخرى');
    }
  },
};
