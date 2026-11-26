import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Button } from '../components/Button';
import { Card, ErrorBanner, SectionLabel } from '../components/Common';
import { SelectField } from '../components/SelectField';
import { useAuth } from '../context/AuthContext';
import { lookupsApi } from '../api/lookups';
import { ApiError } from '../api/http';
import type { AcademicTerm, AcademicYear, CalendarWeek, College, Cohort, Department, Level } from '../api/types';
import { colors, fonts, space } from '../theme';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ReportFilters'>;

const TITLES: Record<'progress' | 'attendance', string> = {
  progress: 'تقرير سير الدراسة الأسبوعي',
  attendance: 'تقرير الحضور الأسبوعي',
};

export default function ReportFiltersScreen({ route, navigation }: Props) {
  const { kind } = route.params;
  const { campusId, isCollegeScoped } = useAuth();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [colleges, setColleges] = useState<College[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);
  const [cohorts, setCohorts] = useState<Cohort[]>([]);
  const [years, setYears] = useState<AcademicYear[]>([]);
  const [terms, setTerms] = useState<AcademicTerm[]>([]);
  const [weeks, setWeeks] = useState<CalendarWeek[]>([]);
  const [totalWeeks, setTotalWeeks] = useState(0);

  const [collegeId, setCollegeId] = useState<string | null>(null);
  const [deptId, setDeptId] = useState<string | null>(null);
  const [levelId, setLevelId] = useState<string | null>(null);
  const [cohortId, setCohortId] = useState<string | null>(null);
  const [yearId, setYearId] = useState<string | null>(null);
  const [termId, setTermId] = useState<string | null>(null);
  const [week, setWeek] = useState<string | null>(null);

  const [termsLoading, setTermsLoading] = useState(false);
  const [weeksLoading, setWeeksLoading] = useState(false);
  const [weeksError, setWeeksError] = useState<string | null>(null);

  // Dependent selections are reset directly in the change handlers (not in
  // effects), so a stale child value can never be submitted.
  const onCollegeChange = (v: string) => {
    setCollegeId(v || null);
    setDeptId(null);
    setCohortId(null);
  };
  const onDeptChange = (v: string) => {
    setDeptId(v || null);
    setCohortId(null);
  };
  const onLevelChange = (v: string) => {
    setLevelId(v || null);
    setCohortId(null);
  };
  const onYearChange = (v: string) => {
    setYearId(v || null);
    setTerms([]);
    setTermId(null);
    setWeeks([]);
    setWeek(null);
  };
  const onTermChange = (v: string) => {
    setTermId(v || null);
    setWeeks([]);
    setWeek(null);
  };

  // ---- initial data load -------------------------------------------------
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const [c, d, l, co, y] = await Promise.all([
          lookupsApi.colleges(),
          lookupsApi.departments(),
          lookupsApi.levels(),
          lookupsApi.cohorts(campusId),
          lookupsApi.academicYears(),
        ]);
        setColleges(c);
        setDepartments(d);
        setLevels(l);
        setCohorts(co);
        setYears(y);

        if (c.length === 1 || isCollegeScoped) setCollegeId(c[0] ? String(c[0].id) : null);
        const active = y.find((yy) => !!yy.is_active) || y[0];
        if (active) setYearId(String(active.id));
      } catch (e) {
        setError(e instanceof ApiError ? e.message : 'تعذر تحميل بيانات الفلاتر');
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [campusId]);

  // ---- terms for selected year --------------------------------------------
  useEffect(() => {
    if (!yearId) return;
    let cancelled = false;
    (async () => {
      setTermsLoading(true);
      try {
        const rows = await lookupsApi.academicTerms(Number(yearId));
        if (cancelled) return;
        setTerms(rows);
        const active = rows.find((t) => !!t.is_active) || null;
        setTermId(active ? String(active.id) : null);
      } catch (e) {
        if (!cancelled) setError(e instanceof ApiError ? e.message : 'تعذر تحميل الفصول الدراسية');
      } finally {
        if (!cancelled) setTermsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [yearId]);

  // ---- weeks for selected term --------------------------------------------
  useEffect(() => {
    if (!termId) return;
    let cancelled = false;
    (async () => {
      setWeeksLoading(true);
      setWeeksError(null);
      try {
        const result =
          kind === 'progress' ? await lookupsApi.progressWeeks(Number(termId)) : await lookupsApi.attendanceWeeks(Number(termId));
        if (cancelled) return;
        setWeeks(result.weeks);
        setTotalWeeks(result.total_weeks);
        setWeek(null);
      } catch (e) {
        if (!cancelled) {
          setWeeks([]);
          setWeeksError(e instanceof ApiError ? e.message : 'تعذر حساب الأسابيع من التقويم الدراسي');
        }
      } finally {
        if (!cancelled) setWeeksLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [termId, kind]);

  // ---- derived option lists ------------------------------------------------
  const departmentOptions = useMemo(
    () => (collegeId ? departments.filter((d) => String(d.college_id) === collegeId) : []),
    [departments, collegeId]
  );
  const selectedDept = useMemo(() => departments.find((d) => String(d.id) === deptId) || null, [departments, deptId]);
  const selectedLevel = useMemo(() => levels.find((l) => String(l.id) === levelId) || null, [levels, levelId]);

  const cohortOptions = useMemo(() => {
    if (!selectedDept) return [];
    let list = cohorts.filter((c) => c.dept_code === selectedDept.code);
    if (selectedLevel) list = list.filter((c) => c.level_number === selectedLevel.level_number);
    return list;
  }, [cohorts, selectedDept, selectedLevel]);

  const canSubmit = !!(collegeId && deptId && termId && week);

  const onSubmit = () => {
    if (!canSubmit) return;
    navigation.navigate('ReportView', {
      kind,
      title: TITLES[kind],
      params: {
        college_id: Number(collegeId),
        dept_id: Number(deptId),
        term_id: Number(termId),
        week: Number(week),
        level_id: levelId ? Number(levelId) : undefined,
        cohort_id: cohortId ? Number(cohortId) : undefined,
        campus_id: campusId ?? undefined,
      },
    });
  };

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.content}>
      {error ? (
        <View style={{ marginBottom: space.md }}>
          <ErrorBanner message={error} />
        </View>
      ) : null}

      <Card>
        <SectionLabel text="نطاق التقرير" />
        <SelectField
          label="الكلية"
          placeholder="اختر الكلية"
          value={collegeId}
          disabled={loading || isCollegeScoped}
          options={colleges.map((c) => ({ value: String(c.id), label: `${c.name_ar} (${c.code})` }))}
          onChange={onCollegeChange}
        />
        <SelectField
          label="القسم"
          placeholder={collegeId ? 'اختر القسم' : 'اختر الكلية أولاً'}
          value={deptId}
          disabled={!collegeId}
          options={departmentOptions.map((d) => ({ value: String(d.id), label: `${d.name_ar} (${d.code})` }))}
          onChange={onDeptChange}
        />
        <SelectField
          label="المستوى"
          placeholder="كل المستويات"
          value={levelId}
          allowClear
          clearLabel="كل المستويات"
          options={levels.map((l) => ({ value: String(l.id), label: `المستوى ${l.level_number}` }))}
          onChange={onLevelChange}
        />
        <SelectField
          label="الدفعة"
          placeholder="كل الدفعات"
          value={cohortId}
          disabled={!deptId}
          allowClear
          clearLabel="كل الدفعات"
          options={cohortOptions.map((c) => ({
            value: String(c.id),
            label: c.campus_name ? `${c.name} (${c.campus_name})` : c.name,
            hint: `المستوى ${c.level_number}`,
          }))}
          onChange={(v) => setCohortId(v || null)}
        />
      </Card>

      <Card style={{ marginTop: space.md }}>
        <SectionLabel text="الفترة الزمنية" />
        <SelectField
          label="العام الدراسي"
          placeholder="اختر العام الدراسي"
          value={yearId}
          disabled={loading}
          options={years.map((y) => ({ value: String(y.id), label: y.name_ar }))}
          onChange={onYearChange}
        />
        <SelectField
          label="الفصل الدراسي"
          placeholder={yearId ? (termsLoading ? 'جاري التحميل...' : 'اختر الفصل الدراسي') : 'اختر العام أولاً'}
          value={termId}
          disabled={!yearId || termsLoading}
          options={terms.map((t) => ({ value: String(t.id), label: t.name_ar, hint: `${t.start_date} - ${t.end_date}` }))}
          onChange={onTermChange}
        />
        <SelectField
          label="الأسبوع (محسوب من التقويم الدراسي)"
          placeholder={!termId ? 'اختر الفصل الدراسي أولاً' : weeksLoading ? 'جاري الحساب...' : 'اختر الأسبوع'}
          value={week}
          disabled={!termId || weeksLoading || weeks.length === 0}
          options={weeks.map((w) => ({
            value: String(w.week_number),
            label: `الأسبوع ${w.week_number} من ${totalWeeks}`,
            hint: `${w.date_from} — ${w.date_to}`,
          }))}
          onChange={(v) => setWeek(v || null)}
        />
        {weeksError ? <ErrorBanner message={weeksError} /> : null}
      </Card>

      <View style={{ height: space.lg }} />
      <Button label="معاينة التقرير" icon="eye-outline" onPress={onSubmit} disabled={!canSubmit || loading} />
      {!canSubmit ? <Text style={styles.hint}>اختر الكلية والقسم والفصل الدراسي والأسبوع للمتابعة</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.lg, paddingBottom: space.xl * 2 },
  hint: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: space.sm },
});
