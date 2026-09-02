import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { COLORS, SPACING } from '../utils/theme';

export default function HomeScreen({ navigation }) {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.uniName}>جامعة البيان</Text>
        <Text style={styles.appName}>نظام إدارة التقارير الأكاديمية</Text>
      </View>

      <View style={styles.userCard}>
        <Text style={styles.welcomeText}>مرحباً، {user?.full_name || user?.username}</Text>
        <Text style={styles.roleText}>
          {user?.role === 'admin' ? 'مدير النظام' : user?.role === 'coordinator' ? 'منسق' : 'مشاهد'}
        </Text>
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

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>تسجيل الخروج</Text>
      </TouchableOpacity>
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
});
