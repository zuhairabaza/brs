import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import api from '../api/client';
import ReportCard from '../components/ReportCard';
import WeekSelector from '../components/WeekSelector';
import { COLORS, SPACING } from '../utils/theme';

export default function ProgressReport() {
  const [colleges, setColleges] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [levels, setLevels] = useState([]);
  const [cohorts, setCohorts] = useState([]);
  const [years, setYears] = useState([]);
  const [terms, setTerms] = useState([]);
  const [weeks, setWeeks] = useState([]);
  const [totalWeeks, setTotalWeeks] = useState(0);

  const [selCollege, setSelCollege] = useState('');
  const [selDept, setSelDept] = useState('');
  const [selLevel, setSelLevel] = useState('');
  const [selCohort, setSelCohort] = useState('');
  const [selYear, setSelYear] = useState('');
  const [selTerm, setSelTerm] = useState('');
  const [selWeek, setSelWeek] = useState('');

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadBaseData();
  }, []);

  useEffect(() => {
    if (selYear) loadTerms();
  }, [selYear]);

  useEffect(() => {
    if (selTerm) loadWeeks();
  }, [selTerm]);

  useEffect(() => {
    if (selTerm && selWeek && selCollege && selDept) {
      loadReport();
    }
  }, [selTerm, selWeek, selCollege, selDept, selLevel, selCohort]);

  async function loadBaseData() {
    try {
      const [c, d, l, y, co] = await Promise.all([
        api.get('/colleges'),
        api.get('/departments'),
        api.get('/levels'),
        api.get('/academic-calendar/years'),
        api.get('/cohorts'),
      ]);
      setColleges(c.data);
      setDepartments(d.data);
      setLevels(l.data);
      setYears(y.data);
      setCohorts(co.data);
    } catch (e) {
      Alert.alert('خطأ', 'فشل تحميل البيانات');
    } finally {
      setLoadingData(false);
    }
  }

  async function loadTerms() {
    try {
      const res = await api.get(`/academic-calendar/terms?year_id=${selYear}`);
      setTerms(res.data);
      setSelTerm('');
      setWeeks([]);
      setSelWeek('');
    } catch (e) {
      console.error(e);
    }
  }

  async function loadWeeks() {
    try {
      const res = await api.get(`/reports/calendar-weeks?term_id=${selTerm}`);
      setWeeks(res.data.weeks);
      setTotalWeeks(res.data.total_weeks);
      setSelWeek('');
    } catch (e) {
      console.error(e);
    }
  }

  async function loadReport() {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        college_id: selCollege,
        dept_id: selDept,
        term_id: selTerm,
        week: selWeek,
      });
      if (selLevel) params.set('level_id', selLevel);
      if (selCohort) params.set('cohort_id', selCohort);

      const res = await api.get(`/reports/weekly?${params.toString()}`);
      setReport(res.data);
    } catch (e) {
      Alert.alert('خطأ', 'فشل تحميل التقرير');
      setReport(null);
    } finally {
      setLoading(false);
    }
  }

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadBaseData();
    if (selTerm) {
      await loadTerms();
      await loadWeeks();
    }
    if (selTerm && selWeek && selCollege && selDept) {
      await loadReport();
    }
    setRefreshing(false);
  }, [selYear, selTerm, selWeek, selCollege, selDept, selLevel, selCohort]);

  function getFilteredDepts() {
    if (!selCollege) return [];
    return departments.filter((d) => d.college_id == selCollege);
  }

  function getFilteredCohorts() {
    if (!selDept) return [];
    const dept = departments.find((d) => d.id == selDept);
    if (!dept) return [];
    let filtered = cohorts.filter((c) => c.dept_code === dept.code);
    if (selLevel) {
      filtered = filtered.filter((c) => c.level_number == selLevel);
    }
    return filtered;
  }

  function handleCollegeSelect(id) {
    setSelCollege(id);
    setSelDept('');
    setSelLevel('');
    setSelCohort('');
    setReport(null);
  }

  function handleDeptSelect(id) {
    setSelDept(id);
    setSelLevel('');
    setSelCohort('');
    setReport(null);
  }

  function handleLevelSelect(id) {
    setSelLevel(selLevel === id ? '' : id);
    setSelCohort('');
    setReport(null);
  }

  function handleCohortSelect(id) {
    setSelCohort(selCohort === id ? '' : id);
    setReport(null);
  }

  if (loadingData) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>جاري تحميل البيانات...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />}
    >
      <Text style={styles.screenTitle}>تقرير سير الدراسة الأسبوعي</Text>

      <View style={styles.filterSection}>
        <Text style={styles.sectionLabel}>الفلاتر</Text>

        <Text style={styles.filterLabel}>الكلية:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
          {colleges.map((c) => (
            <TouchableOpacity
              key={c.id}
              style={[styles.filterChip, selCollege == c.id && styles.filterChipActive]}
              onPress={() => handleCollegeSelect(c.id)}
            >
              <Text style={[styles.filterChipText, selCollege == c.id && styles.filterChipTextActive]}>
                {c.name_ar}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {selCollege ? (
          <>
            <Text style={styles.filterLabel}>القسم:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
              {getFilteredDepts().map((d) => (
                <TouchableOpacity
                  key={d.id}
                  style={[styles.filterChip, selDept == d.id && styles.filterChipActive]}
                  onPress={() => handleDeptSelect(d.id)}
                >
                  <Text style={[styles.filterChipText, selDept == d.id && styles.filterChipTextActive]}>
                    {d.name_ar}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        ) : null}

        {selDept ? (
          <>
            <Text style={styles.filterLabel}>المستوى:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
              {levels.map((l) => (
                <TouchableOpacity
                  key={l.id}
                  style={[styles.filterChip, selLevel == l.id && styles.filterChipActive]}
                  onPress={() => handleLevelSelect(l.id)}
                >
                  <Text style={[styles.filterChipText, selLevel == l.id && styles.filterChipTextActive]}>
                    {l.name_ar}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        ) : null}

        {selDept ? (
          <>
            <Text style={styles.filterLabel}>الفوج:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
              {getFilteredCohorts().map((co) => (
                <TouchableOpacity
                  key={co.id}
                  style={[styles.filterChip, selCohort == co.id && styles.filterChipActive]}
                  onPress={() => handleCohortSelect(co.id)}
                >
                  <Text style={[styles.filterChipText, selCohort == co.id && styles.filterChipTextActive]}>
                    {co.name}
                  </Text>
                </TouchableOpacity>
              ))}
              {getFilteredCohorts().length === 0 ? (
                <Text style={styles.noDataText}>لا توجد فوج</Text>
              ) : null}
            </ScrollView>
          </>
        ) : null}

        <Text style={styles.filterLabel}>العام الدراسي:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
          {years.map((y) => (
            <TouchableOpacity
              key={y.id}
              style={[styles.filterChip, selYear == y.id && styles.filterChipActive]}
              onPress={() => { setSelYear(y.id); setSelTerm(''); setWeeks([]); setSelWeek(''); setReport(null); }}
            >
              <Text style={[styles.filterChipText, selYear == y.id && styles.filterChipTextActive]}>
                {y.name_ar}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {terms.length > 0 ? (
          <>
            <Text style={styles.filterLabel}>الفصل الدراسي:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
              {terms.map((t) => (
                <TouchableOpacity
                  key={t.id}
                  style={[styles.filterChip, selTerm == t.id && styles.filterChipActive]}
                  onPress={() => { setSelTerm(t.id); setWeeks([]); setSelWeek(''); setReport(null); }}
                >
                  <Text style={[styles.filterChipText, selTerm == t.id && styles.filterChipTextActive]}>
                    {t.name_ar}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        ) : null}

        {weeks.length > 0 ? (
          <WeekSelector
            weeks={weeks}
            selectedWeek={selWeek}
            onSelect={setSelWeek}
            totalWeeks={totalWeeks}
          />
        ) : null}
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>جاري تحميل التقرير...</Text>
        </View>
      ) : report ? (
        <View>
          <View style={styles.reportHeader}>
            <Text style={styles.reportTitle}>{report.university?.name_ar}</Text>
            <Text style={styles.reportSubtitle}>
              تقرير سير الدراسة الأسبوعي {report.period?.week_number}
            </Text>
            <Text style={styles.reportDate}>
              الفترة: {report.period?.date_from} - {report.period?.date_to}
            </Text>
            <Text style={styles.reportTerm}>
              {report.term?.name_ar} | {report.term?.year_name_ar} | {report.term?.total_weeks} أسابيع
            </Text>
          </View>

          {report.colleges?.map((college) => (
            <View key={college.id}>
              <Text style={styles.collegeTitle}>{college.name_ar}</Text>
              {college.departments?.map((dept) => (
                <View key={dept.id}>
                  <Text style={styles.deptTitle}>{dept.name_ar}</Text>
                  {dept.cohorts?.map((cohort) => (
                    <View key={cohort.id}>
                      <Text style={styles.cohortTitle}>{cohort.name}</Text>
                      {cohort.courses?.map((course, idx) => (
                        <ReportCard key={idx} course={course} />
                      ))}
                    </View>
                  ))}
                </View>
              ))}
            </View>
          ))}
        </View>
      ) : selWeek ? (
        <View style={styles.emptyState}>
          <ActivityIndicator size="small" color={COLORS.primary} />
          <Text style={styles.emptyText}>جاري تحميل التقرير...</Text>
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📊</Text>
          <Text style={styles.emptyText}>اختر الفلاتر والأسبوع لعرض التقرير</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    padding: SPACING.md,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xxl,
  },
  loadingText: {
    marginTop: SPACING.md,
    color: COLORS.textLight,
    fontSize: 14,
  },
  screenTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  filterSection: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
    marginTop: SPACING.sm,
    textAlign: 'right',
  },
  chipsScroll: {
    flexGrow: 0,
    marginBottom: SPACING.sm,
  },
  filterChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    marginRight: SPACING.sm,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: 13,
    color: COLORS.text,
  },
  filterChipTextActive: {
    color: COLORS.white,
    fontWeight: '600',
  },
  noDataText: {
    fontSize: 12,
    color: COLORS.textLight,
    fontStyle: 'italic',
    paddingVertical: SPACING.sm,
  },
  reportHeader: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    alignItems: 'center',
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  reportSubtitle: {
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.9,
    marginTop: SPACING.xs,
  },
  reportDate: {
    fontSize: 12,
    color: COLORS.white,
    opacity: 0.8,
    marginTop: SPACING.xs,
  },
  reportTerm: {
    fontSize: 12,
    color: COLORS.white,
    opacity: 0.8,
    marginTop: SPACING.xs,
  },
  collegeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
    backgroundColor: COLORS.primary,
    padding: SPACING.sm,
    borderRadius: 8,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  deptTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.white,
    backgroundColor: COLORS.primaryLight,
    padding: SPACING.sm,
    borderRadius: 6,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  cohortTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.primary,
    backgroundColor: '#d4e6f1',
    padding: SPACING.sm,
    borderRadius: 6,
    marginBottom: SPACING.sm,
    marginHorizontal: SPACING.sm,
    borderRightWidth: 3,
    borderRightColor: COLORS.primary,
  },
  emptyState: {
    alignItems: 'center',
    padding: SPACING.xxl * 2,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.md,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'center',
  },
});
