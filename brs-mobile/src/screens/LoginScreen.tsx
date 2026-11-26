import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '../components/Button';
import { ErrorBanner } from '../components/Common';
import { TextField } from '../components/TextField';
import { useAuth } from '../context/AuthContext';
import { ApiError } from '../api/http';
import { colors, fonts, radius, space } from '../theme';

export default function LoginScreen() {
  const { login, apiUrl, updateApiUrl } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showServer, setShowServer] = useState(false);
  const [serverDraft, setServerDraft] = useState(apiUrl);

  const onSubmit = async () => {
    if (!username.trim() || !password) {
      setError('يرجى إدخال اسم المستخدم وكلمة المرور');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await login(username.trim(), password);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'تعذر تسجيل الدخول، حاول مرة أخرى');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.flex}>
      <SafeAreaView style={styles.flex}>
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={20}>
          <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            <View style={styles.brand}>
              <View style={styles.logoCircle}>
                <Ionicons name="school" size={38} color={colors.white} />
              </View>
              <Text style={styles.uniName}>جامعة البيان</Text>
              <Text style={styles.uniSub}>تقرير سير الدراسة الأسبوعي</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>تسجيل الدخول</Text>

              <TextField
                label="اسم المستخدم"
                icon="person-outline"
                autoCapitalize="none"
                autoCorrect={false}
                value={username}
                onChangeText={setUsername}
                placeholder="أدخل اسم المستخدم"
                returnKeyType="next"
                testID="login-username"
              />
              <TextField
                label="كلمة المرور"
                icon="lock-closed-outline"
                isPassword
                value={password}
                onChangeText={setPassword}
                placeholder="أدخل كلمة المرور"
                returnKeyType="done"
                onSubmitEditing={onSubmit}
                testID="login-password"
              />

              {error ? (
                <View style={{ marginBottom: space.md }}>
                  <ErrorBanner message={error} />
                </View>
              ) : null}

              <Button label="تسجيل الدخول" onPress={onSubmit} loading={loading} />

              <Pressable style={styles.serverToggle} onPress={() => setShowServer((s) => !s)}>
                <Ionicons name="server-outline" size={14} color={colors.muted} />
                <Text style={styles.serverToggleText}>إعدادات الخادم</Text>
                <Ionicons name={showServer ? 'chevron-up' : 'chevron-down'} size={14} color={colors.muted} />
              </Pressable>

              {showServer ? (
                <View style={styles.serverBox}>
                  <TextField
                    label="عنوان خادم النظام"
                    icon="link-outline"
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType="url"
                    value={serverDraft}
                    onChangeText={setServerDraft}
                    placeholder="http://192.168.8.34:3000"
                  />
                  <Button label="حفظ عنوان الخادم" variant="outline" size="sm" onPress={() => updateApiUrl(serverDraft)} />
                </View>
              ) : null}
            </View>

            <Text style={styles.footer}>جامعة البيان &copy; عرض التقارير فقط</Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flexGrow: 1, padding: space.xl, justifyContent: 'center' },
  brand: { alignItems: 'center', marginBottom: space.xl },
  logoCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.md,
  },
  uniName: { fontFamily: fonts.bold, fontSize: 24, color: colors.white },
  uniSub: { fontFamily: fonts.regular, fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  card: { backgroundColor: colors.white, borderRadius: radius.lg, padding: space.xl },
  cardTitle: { fontFamily: fonts.bold, fontSize: 18, color: colors.text, textAlign: 'center', marginBottom: space.lg },
  serverToggle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: space.lg, paddingVertical: 6 },
  serverToggleText: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted },
  serverBox: { marginTop: space.sm },
  footer: { fontFamily: fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.75)', textAlign: 'center', marginTop: space.xl },
});
