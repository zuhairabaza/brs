import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../utils/theme';

export default function ReportCard({ course }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.courseName}>{course.course_name_en}</Text>
        <Text style={styles.courseCode}>{course.course_code}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>الأستاذ:</Text>
        <Text style={styles.value}>{course.instructor || '-'}</Text>
      </View>

      {course.ta ? (
        <View style={styles.infoRow}>
          <Text style={styles.label}>مساعد التدريس:</Text>
          <Text style={styles.value}>{course.ta}</Text>
        </View>
      ) : null}

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{course.total_lectures_all}</Text>
          <Text style={styles.statLabel}>المحاضرات الكلى</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{course.present_lectures}</Text>
          <Text style={styles.statLabel}>المحاضرات</Text>
        </View>
        {course.has_lab ? (
          <>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{course.total_labs_all}</Text>
              <Text style={styles.statLabel}>المعامل الكلى</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{course.present_labs}</Text>
              <Text style={styles.statLabel}>المعامل</Text>
            </View>
          </>
        ) : null}
      </View>

      <View style={styles.activitiesRow}>
        <View style={styles.activityItem}>
          <Text style={styles.activityValue}>{course.total_midterm}</Text>
          <Text style={styles.activityLabel}>Mid-term</Text>
        </View>
        <View style={styles.activityItem}>
          <Text style={styles.activityValue}>{course.total_seminar}</Text>
          <Text style={styles.activityLabel}>Seminars</Text>
        </View>
        <View style={styles.activityItem}>
          <Text style={styles.activityValue}>{course.total_test}</Text>
          <Text style={styles.activityLabel}>Test</Text>
        </View>
        <View style={styles.activityItem}>
          <Text style={styles.activityValue}>{course.total_quiz}</Text>
          <Text style={styles.activityLabel}>Quiz</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  header: {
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
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  label: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  value: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '500',
    flex: 1,
    textAlign: 'left',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: 10,
    color: COLORS.textLight,
    marginTop: 2,
  },
  activitiesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.bg,
    borderRadius: 8,
    padding: SPACING.sm,
  },
  activityItem: {
    alignItems: 'center',
  },
  activityValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.accent,
  },
  activityLabel: {
    fontSize: 10,
    color: COLORS.textLight,
    marginTop: 2,
  },
});
