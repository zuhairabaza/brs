import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, fonts, radius, space } from '../theme';

type Variant = 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';

interface Props {
  label: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  fullWidth?: boolean;
  size?: 'md' | 'sm';
}

const VARIANT_STYLES: Record<Variant, { bg: string; border?: string; text: string }> = {
  primary: { bg: colors.primary, text: colors.white },
  secondary: { bg: colors.secondary, text: colors.white },
  outline: { bg: 'transparent', border: colors.primary, text: colors.primary },
  danger: { bg: colors.danger, text: colors.white },
  ghost: { bg: 'transparent', text: colors.primary },
};

export function Button({ label, onPress, variant = 'primary', disabled, loading, icon, fullWidth = true, size = 'md' }: Props) {
  const style = VARIANT_STYLES[variant];
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        size === 'sm' && styles.sm,
        {
          backgroundColor: style.bg,
          borderColor: style.border || 'transparent',
          borderWidth: style.border ? 1.5 : 0,
          opacity: isDisabled ? 0.55 : pressed ? 0.85 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
      ]}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator color={style.text} size="small" />
        ) : (
          <>
            {icon ? <Ionicons name={icon} size={size === 'sm' ? 16 : 19} color={style.text} style={styles.icon} /> : null}
            <Text style={[styles.label, size === 'sm' && styles.labelSm, { color: style.text }]}>{label}</Text>
          </>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.md, paddingVertical: 13, paddingHorizontal: space.lg, justifyContent: 'center', alignItems: 'center' },
  sm: { paddingVertical: 9, paddingHorizontal: space.md },
  // With forced RTL, 'row' already flows right-to-left.
  content: { flexDirection: 'row', alignItems: 'center' },
  icon: { marginStart: 6 },
  label: { fontFamily: fonts.semibold, fontSize: 15 },
  labelSm: { fontSize: 13 },
});
