import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Card, Chip } from '../components/Common';
import { SelectField } from '../components/SelectField';
import { useAuth } from '../context/AuthContext';
import { lookupsApi } from '../api/lookups';
import type { Campus } from '../api/types';
import { colors, fonts, radius, space } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { ROLE_LABELS } from '../utils/labels';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const REPORT_CARDS: { kind: 'progress' | 'attendance'; title: string; subtitle: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { kind: 'progress', title: 'تقرير سير الدراسة الأسبوعي', subtitle: 'المحاضرات والمعامل والاختبارات لكل مقرر وفق الدفعة', icon: 'book-outline' },
  { kind: 'attendance', title: 'تقرير الحضور الأسبوعي', subtitle: 'سجل حضور الأساتذة تفصيليًا لكل مقرر خلال الأسبوع', icon: 'checkmark-done-circle-outline' },
];

export default function HomeScreen({ navigation }: Props) {
  const { user, campusId, setCampusId, isCampusRestricted } = useAuth();
  const [campuses, setCampuses] = useState<Campus[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const canPickCampus = !isCampusRestricted && (user?.role === 'admin' || user?.role === 'viewer' || user?.role === 'dean');

  const loadCampuses = useCallback(async () => {
    if (!canPickCampus) return;
    try {
      setCampuses(await lookupsApi.campuses());
    } catch {
      // campus filter is a convenience, not critical
    }
  }, [canPickCampus]);

  useEffect(() => {
    loadCampuses();
  }, [loadCampuses]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadCampuses();
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
    >
      <Card>
        <View style={styles.userRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{(user?.full_name || '؟').trim().charAt(0)}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.full_name}</Text>
            <Text style={styles.userRole}>{ROLE_LABELS[user?.role ?? 'viewer']}</Text>
          </View>
        </View>
        <View style={styles.chipsRow}>
          {user?.college_name ? <Chip label={user.college_name} /> : null}
          {isCampusRestricted && user?.campus_name ? <Chip label={user.campus_name} /> : null}
        </View>
      </Card>

      {canPickCampus ? (
        <Card style={{ marginTop: space.md }}>
          <SelectField
            label="المجمع"
            placeholder="كل المجمعات"
            value={campusId ? String(campusId) : null}
            allowClear
            clearLabel="كل المجمعات"
            options={campuses.map((c) => ({ value: String(c.id), label: c.name_ar }))}
            onChange={(v) => setCampusId(v ? Number(v) : null)}
          />
        </Card>
      ) : null}

      <Text style={styles.sectionTitle}>التقارير المتاحة</Text>

      {REPORT_CARDS.map((c) => (
        <Pressable key={c.kind} testID={`report-${c.kind}`} onPress={() => navigation.navigate('ReportFilters', { kind: c.kind })}>
          <Card style={styles.reportCard}>
            <View style={styles.reportCardRow}>
              <View style={styles.reportIconWrap}>
                <Ionicons name={c.icon} size={26} color={colors.primary} />
              </View>
              <View style={styles.reportTextWrap}>
                <Text style={styles.reportTitle}>{c.title}</Text>
                <Text style={styles.reportSubtitle}>{c.subtitle}</Text>
              </View>
              <Ionicons name="chevron-back" size={20} color={colors.muted} />
            </View>
          </Card>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.lg, paddingBottom: space.xl * 2 },
  userRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.tint, alignItems: 'center', justifyContent: 'center', marginEnd: space.md },
  avatarText: { fontFamily: fonts.bold, fontSize: 20, color: colors.primary },
  userInfo: { flex: 1 },
  userName: { fontFamily: fonts.bold, fontSize: 16, color: colors.text },
  userRole: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, marginTop: 2 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: space.md },
  sectionTitle: { fontFamily: fonts.bold, fontSize: 15, color: colors.text, marginTop: space.lg, marginBottom: space.sm },
  reportCard: { marginBottom: space.md },
  reportCardRow: { flexDirection: 'row', alignItems: 'center' },
  reportIconWrap: { width: 52, height: 52, borderRadius: radius.md, backgroundColor: colors.tintSoft, alignItems: 'center', justifyContent: 'center', marginEnd: space.md },
  reportTextWrap: { flex: 1 },
  reportTitle: { fontFamily: fonts.bold, fontSize: 15, color: colors.text },
  reportSubtitle: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted, marginTop: 4 },
});
