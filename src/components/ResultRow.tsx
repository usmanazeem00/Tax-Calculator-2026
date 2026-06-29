// src/components/ResultRow.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../theme';

interface Props {
  label: string;
  value: string;
  highlight?: boolean;
  danger?: boolean;
}

const ResultRow: React.FC<Props> = ({ label, value, highlight, danger }) => (
  <View style={[styles.row, highlight && styles.rowHighlight]}>
    <Text style={[styles.label, highlight && styles.labelHighlight]}>{label}</Text>
    <Text style={[styles.value, highlight && styles.valueHighlight, danger && styles.valueDanger]}>
      {value}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.parchmentD,
  },
  rowHighlight: {
    backgroundColor: colors.g50,
    borderBottomColor: colors.g100,
  },
  label: {
    ...typography.body,
    color: colors.ink500,
    flex: 1,
  },
  labelHighlight: {
    color: colors.g800,
    fontWeight: '600',
  },
  value: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
    textAlign: 'right',
  },
  valueHighlight: {
    color: colors.g700,
  },
  valueDanger: {
    color: colors.danger,
  },
});

export default ResultRow;
