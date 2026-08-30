import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

export interface StatBoxProps {
  /** Display value — a number or pre-formatted string */
  value: string | number;
  /** Short descriptive label shown below the value */
  label: string;
  /** Optional accent color for the value text. Defaults to primary blue. */
  valueColor?: string;
}

/**
 * StatBox — reusable metric card.
 *
 * Renders a single statistic inside a bordered card:
 *   ┌──────────────────┐
 *   │  318             │
 *   │  Total Guests    │
 *   └──────────────────┘
 */
export function StatBox({ value, label, valueColor }: StatBoxProps) {
  return (
    <View style={styles.card}>
      <Text style={[styles.value, valueColor ? { color: valueColor } : null]}>
        {value}
      </Text>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    // equal height across a row
    justifyContent: 'center',
  },
  value: {
    fontSize: Typography.xxl,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 4,
  },
  label: {
    fontSize: Typography.sm,
    fontWeight: '500',
    color: Colors.textMuted,
  },
});
