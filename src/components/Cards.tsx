// src/components/Cards.tsx
import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, spacing, radius, shadow, typography } from '../theme';

// ─── RESULT CARD (green header + rows) ──────────────────────
interface ResultCardProps {
  title: string;
  amount: string;
  label: string;
  children: React.ReactNode;
  headerColor?: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  title,
  amount,
  label,
  children,
  headerColor,
}) => (
  <View style={[styles.resultCard, shadow.md]}>
    <View style={[styles.resultHeader, headerColor ? { backgroundColor: headerColor } : null]}>
      <Text style={styles.resultTitle}>{title}</Text>
      <Text style={styles.resultAmount}>{amount}</Text>
      <Text style={styles.resultLabel}>{label}</Text>
    </View>
    <View style={styles.resultBody}>{children}</View>
  </View>
);

// ─── PLACEHOLDER (empty state) ──────────────────────────────
interface PlaceholderProps {
  icon: string;
  text: string;
}

export const ResultPlaceholder: React.FC<PlaceholderProps> = ({ icon, text }) => (
  <View style={[styles.resultCard, styles.placeholder, shadow.sm]}>
    <Text style={styles.placeholderIcon}>{icon}</Text>
    <Text style={styles.placeholderText}>{text}</Text>
  </View>
);

// ─── SECTION CARD (white card wrapper) ──────────────────────
interface SectionCardProps {
  title?: string;
  children: React.ReactNode;
  style?: ViewStyle;
}

export const SectionCard: React.FC<SectionCardProps> = ({ title, children, style }) => (
  <View style={[styles.sectionCard, shadow.sm, style]}>
    {title ? <Text style={styles.sectionTitle}>{title}</Text> : null}
    {children}
  </View>
);

// ─── INFO CARD ───────────────────────────────────────────────
interface InfoCardProps {
  title: string;
  children: React.ReactNode;
  variant?: 'default' | 'gold' | 'warning';
}

export const InfoCard: React.FC<InfoCardProps> = ({ title, children, variant = 'default' }) => {
  const accentColor =
    variant === 'gold' ? colors.gold :
    variant === 'warning' ? colors.danger :
    colors.g600;

  return (
    <View style={[styles.infoCard, { borderLeftColor: accentColor },
      variant === 'warning' && { backgroundColor: colors.dangerBg }]}>
      <Text style={[styles.infoTitle, { color: colors.ink }]}>{title}</Text>
      {children}
    </View>
  );
};

export const InfoText: React.FC<{ children: string }> = ({ children }) => (
  <Text style={styles.infoText}>• {children}</Text>
);

// ─── NISAB BOX ───────────────────────────────────────────────
interface NisabBoxProps {
  items: { value: string; label: string }[];
}

export const NisabBox: React.FC<NisabBoxProps> = ({ items }) => (
  <View style={styles.nisabBox}>
    <Text style={styles.nisabTitle}>⚖️  Nisab Thresholds 2026</Text>
    <View style={styles.nisabGrid}>
      {items.map(item => (
        <View key={item.label} style={styles.nisabItem}>
          <Text style={styles.nisabVal}>{item.value}</Text>
          <Text style={styles.nisabLbl}>{item.label}</Text>
        </View>
      ))}
    </View>
  </View>
);

// ─── ASSET SECTION BOX ──────────────────────────────────────
interface AssetBoxProps {
  title: string;
  color: string;
  bgColor: string;
  children: React.ReactNode;
}

export const AssetBox: React.FC<AssetBoxProps> = ({ title, color, bgColor, children }) => (
  <View style={[styles.assetBox, { backgroundColor: bgColor }]}>
    <Text style={[styles.assetBoxTitle, { color }]}>{title}</Text>
    {children}
  </View>
);

const styles = StyleSheet.create({
  // Result card
  resultCard: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.ink100,
    marginBottom: spacing.md,
  },
  resultHeader: {
    backgroundColor: colors.g900,
    padding: spacing.lg,
  },
  resultTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 10,
  },
  resultAmount: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: -1,
    lineHeight: 38,
  },
  resultLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.55)',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginTop: 4,
  },
  resultBody: {
    paddingBottom: spacing.sm,
  },
  // Placeholder
  placeholder: {
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderIcon: {
    fontSize: 40,
    marginBottom: spacing.md,
    opacity: 0.5,
  },
  placeholderText: {
    ...typography.body,
    textAlign: 'center',
    color: colors.ink400,
    lineHeight: 22,
  },
  // Section card
  sectionCard: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.ink100,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: colors.g50,
    letterSpacing: -0.2,
  },
  // Info card
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.g600,
    borderWidth: 1,
    borderColor: colors.ink100,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: colors.ink500,
    lineHeight: 20,
    marginBottom: 4,
  },
  // Nisab box
  nisabBox: {
    backgroundColor: colors.goldPale,
    borderWidth: 1.5,
    borderColor: '#fde68a',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  nisabTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.goldDeep,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  nisabGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  nisabItem: {
    flex: 1,
    alignItems: 'center',
  },
  nisabVal: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.3,
  },
  nisabLbl: {
    fontSize: 11,
    color: colors.ink500,
    marginTop: 2,
    textAlign: 'center',
  },
  // Asset box
  assetBox: {
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  assetBoxTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 12,
  },
});
