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
import WeekSelector from '../components/WeekSelector';
import { COLORS, SPACING } from '../utils/theme';

const STATUS_MAP = {
  present: { label: 'حاضر', color: COLORS.success },
  absent: { label: 'غائب', color: COLORS.danger },
  late: { label: 'متأخر', color: COLORS.warning },
  excused: { label: 'بعذر', color: COLORS.info },
};

export default function AttendanceReport() {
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
      const res = await api.get(`/reports/attendance-weeks?term_id=${selTerm}`);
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

      const res = await api.get(`/reports/attendance-weekly?${params.toString()}`);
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
    if (selYear) {
      await loadTerms();
    }
    if (selTerm) {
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

  function getStatusColor(status) {
    return STATUS_MAP[status]?.color || COLORS.textLight;
  }

  function getStatusLabel(status) {
    return STATUS_MAP[status]?.label || status;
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
      <Text style={styles.screenTitle}>تقرير الحضور الأسبوعي</Text>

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
              تقرير الحضور الأسبوعي - الأسبوع {report.week?.week_number}
            </Text>
            <Text style={styles.reportDate}>
              الفترة: {report.week?.date_from} - {report.week?.date_to}
            </Text>
            <Text style={styles.reportTerm}>
              {report.term?.name_ar} | {report.term?.year_name_ar}
            </Text>
          </View>

          <View style={styles.totalsCard}>
            <Text style={styles.totalsTitle}>الملخص العام</Text>
            <View style={styles.totalsRow}>
              <View style={styles.totalItem}>
                <Text style={[styles.totalValue, { color: COLORS.success }]}>{report.grandTotals?.present || 0}</Text>
                <Text style={styles.totalLabel}>حاضر</Text>
              </View>
              <View style={styles.totalItem}>
                <Text style={[styles.totalValue, { color: COLORS.danger }]}>{report.grandTotals?.absent || 0}</Text>
                <Text style={styles.totalLabel}>غائب</Text>
              </View>
              <View style={styles.totalItem}>
                <Text style={[styles.totalValue, { color: COLORS.warning }]}>{report.grandTotals?.late || 0}</Text>
                <Text style={styles.totalLabel}>متأخر</Text>
              </View>
              <View style={styles.totalItem}>
                <Text style={[styles.totalValue, { color: COLORS.info }]}>{report.grandTotals?.excused || 0}</Text>
                <Text style={styles.totalLabel}>بعذر</Text>
              </View>
            </View>
          </View>

          {report.cohorts?.map((cohort) => (
            <View key={cohort.id} style={styles.cohortSection}>
              <View style={styles.cohortHeader}>
                <Text style={styles.cohortName}>{cohort.name}</Text>
                <Text style={styles.cohortDept}>{cohort.dept_name_ar} | المستوى {cohort.level_number}</Text>
              </View>

              {cohort.courses?.map((course, idx) => (
                <View key={idx} style={styles.courseCard}>
                  <View style={styles.courseHeader}>
                    <Text style={styles.courseName}>{course.course_name_en}</Text>
                    <Text style={styles.courseCode}>{course.course_code}</Text>
                  </View>

                  <View style={styles.courseInfo}>
                    <Text style={styles.courseLabel}>الأستاذ: {course.instructor || '-'}</Text>
                  </View>

                  {course.records?.length > 0 ? (
                    <View style={styles.recordsTable}>
                      <View style={styles.tableHeader}>
                        <Text style={[styles.tableHeaderText, { flex: 2 }]}>التاريخ</Text>
                        <Text style={[styles.tableHeaderText, { flex: 1 }]}>اليوم</Text>
                        <Text style={[styles.tableHeaderText, { flex: 1 }]}>الحالة</Text>
                        <Text style={[styles.tableHeaderText, { flex: 1 }]}>محاضرات</Text>
                      </View>
                      {course.records.map((rec, rIdx) => (
                        <View key={rIdx} style={styles.tableRow}>
                          <Text style={[styles.tableCell, { flex: 2 }]}>{rec.date}</Text>
                          <Text style={[styles.tableCell, { flex: 1 }]}>{rec.day_name}</Text>
                          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(rec.status) + '20' }]}>
                            <Text style={[styles.statusText, { color: getStatusColor(rec.status) }]}>
                              {getStatusLabel(rec.status)}
                            </Text>
                          </View>
                          <Text style={[styles.tableCell, { flex: 1, textAlign: 'center' }]}>{rec.lectures_delivered}</Text>
                        </View>
                      ))}
                    </View>
                  ) : (
                    <Text style={styles.noRecords}>لا توجد سجلات حضور لهذا الأسبوع</Text>
                  )}

                  {course.summary && (
                    <View style={styles.courseSummary}>
                      <Text style={styles.summaryLabel}>الملخص:</Text>
                      <Text style={[styles.summaryValue, { color: COLORS.success }]}>حاضر: {course.summary.present}</Text>
                      <Text style={[styles.summaryValue, { color: COLORS.danger }]}>غائب: {course.summary.absent}</Text>
                      <Text style={[styles.summaryValue, { color: COLORS.warning }]}>متأخر: {course.summary.late}</Text>
                      <Text style={[styles.summaryValue, { color: COLORS.info }]}>بعذر: {course.summary.excused}</Text>
                    </View>
                  )}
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
          <Text style={styles.emptyIcon}>📋</Text>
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
  totalsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  totalsTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  totalsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  totalItem: {
    alignItems: 'center',
  },
  totalValue: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  totalLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
  },
  cohortSection: {
    marginBottom: SPACING.lg,
  },
  cohortHeader: {
    backgroundColor: '#d4e6f1',
    padding: SPACING.md,
    borderRadius: 8,
    marginBottom: SPACING.sm,
    borderRightWidth: 4,
    borderRightColor: COLORS.primary,
  },
  cohortName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'right',
  },
  cohortDept: {
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: 'right',
    marginTop: SPACING.xs,
  },
  courseCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    marginHorizontal: SPACING.sm,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  courseName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primary,
    flex: 1,
    textAlign: 'right',
  },
  courseCode: {
    fontSize: 12,
    color: COLORS.textLight,
    marginLeft: SPACING.sm,
  },
  courseInfo: {
    marginBottom: SPACING.sm,
  },
  courseLabel: {
    fontSize: 12,
    color: COLORS.text,
  },
  recordsTable: {
    marginTop: SPACING.sm,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: COLORS.bg,
    padding: SPACING.sm,
    borderRadius: 6,
    marginBottom: SPACING.xs,
  },
  tableHeaderText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  tableCell: {
    fontSize: 12,
    color: COLORS.text,
    textAlign: 'center',
  },
  statusBadge: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  noRecords: {
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: 'center',
    padding: SPACING.md,
    fontStyle: 'italic',
  },
  courseSummary: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.bg,
    borderRadius: 6,
    padding: SPACING.sm,
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  summaryValue: {
    fontSize: 12,
    fontWeight: '600',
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
