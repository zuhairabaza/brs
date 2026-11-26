import type { ReportKind, ReportParams } from '../api/types';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  ReportFilters: { kind: ReportKind };
  ReportView: { kind: ReportKind; params: ReportParams; title: string };
  Settings: undefined;
};
