// src/screens/IncomeTaxScreen.tsx
import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import InputField from '../components/InputField';
import ResultRow from '../components/ResultRow';
import { SectionCard, ResultCard, ResultPlaceholder, InfoCard, InfoText } from '../components/Cards';
import {
  calcIncomeTax, getActiveSlab, getSlabs, fmt, fmtPlain, parseNum,
  TAX_YEARS, DEFAULT_TAX_YEAR, TaxYear,
} from '../utils/taxUtils';
import { colors, spacing, radius, typography } from '../theme';
import { BANNER_AD_UNIT_ID } from '../config/ads';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { useAdsReady } from '../context/AdsContext';

type IncomeType = 'salaried' | 'business';
type Period = 'annual' | 'monthly';

const EMPTY = { income: '', otherIncome: '' };

export default function IncomeTaxScreen() {
  const [incomeType, setIncomeType]   = useState<IncomeType>('salaried');
  const [period, setPeriod]           = useState<Period>('monthly');
  const [taxYear, setTaxYear]         = useState<TaxYear>(DEFAULT_TAX_YEAR);
  const [form, setForm]               = useState(EMPTY);
  const [result, setResult]           = useState<any>(null);
  const scrollRef = useRef<ScrollView>(null);
  const resultY = useRef(0);

  const adsReady = useAdsReady();
  const [adKey, setAdKey] = useState(0);
  const [adState, setAdState] = useState('INIT');
  const [nonPersonalized, setNonPersonalized] = useState(false);

  const set = (k: keyof typeof EMPTY, v: string) => setForm(f => ({ ...f, [k]: v }));

  const calculate = () => {
    let annual = parseNum(form.income);
    const other = parseNum(form.otherIncome);
    if (period === 'monthly') annual *= 12;
    annual += other;

    const isSalaried = incomeType === 'salaried';
    const tax       = calcIncomeTax(annual, isSalaried, taxYear);
    const activeSlab = getActiveSlab(annual, isSalaried, taxYear);
    const effectiveRate = annual > 0 ? (tax / annual) * 100 : 0;
    const monthly    = annual / 12;
    const monthlyTax = tax / 12;

    setResult({ annual, tax, effectiveRate, activeSlab, monthly, monthlyTax, netAnnual: annual - tax });
    setTimeout(() => {
    scrollRef.current?.scrollTo({
      y: resultY.current - 20,
      animated: true,
    });
  }, 100);
  };

  const slabs = getSlabs(incomeType === 'salaried', taxYear);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar backgroundColor={colors.g900} barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" ref={scrollRef}>

        {/* ── Hero ── */}
        <View style={styles.hero}>
          <View style={styles.badge}><Text style={styles.badgeText}>Finance Bill 2026 · FY 2026-27</Text></View>
          <Text style={styles.heroTitle}>Income Tax Calculator</Text>
          <Text style={styles.heroSub}>Based on Pakistan Finance Bill 2026 slabs</Text>
        </View>

        <View style={styles.content}>

          {/* ── Tax Year ── */}
          <SectionCard title="Tax Year">
            <View style={styles.segmentRow}>
              {TAX_YEARS.map(y => (
                <TouchableOpacity
                  key={y.id}
                  style={[styles.segment, taxYear === y.id && styles.segmentActive]}
                  onPress={() => { setTaxYear(y.id as TaxYear); setResult(null); }}
                >
                  <Text style={[styles.segmentText, taxYear === y.id && styles.segmentTextActive]}>
                    {y.id === 'TY2027' ? '2026-27 ★' : '2025-26'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </SectionCard>

          {/* ── Taxpayer Type ── */}
          <SectionCard title="Taxpayer Type">
            <View style={styles.segmentRow}>
              {([['salaried','👔 Salaried'],['business','🏪 Business']] as const).map(([v,l]) => (
                <TouchableOpacity
                  key={v}
                  style={[styles.segment, incomeType === v && styles.segmentActive]}
                  onPress={() => setIncomeType(v)}
                >
                  <Text style={[styles.segmentText, incomeType === v && styles.segmentTextActive]}>{l}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </SectionCard>

          {/* ── Income Input ── */}
          <SectionCard title="Income Details">
            {/* Period toggle */}
            <View style={styles.segmentRow}>
              {([['monthly','Monthly'],['annual','Annual']] as const).map(([v,l]) => (
                <TouchableOpacity
                  key={v}
                  style={[styles.segment, period === v && styles.segmentActive]}
                  onPress={() => setPeriod(v)}
                >
                  <Text style={[styles.segmentText, period === v && styles.segmentTextActive]}>{l}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={{ height: spacing.md }} />

            <InputField
              label={incomeType === 'salaried' ? 'Gross Salary' : 'Business Income'}
              hint={period === 'monthly' ? 'Monthly amount' : 'Annual amount'}
              value={form.income}
              onChangeText={v => set('income', v)}
            />
            <InputField
              label="Other Taxable Income"
              hint="Optional — rent, freelance, etc."
              value={form.otherIncome}
              onChangeText={v => set('otherIncome', v)}
            />

            <TouchableOpacity style={styles.calcBtn} onPress={calculate}>
              <Text style={styles.calcBtnText}>Calculate Income Tax →</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.resetBtn} onPress={() => { setForm(EMPTY); setResult(null); }}>
              <Text style={styles.resetBtnText}>Reset</Text>
            </TouchableOpacity>
          </SectionCard>

          {/* ── Result ── */}
          <View onLayout={e => { resultY.current = e.nativeEvent.layout.y; }}>
          {result ? (
            <ResultCard
              title="Your Tax Summary"
              amount={period === "annual" ? fmt(result.tax) : fmt(result.monthlyTax)}
              label={period === "annual" ? "Annual Income Tax" : "Monthly Income Tax"}
            >
              <ResultRow label="Gross Annual Income" value={fmt(result.annual)} />
              <ResultRow label="Annual Tax"          value={fmt(result.tax)}    danger />
              <ResultRow label="Net Annual Income"   value={fmt(result.netAnnual)} highlight />
              <ResultRow label="Monthly Gross"       value={fmt(result.monthly)} />
              <ResultRow label="Monthly Tax"         value={fmt(result.monthlyTax)} danger />
              <ResultRow label="Monthly Net Pay"     value={fmt(result.monthly - result.monthlyTax)} highlight />
              <ResultRow label="Effective Tax Rate"  value={`${result.effectiveRate.toFixed(2)}%`} />
              <ResultRow label="Marginal Rate"       value={`${(result.activeSlab.rate * 100).toFixed(0)}%`} />
            </ResultCard>
          ) : (
            <ResultPlaceholder icon="🧾" text="Enter your income above and tap Calculate to see your tax breakdown." />
          )}
          </View>

          {/* ── Tax Slab Table ── */}
          <SectionCard title={`Tax Slabs ${taxYear === 'TY2027' ? '2026-27' : '2025-26'} — ${incomeType === 'salaried' ? 'Salaried' : 'Business'}`}>
            {/* Header */}
            <View style={styles.tableHeader}>
              <Text style={[styles.tableCell, { flex: 2 }]}>Income Range (Rs)</Text>
              <Text style={styles.tableCell}>Rate</Text>
              <Text style={[styles.tableCell, { textAlign: 'right' }]}>Fixed</Text>
            </View>
            {slabs.map((s, i) => {
              const isActive = result && result.annual >= s.min && result.annual <= s.max;
              return (
                <View key={i} style={[styles.tableRow, isActive && styles.tableRowActive]}>
                  <Text style={[styles.tableData, { flex: 2 }]}>
                    {fmtPlain(s.min)} – {s.max === Infinity ? 'Above' : fmtPlain(s.max)}
                    {isActive ? ' ✓' : ''}
                  </Text>
                  <Text style={styles.tableData}>
                    {s.rate === 0 ? 'Nil' : `${(s.rate * 100).toFixed(0)}%`}
                  </Text>
                  <Text style={[styles.tableData, { textAlign: 'right' }]}>
                    {s.fixed === 0 ? '—' : fmt(s.fixed)}
                  </Text>
                </View>
              );
            })}
            <Text style={styles.tableNote}>✓ = Your applicable slab</Text>
          </SectionCard>
          {/* ── Info ── */}
          <InfoCard title="📌 Important Notes">
            <InfoText>Slabs are for FY 2026-27 (Finance Bill 2026, effective July 2026)</InfoText>
            <InfoText>Salaried persons pay lower rates than business income earners</InfoText>
            <InfoText>File your return on IRIS portal by September 30, 2026</InfoText>
            <InfoText>9% surcharge on income above Rs 10m abolished from TY2027</InfoText>
          </InfoCard>

          <View style={styles.adContainer}>
            <Text style={styles.adDiag}>{`adsReady=${adsReady} adState=${adState}`}</Text>
            {adsReady ? (
              <BannerAd
                key={adKey}
                unitId={BANNER_AD_UNIT_ID}
                size={BannerAdSize.BANNER}
                requestOptions={{ requestNonPersonalizedAdsOnly: nonPersonalized }}
                onAdLoaded={() => setAdState(`LOADED nonPersonalized=${nonPersonalized}`)}
                onAdFailedToLoad={e => {
                  setAdState(`FAILED:${(e as any).code}`);
                  if (!nonPersonalized) {
                    setNonPersonalized(true);
                    setAdKey(k => k + 1);
                  } else {
                    setTimeout(() => setAdKey(k => k + 1), 30_000);
                  }
                }}
              />
            ) : (
              <Text style={styles.adDiag}>waiting for SDK init...</Text>
            )}
          </View>

          <View style={{ height: spacing.xl }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.parchment },
  hero: {
    backgroundColor: colors.g900,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl + spacing.lg,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: radius.full,
    paddingVertical: 5,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  badgeText: { fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.85)', letterSpacing: 0.8 },
  heroTitle: { fontSize: 26, fontWeight: '800', color: colors.white, letterSpacing: -0.5, marginBottom: 8 },
  heroSub: { fontSize: 14, color: colors.g200, textAlign: 'center' },
  content: { padding: spacing.lg, marginTop: -spacing.xl },
  // Segments
  segmentRow: { flexDirection: 'row', gap: spacing.sm },
  segment: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.ink200,
    borderRadius: radius.sm,
    alignItems: 'center',
    backgroundColor: colors.parchment,
  },
  segmentActive: {
    borderColor: colors.g600,
    backgroundColor: colors.g50,
  },
  segmentText: { fontSize: 13, fontWeight: '600', color: colors.ink500 },
  segmentTextActive: { color: colors.g900 },
  // Buttons
  calcBtn: {
    backgroundColor: colors.g600,
    borderRadius: radius.sm,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: spacing.sm,
    shadowColor: colors.g600,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  calcBtnText: { fontSize: 15, fontWeight: '800', color: colors.white },
  resetBtn: {
    borderWidth: 1.5,
    borderColor: colors.ink200,
    borderRadius: radius.sm,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  resetBtnText: { fontSize: 13, fontWeight: '600', color: colors.ink400 },
  // Table
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: colors.ink,
    borderRadius: radius.xs,
    paddingVertical: 8,
    paddingHorizontal: spacing.sm,
    marginBottom: 2,
  },
  tableCell: {
    flex: 1,
    fontSize: 11,
    fontWeight: '700',
    color: colors.white,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 9,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.parchmentD,
  },
  tableRowActive: {
    backgroundColor: colors.g50,
    borderLeftWidth: 3,
    borderLeftColor: colors.g600,
  },
  tableData: { flex: 1, fontSize: 12, color: colors.ink700 },
  tableNote: { fontSize: 11, color: colors.ink400, marginTop: 8, textAlign: 'right' },
  adContainer: { alignItems: 'center', marginTop: spacing.md, minHeight: 60, borderWidth: 1, borderColor: colors.ink200 },
  adDiag: { fontSize: 10, color: colors.ink400 },
});
