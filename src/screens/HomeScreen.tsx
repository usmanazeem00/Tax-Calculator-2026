// src/screens/HomeScreen.tsx
import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar, SafeAreaView,
} from 'react-native';
import { colors, spacing, radius, shadow, typography } from '../theme';

const CALCS = [
  {
    icon: '🧾',
    title: 'Income Tax',
    desc: 'FBR Finance Bill 2026 slabs\nSalaried & business',
    screen: 'IncomeTax',
    accent: colors.g600,
    bg: colors.g50,
  },
  {
    icon: '☪️',
    title: 'Zakat Calculator',
    desc: 'Cash, savings, stocks,\ngold & silver',
    screen: 'Zakat',
    accent: colors.g600,
    bg: colors.g50,
  },
  {
    icon: '🥇',
    title: 'Gold Zakat',
    desc: 'Grams or tola · 24K/22K/21K/18K\nSarafa rate supported',
    screen: 'GoldZakat',
    accent: colors.gold,
    bg: colors.goldPale,
  },
  {
  icon: '📱',
  title: 'PTA Tax',
  desc: 'Calculate import duty on mobile phones',
  screen: 'PTATax',
  accent: colors.g600,
  bg: colors.g50,
},
{
  icon: '📞',
  title: 'SIM Load Tax',
  desc: 'Find actual balance after taxes',
  screen: 'SimLoadTax',
  accent: colors.g600,
  bg: colors.g50,
},
];

const STATS = [
  { val: '3', lbl: 'Calculators' },
  { val: '2.5%', lbl: 'Zakat Rate' },
  { val: 'FY 26-27', lbl: 'Tax Year' },
  { val: '100%', lbl: 'Free' },
];

export default function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar backgroundColor={colors.g900} barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Hero ── */}
        <View style={styles.hero}>
          <View style={styles.heroPill}>
            <Text style={styles.heroPillText}>Finance Bill 2026 · Official Slabs · Free</Text>
          </View>
          <Text style={styles.heroTitle}>PK Tax Calc</Text>
          <Text style={styles.heroSub}>
            Pakistan's free tax & Zakat calculators
          </Text>

          {/* Stats strip */}
          <View style={styles.statsRow}>
            {STATS.map((s, i) => (
              <View key={i} style={[styles.statItem, i < STATS.length - 1 && styles.statBorder]}>
                <Text style={styles.statVal}>{s.val}</Text>
                <Text style={styles.statLbl}>{s.lbl}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── Calculator tiles ── */}
        <View style={styles.section}>
          <Text style={styles.eyebrow}>CALCULATORS</Text>
          <Text style={styles.sectionTitle}>What do you want to calculate?</Text>

          {CALCS.map(calc => (
            <TouchableOpacity
              key={calc.screen}
              style={styles.tile}
              onPress={() => navigation.navigate(calc.screen)}
              activeOpacity={0.75}
            >
              {/* Left accent bar */}
              <View style={[styles.tileAccent, { backgroundColor: calc.accent }]} />

              <View style={[styles.tileIcon, { backgroundColor: calc.bg }]}>
                <Text style={styles.tileIconText}>{calc.icon}</Text>
              </View>

              <View style={styles.tileContent}>
                <Text style={styles.tileName}>{calc.title}</Text>
                <Text style={styles.tileDesc}>{calc.desc}</Text>
              </View>

              <Text style={[styles.tileArrow, { color: calc.accent }]}>→</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Disclaimer ── */}
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ⚠️ For informational purposes only. Verify with a qualified tax consultant before filing. Zakat rulings may vary — consult a scholar.
          </Text>
        </View>

        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.parchment,
  },
  // Hero
  hero: {
    backgroundColor: colors.g900,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  heroPill: {
    backgroundColor: 'rgba(0,168,107,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(0,168,107,0.4)',
    borderRadius: radius.full,
    paddingVertical: 5,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  heroPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.g200,
    letterSpacing: 0.8,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: -1,
    marginBottom: 8,
  },
  heroSub: {
    fontSize: 15,
    color: colors.g200,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.xl,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: radius.md,
    overflow: 'hidden',
    width: '100%',
  },
  statItem: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  statBorder: {
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.1)',
  },
  statVal: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: -0.5,
  },
  statLbl: {
    fontSize: 10,
    color: colors.g200,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginTop: 2,
  },
  // Section
  section: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.g600,
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  sectionTitle: {
    ...typography.h1,
    marginBottom: spacing.lg,
  },
  // Calc tile
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: colors.ink100,
    ...shadow.sm,
  },
  tileAccent: {
    width: 4,
    alignSelf: 'stretch',
  },
  tileIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    margin: spacing.md,
  },
  tileIconText: {
    fontSize: 24,
  },
  tileContent: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingRight: spacing.sm,
  },
  tileName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: 4,
  },
  tileDesc: {
    fontSize: 12,
    color: colors.ink500,
    lineHeight: 18,
  },
  tileArrow: {
    fontSize: 20,
    fontWeight: '700',
    paddingHorizontal: spacing.md,
  },
  // Disclaimer
  disclaimer: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.parchmentD,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  disclaimerText: {
    fontSize: 12,
    color: colors.ink400,
    lineHeight: 18,
    textAlign: 'center',
  },
});
