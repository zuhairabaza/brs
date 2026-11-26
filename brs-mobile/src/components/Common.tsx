import React from 'react';
import { StyleSheet, Text, View, ViewProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, fonts, radius, shadow, space } from '../theme';

export function Card({ style, children, ...rest }: ViewProps) {
  return (
    <View style={[styles.card, style]} {...rest}>
      {children}
    </View>
  );
}

export function Chip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  return (
    <View style={styles.errorBanner}>
      <Ionicons name="alert-circle" size={18} color={colors.danger} />
      <Text style={styles.errorText}>{message}</Text>
    </View>
  );
}

export function SectionLabel({ text }: { text: string }) {
  return <Text style={styles.sectionLabel}>{text}</Text>;
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: space.lg, ...shadow },
  chip: {
    backgroundColor: colors.tintSoft,
    borderColor: colors.tint,
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  chipText: { fontFamily: fonts.semibold, fontSize: 12, color: colors.primary },
  errorBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.dangerBg, borderRadius: radius.md, padding: space.md, gap: 8 },
  errorText: { flex: 1, fontFamily: fonts.regular, fontSize: 13, color: colors.danger },
  sectionLabel: { fontFamily: fonts.bold, fontSize: 13, color: colors.muted, marginBottom: space.sm, marginTop: space.sm },
});
