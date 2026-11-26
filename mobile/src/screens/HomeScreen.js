import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { COLORS, SPACING } from '../utils/theme';
import { APP_VERSION } from '../config';

const ROLE_MAP = {
  admin: 'مدير النظام',
  coordinator: 'منسق',
  viewer: 'مشاهد',
};

export default function HomeScreen({ navigation }) {
  const { user, logout } = useAuth();

  function handleLogout() {
    Alert.alert('تسجيل الخروج', 'هل أنت متأكد من تسجيل الخروج؟', [
      { text: 'إلغاء', style: 'cancel' },
      { text: 'خروج', onPress: logout, style: 'destructive' },
    ]);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.uniName}>جامعة البيان</Text>
        <Text style={styles.appName}>نظام إدارة التقارير الأكاديمية</Text>
      </View>

      <View style={styles.userCard}>
        <Text style={styles.welcomeText}>مرحباً، {user?.full_name || user?.username}</Text>
        <Text style={styles.roleText}>{ROLE_MAP[user?.role] || user?.role}</Text>
        {user?.campus_name ? (
          <Text style={styles.campusText}>الفرع: {user.campus_name}</Text>
        ) : null}
        {user?.department_code ? (
          <Text style={styles.deptText}>القسم: {user.department_code}</Text>
        ) : null}
      </View>

      <Text style={styles.sectionTitle}>التقارير</Text>

      <TouchableOpacity
        style={styles.reportCard}
        onPress={() => navigation.navigate('ProgressReport')}
      >
        <View style={[styles.iconCircle, { backgroundColor: COLORS.primary }]}>
          <Text style={styles.iconText}>📊</Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle}>تقرير سير الدراسة الأسبوعي</Text>
          <Text style={styles.cardDesc}>عرض المحاضرات والمعامل والنشاطات لكل مقرر</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.reportCard}
        onPress={() => navigation.navigate('AttendanceReport')}
      >
        <View style={[styles.iconCircle, { backgroundColor: COLORS.success }]}>
          <Text style={styles.iconText}>📋</Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle}>تقرير الحضور الأسبوعي</Text>
          <Text style={styles.cardDesc}>عرض سجلات حضور وغياب الأساتذة</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>تسجيل الخروج</Text>
      </TouchableOpacity>

      <Text style={styles.version}>BRS Mobile v{APP_VERSION}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    padding: SPACING.lg,
  },
  header: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    marginBottom: SPACING.lg,
  },
  uniName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  appName: {
    fontSize: 13,
    color: COLORS.white,
    opacity: 0.8,
    marginTop: SPACING.xs,
  },
  userCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  welcomeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },
  roleText: {
    fontSize: 13,
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
  campusText: {
    fontSize: 13,
    color: COLORS.primary,
    textAlign: 'center',
    marginTop: SPACING.xs,
    fontWeight: '600',
  },
  deptText: {
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  reportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SPACING.md,
  },
  iconText: {
    fontSize: 24,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  cardDesc: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  logoutBtn: {
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: 10,
    padding: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.xl,
  },
  logoutText: {
    color: COLORS.danger,
    fontSize: 14,
    fontWeight: '600',
  },
  version: {
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: SPACING.xl,
    fontSize: 12,
    opacity: 0.6,
  },
});
