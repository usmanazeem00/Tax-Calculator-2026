// src/screens/ZakatScreen.tsx
import React, { useRef, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import InputField from '../components/InputField';
import ResultRow from '../components/ResultRow';
import { SectionCard, ResultCard, ResultPlaceholder, InfoCard, InfoText, NisabBox, AssetBox } from '../components/Cards';
import { fmt, parseNum, NISAB_GOLD_PKR, NISAB_SILVER_PKR, ZAKAT_RATE } from '../utils/taxUtils';
import { colors, spacing, radius } from '../theme';

const EMPTY = {
  cash: '', savings: '', stocks: '', businessGoods: '',
  goldValue: '', silverValue: '', receivables: '', otherAssets: '',
  loans: '', otherLiabilities: '',
};

type NisabType = 'silver' | 'gold';

export default function ZakatScreen() {
  const [nisabType, setNisabType] = useState<NisabType>('silver');
  const [form, setForm]           = useState(EMPTY);
  const [result, setResult]       = useState<any>(null);
    const scrollRef = useRef<ScrollView>(null);
    const resultY = useRef(0);

  // ⚠️ set is defined here but InputField is imported from module level — no focus bug
  const set = (k: keyof typeof EMPTY, v: string) => setForm(f => ({ ...f, [k]: v }));

  const calculate = () => {
    const assets =
      parseNum(form.cash) + parseNum(form.savings) + parseNum(form.stocks) +
      parseNum(form.businessGoods) + parseNum(form.goldValue) + parseNum(form.silverValue) +
      parseNum(form.receivables) + parseNum(form.otherAssets);
    const liabilities = parseNum(form.loans) + parseNum(form.otherLiabilities);
    const netAssets   = Math.max(0, assets - liabilities);
    const nisab       = nisabType === 'gold' ? NISAB_GOLD_PKR : NISAB_SILVER_PKR;
    const zakatDue    = netAssets >= nisab;
    const zakat       = zakatDue ? netAssets * ZAKAT_RATE : 0;
    setResult({ assets, liabilities, netAssets, nisab, zakatDue, zakat });
    setTimeout(() => {
    scrollRef.current?.scrollTo({
      y: resultY.current - 20,
      animated: true,
    });
  }, 100);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar backgroundColor={colors.g900} barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" ref={scrollRef}>

        {/* ── Hero ── */}
        <View style={styles.hero}>
          <View style={styles.badge}><Text style={styles.badgeText}>2.5% Zakat Rate · Nisab 2026</Text></View>
          <Text style={styles.heroTitle}>Zakat Calculator</Text>
          <Text style={styles.heroSub}>Cash, savings, stocks, gold, silver & business goods</Text>
        </View>

        <View style={styles.content}>

          {/* ── Nisab Standard ── */}
          <SectionCard title="Nisab Standard">
            <View style={styles.segmentRow}>
              {([['silver','🥈 Silver Nisab'],['gold','🥇 Gold Nisab']] as const).map(([v,l]) => (
                <TouchableOpacity
                  key={v}
                  style={[styles.segment, nisabType === v && styles.segmentActive]}
                  onPress={() => setNisabType(v)}
                >
                  <Text style={[styles.segmentText, nisabType === v && styles.segmentTextActive]}>{l}</Text>
                  <Text style={[styles.segmentSub, nisabType === v && styles.segmentSubActive]}>
                    {v === 'silver' ? fmt(NISAB_SILVER_PKR) : fmt(NISAB_GOLD_PKR)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.hint}>Silver Nisab is lower — most scholars recommend this.</Text>
          </SectionCard>

          {/* ── Zakatable Assets ── */}
          <SectionCard title="Your Assets & Liabilities">
            <AssetBox title="💰 Zakatable Assets" color={colors.g900} bgColor={colors.g50}>
              <View style={styles.twoCol}>
                <View style={styles.col}>
                  <InputField label="Cash at Home"    hint="notes & coins"      value={form.cash}          onChangeText={v => set('cash', v)} />
                  <InputField label="Stocks / Shares" hint="market value"       value={form.stocks}        onChangeText={v => set('stocks', v)} />
                  <InputField label="Gold (value)"    hint="current rate"       value={form.goldValue}     onChangeText={v => set('goldValue', v)} />
                  <InputField label="Receivables"     hint="owed to you"        value={form.receivables}   onChangeText={v => set('receivables', v)} />
                </View>
                <View style={styles.col}>
                  <InputField label="Bank Savings"    hint="all accounts"       value={form.savings}       onChangeText={v => set('savings', v)} />
                  <InputField label="Business Goods"  hint="inventory for sale" value={form.businessGoods} onChangeText={v => set('businessGoods', v)} />
                  <InputField label="Silver (value)"  hint="current rate"       value={form.silverValue}   onChangeText={v => set('silverValue', v)} />
                  <InputField label="Other Assets"    hint="Zakatable only"     value={form.otherAssets}   onChangeText={v => set('otherAssets', v)} />
                </View>
              </View>
            </AssetBox>

            <AssetBox title="📉 Deductible Liabilities" color={colors.danger} bgColor={colors.dangerBg}>
              <View style={styles.twoCol}>
                <View style={styles.col}>
                  <InputField label="Loans Payable"     hint="short-term only" value={form.loans}            onChangeText={v => set('loans', v)} />
                </View>
                <View style={styles.col}>
                  <InputField label="Other Liabilities" hint="bills due"       value={form.otherLiabilities} onChangeText={v => set('otherLiabilities', v)} />
                </View>
              </View>
            </AssetBox>

            <TouchableOpacity style={styles.calcBtn} onPress={calculate}>
              <Text style={styles.calcBtnText}>Calculate Zakat →</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.resetBtn} onPress={() => { setForm(EMPTY); setResult(null); }}>
              <Text style={styles.resetBtnText}>Reset</Text>
            </TouchableOpacity>
          </SectionCard>

          {/* ── Result ── */}
          <View onLayout={e => { resultY.current = e.nativeEvent.layout.y; }}>
          {result ? (
            <ResultCard
              title={result.zakatDue ? 'Zakat Due' : 'Zakat Status'}
              amount={result.zakatDue ? fmt(result.zakat) : 'Nil'}
              label={result.zakatDue ? 'Annual Zakat Payable (2.5%)' : 'Below Nisab Threshold'}
              headerColor={result.zakatDue ? undefined : '#475569'}
            >
              <ResultRow label="Total Assets"         value={fmt(result.assets)} />
              <ResultRow label="Liabilities"          value={`– ${fmt(result.liabilities)}`} danger />
              <ResultRow label="Net Zakatable Assets" value={fmt(result.netAssets)} highlight />
              <ResultRow label="Nisab Threshold"      value={fmt(result.nisab)} />
              <ResultRow
                label="Nisab Reached?"
                value={result.zakatDue ? '✅ Yes' : '❌ Not yet'}
              />
              {result.zakatDue && (
                <ResultRow label="Monthly Installment" value={fmt(result.zakat / 12)} highlight />
              )}
            </ResultCard>
          ) : (
            <ResultPlaceholder icon="☪️" text="Enter your assets and liabilities above, then tap Calculate." />
          )}
          </View>

          {/* ── Nisab box ── */}
          <NisabBox items={[
            { value: fmt(NISAB_GOLD_PKR),   label: 'Gold Nisab\n(7.5 tola)' },
            { value: fmt(NISAB_SILVER_PKR), label: 'Silver Nisab\n(52.5 tola)' },
          ]} />

          {/* ── Info ── */}
          <InfoCard title="☪️ What assets are Zakatable?">
            <InfoText>Yes: Cash, savings, gold & silver, stocks for trade, business inventory</InfoText>
            <InfoText>No: Personal home, car, clothes, household furniture</InfoText>
            <InfoText>Zakat is 2.5% of net assets held for one full lunar year (Hawl)</InfoText>
          </InfoCard>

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
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: radius.full,
    paddingVertical: 5, paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  badgeText: { fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.85)', letterSpacing: 0.8 },
  heroTitle: { fontSize: 26, fontWeight: '800', color: colors.white, letterSpacing: -0.5, marginBottom: 8 },
  heroSub: { fontSize: 14, color: colors.g200, textAlign: 'center' },
  content: { padding: spacing.lg, marginTop: -spacing.xl },
  segmentRow: { flexDirection: 'row', gap: spacing.sm },
  segment: {
    flex: 1, paddingVertical: 10, paddingHorizontal: spacing.sm,
    borderWidth: 1.5, borderColor: colors.ink200,
    borderRadius: radius.sm, alignItems: 'center',
    backgroundColor: colors.parchment,
  },
  segmentActive: { borderColor: colors.g600, backgroundColor: colors.g50 },
  segmentText: { fontSize: 13, fontWeight: '600', color: colors.ink500 },
  segmentTextActive: { color: colors.g900 },
  segmentSub: { fontSize: 11, color: colors.ink400, marginTop: 2 },
  segmentSubActive: { color: colors.g700 },
  hint: { fontSize: 12, color: colors.ink400, marginTop: spacing.sm },
  twoCol: { flexDirection: 'row', gap: spacing.sm },
  col: { flex: 1 },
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
    borderWidth: 1.5, borderColor: colors.ink200,
    borderRadius: radius.sm,
    paddingVertical: 10, alignItems: 'center', marginTop: spacing.sm,
  },
  resetBtnText: { fontSize: 13, fontWeight: '600', color: colors.ink400 },
});
