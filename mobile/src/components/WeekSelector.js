import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../utils/theme';

export default function WeekSelector({ weeks, selectedWeek, onSelect, totalWeeks }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        الأسبوع {selectedWeek ? `${selectedWeek} / ${totalWeeks}` : `(من ${totalWeeks} أسابيع)`}
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
        {weeks.map((w) => (
          <TouchableOpacity
            key={w.week_number}
            style={[styles.chip, selectedWeek === w.week_number && styles.chipActive]}
            onPress={() => onSelect(w.week_number)}
          >
            <Text style={[styles.chipText, selectedWeek === w.week_number && styles.chipTextActive]}>
              {w.week_number}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
    textAlign: 'right',
  },
  scroll: {
    flexGrow: 0,
  },
  chip: {
    minWidth: 40,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  chipTextActive: {
    color: COLORS.white,
  },
});
