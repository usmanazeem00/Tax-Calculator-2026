// src/components/InputField.tsx
// Focus-safe numeric input — defined at module level, never inside another component
// This prevents the React "new component type on re-render = remount = focus lost" bug

import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import { colors, spacing, radius, typography } from '../theme';

interface Props extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  label: string;
  hint?: string;
  value: string;
  onChangeText: (val: string) => void;
  prefix?: string;   // e.g. "Rs"
  suffix?: string;   // e.g. "%"
}

// ⚠️ MUST be at module/file level — not inside any other component
const InputField: React.FC<Props> = ({
  label,
  hint,
  value,
  onChangeText,
  prefix = 'Rs',
  suffix,
  ...rest
}) => {
  const handleChange = (text: string) => {
    // Strip non-numeric chars except decimal point
    const clean = text.replace(/[^0-9.]/g, '');
    // Prevent multiple decimal points
    const parts = clean.split('.');
    const sanitized = parts.length > 2
      ? parts[0] + '.' + parts.slice(1).join('')
      : clean;
    onChangeText(sanitized);
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
      <View style={styles.inputRow}>
        {prefix ? <Text style={styles.prefix}>{prefix}</Text> : null}
        <TextInput
          style={[styles.input, prefix ? styles.inputWithPrefix : null, suffix ? styles.inputWithSuffix : null]}
          value={value}
          onChangeText={handleChange}
          keyboardType="numeric"
          returnKeyType="done"
          placeholder="0"
          placeholderTextColor={colors.ink400}
          autoCorrect={false}
          autoComplete="off"
          {...rest}
        />
        {suffix ? <Text style={styles.suffix}>{suffix}</Text> : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.label,
    marginBottom: 6,
  },
  hint: {
    ...typography.caption,
    marginBottom: 6,
    marginTop: -2,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.parchment,
    borderWidth: 1.5,
    borderColor: colors.ink200,
    borderRadius: radius.sm,
  },
  prefix: {
    paddingHorizontal: spacing.md,
    fontSize: 14,
    fontWeight: '600',
    color: colors.ink400,
  },
  suffix: {
    paddingHorizontal: spacing.md,
    fontSize: 14,
    fontWeight: '600',
    color: colors.ink400,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
    fontSize: 15,
    fontWeight: '500',
    color: colors.ink,
  },
  inputWithPrefix: {
    paddingLeft: 4,
  },
  inputWithSuffix: {
    paddingRight: 4,
  },
});

export default InputField;
