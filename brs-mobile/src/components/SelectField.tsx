import React, { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, space } from '../theme';

export interface SelectOption {
  value: string;
  label: string;
  hint?: string;
}

interface Props {
  label: string;
  placeholder: string;
  value: string | null;
  options: SelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  searchable?: boolean;
  allowClear?: boolean;
  clearLabel?: string;
}

export function SelectField({
  label,
  placeholder,
  value,
  options,
  onChange,
  disabled,
  searchable = false,
  allowClear = false,
  clearLabel = 'الكل',
}: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const selected = options.find((o) => o.value === value);
  const filtered = useMemo(() => {
    if (!query.trim()) return options;
    const q = query.trim().toLowerCase();
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  const close = () => {
    setOpen(false);
    setQuery('');
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <Pressable onPress={() => !disabled && setOpen(true)} style={[styles.field, disabled && styles.fieldDisabled]}>
        <Text style={[styles.fieldText, !selected && styles.placeholder]} numberOfLines={1}>
          {selected ? selected.label : placeholder}
        </Text>
        <Ionicons name="chevron-down" size={16} color={disabled ? colors.border : colors.muted} />
      </Pressable>

      <Modal visible={open} animationType="slide" transparent onRequestClose={close}>
        <Pressable style={styles.backdrop} onPress={close} />
        <SafeAreaView style={styles.sheet} edges={['bottom']}>
          <View style={styles.sheetHandle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>{label}</Text>
            <Pressable onPress={close} hitSlop={10}>
              <Ionicons name="close" size={22} color={colors.muted} />
            </Pressable>
          </View>

          {searchable ? (
            <View style={styles.searchRow}>
              <Ionicons name="search" size={16} color={colors.muted} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="بحث..."
                placeholderTextColor={colors.muted}
                style={styles.searchInput}
              />
            </View>
          ) : null}

          <FlatList
            data={filtered}
            keyExtractor={(item) => item.value}
            keyboardShouldPersistTaps="handled"
            ListHeaderComponent={
              allowClear ? (
                <Pressable
                  style={styles.option}
                  onPress={() => {
                    onChange('');
                    close();
                  }}
                >
                  <Text style={[styles.optionText, !value && styles.optionTextActive]}>{clearLabel}</Text>
                  {!value ? <Ionicons name="checkmark" size={18} color={colors.primary} /> : null}
                </Pressable>
              ) : undefined
            }
            renderItem={({ item }) => (
              <Pressable
                style={styles.option}
                onPress={() => {
                  onChange(item.value);
                  close();
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[styles.optionText, item.value === value && styles.optionTextActive]}>{item.label}</Text>
                  {item.hint ? <Text style={styles.optionHint}>{item.hint}</Text> : null}
                </View>
                {item.value === value ? <Ionicons name="checkmark" size={18} color={colors.primary} /> : null}
              </Pressable>
            )}
            ListEmptyComponent={<Text style={styles.empty}>لا توجد نتائج</Text>}
            style={{ maxHeight: 420 }}
          />
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: space.md },
  label: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text, marginBottom: 6 },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    paddingHorizontal: space.md,
    paddingVertical: 13,
  },
  fieldDisabled: { backgroundColor: colors.bg, opacity: 0.7 },
  fieldText: { fontFamily: fonts.regular, fontSize: 15, color: colors.text, flex: 1 },
  placeholder: { color: colors.muted },
  backdrop: { flex: 1, backgroundColor: 'rgba(10,20,30,0.4)' },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingHorizontal: space.lg,
    paddingTop: space.sm,
    maxHeight: '78%',
  },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: colors.border, alignSelf: 'center', marginBottom: space.md },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: space.md },
  sheetTitle: { fontFamily: fonts.bold, fontSize: 17, color: colors.text },
  searchRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bg, borderRadius: radius.md, paddingHorizontal: space.md, marginBottom: space.sm },
  searchInput: { flex: 1, paddingVertical: 10, marginStart: 8, fontFamily: fonts.regular, fontSize: 14, color: colors.text },
  option: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: colors.bg },
  optionText: { fontFamily: fonts.regular, fontSize: 15, color: colors.text },
  optionTextActive: { fontFamily: fonts.semibold, color: colors.primary },
  optionHint: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted, marginTop: 2 },
  empty: { fontFamily: fonts.regular, color: colors.muted, textAlign: 'center', paddingVertical: space.lg },
});
