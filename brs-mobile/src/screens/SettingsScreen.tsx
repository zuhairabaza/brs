import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Button } from '../components/Button';
import { Card, SectionLabel } from '../components/Common';
import { TextField } from '../components/TextField';
import { useAuth } from '../context/AuthContext';
import { colors, fonts, space } from '../theme';
import { ROLE_LABELS } from '../utils/labels';

export default function SettingsScreen() {
  const { user, apiUrl, updateApiUrl, logout } = useAuth();
  const [serverDraft, setServerDraft] = useState(apiUrl);
  const [saved, setSaved] = useState(false);

  const onSaveServer = async () => {
    await updateApiUrl(serverDraft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const onLogout = () => {
    Alert.alert('تسجيل الخروج', 'هل تريد تسجيل الخروج من التطبيق؟', [
      { text: 'إلغاء', style: 'cancel' },
      { text: 'تسجيل الخروج', style: 'destructive', onPress: () => logout() },
    ]);
  };

  const rows: [string, string | null | undefined][] = [
    ['الاسم', user?.full_name],
    ['اسم المستخدم', user?.username],
    ['الصلاحية', ROLE_LABELS[user?.role ?? 'viewer']],
    ['الكلية', user?.college_name],
    ['المجمع', user?.campus_name],
  ];

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.content}>
      <Card>
        <SectionLabel text="بيانات المستخدم" />
        {rows
          .filter(([, v]) => !!v)
          .map(([label, value]) => (
            <View key={label} style={styles.row}>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.value}>{value}</Text>
            </View>
          ))}
      </Card>

      <Card style={{ marginTop: space.md }}>
        <SectionLabel text="إعدادات الخادم" />
        <TextField
          label="عنوان خادم النظام"
          icon="link-outline"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          value={serverDraft}
          onChangeText={setServerDraft}
        />
        {saved ? (
          <View style={styles.savedRow}>
            <Ionicons name="checkmark-circle" size={16} color={colors.success} />
            <Text style={styles.savedText}>تم حفظ عنوان الخادم</Text>
          </View>
        ) : null}
        <Button label="حفظ" variant="outline" size="sm" onPress={onSaveServer} />
      </Card>

      <View style={{ height: space.xl }} />
      <Button label="تسجيل الخروج" variant="danger" icon="log-out-outline" onPress={onLogout} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.lg, paddingBottom: space.xl * 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.bg },
  label: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted },
  value: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
  savedRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: space.md },
  savedText: { fontFamily: fonts.regular, fontSize: 12, color: colors.success },
});
