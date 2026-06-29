// src/screens/GoldZakatScreen.tsx
import React, { useState,useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import InputField from '../components/InputField';
import ResultRow from '../components/ResultRow';
import { SectionCard, ResultCard, ResultPlaceholder, InfoCard, InfoText, NisabBox } from '../components/Cards';
import {
  fmt, parseNum,
  GOLD_RATE_PER_GRAM, NISAB_GOLD_GRAMS, NISAB_GOLD_PKR, NISAB_SILVER_PKR,
  ZAKAT_RATE, PURITY, TOLA_TO_GRAM,
} from '../utils/taxUtils';
import { colors, spacing, radius } from '../theme';


const UNITS   = ['Grams', 'Tola'] as const;
const PURITIES = ['24K', '22K', '21K', '18K'] as const;
type Unit    = typeof UNITS[number];
type Purity  = typeof PURITIES[number];

const EMPTY = { quantity: '', customRate: '', otherAssets: '' };

export default function GoldZakatScreen() {
  const [unit,    setUnit]    = useState<Unit>('Grams');
  const [purity,  setPurity]  = useState<Purity>('22K');
  const [form,    setForm]    = useState(EMPTY);
  const [result,  setResult]  = useState<any>(null);
  const scrollRef = useRef<ScrollView>(null);
  const resultY = useRef(0);

  const set = (k: keyof typeof EMPTY, v: string) => setForm(f => ({ ...f, [k]: v }));

  const calculate = () => {
    const qty         = parseNum(form.quantity);
    const rate        = parseNum(form.customRate) || GOLD_RATE_PER_GRAM;
    const purityFactor = PURITY[purity];
    const grams       = unit === 'Tola' ? qty * TOLA_TO_GRAM : qty;
    const pure24kGrams = grams * purityFactor;
    const goldValue   = pure24kGrams * rate;
    const otherAssets = parseNum(form.otherAssets);
    const total       = goldValue + otherAssets;
    const nisabValue  = NISAB_GOLD_GRAMS * rate;
    const zakatDue    = total >= nisabValue;
    const zakat       = zakatDue ? total * ZAKAT_RATE : 0;
    const goldZakat   = zakatDue ? goldValue * ZAKAT_RATE : 0;
    setResult({ grams, pure24kGrams, goldValue, total, nisabValue, zakatDue, zakat, goldZakat, rate });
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
          <View style={styles.badge}><Text style={styles.badgeText}>Gold Zakat · Nisab 7.5 Tola · 2026</Text></View>
          <Text style={styles.heroTitle}>Gold Zakat Calculator</Text>
          <Text style={styles.heroSub}>Supports grams & tola · all gold purities</Text>
        </View>

        <View style={styles.content}>

          {/* ── Unit ── */}
          <SectionCard title="Weight Unit">
            <View style={styles.segmentRow}>
              {UNITS.map(u => (
                <TouchableOpacity
                  key={u}
                  style={[styles.segment, unit === u && styles.segmentActive]}
                  onPress={() => setUnit(u)}
                >
                  <Text style={[styles.segmentText, unit === u && styles.segmentTextActive]}>{u}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </SectionCard>

          {/* ── Purity ── */}
          <SectionCard title="Gold Purity">
            <View style={styles.segmentRow}>
              {PURITIES.map(p => (
                <TouchableOpacity
                  key={p}
                  style={[styles.segment, purity === p && styles.segmentGold]}
                  onPress={() => setPurity(p)}
                >
                  <Text style={[styles.segmentText, purity === p && styles.segmentTextGold]}>{p}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.hint}>22K is most common for Pakistani jewellery</Text>
          </SectionCard>

          {/* ── Inputs ── */}
          <SectionCard title="Gold Details">
            <InputField
              label={`Gold Quantity (${unit === 'Tola' ? 'tola' : 'grams'})`}
              hint={unit === 'Tola' ? 'e.g. 10 tola' : 'e.g. 116.6 grams'}
              value={form.quantity}
              onChangeText={v => set('quantity', v)}
              prefix=""
            />
            <InputField
              label="Gold Rate (Rs per gram, 24K)"
              hint={`Default: Rs ${GOLD_RATE_PER_GRAM.toLocaleString('en-PK')}/gram — check Sarafa Bazar`}
              value={form.customRate}
              onChangeText={v => set('customRate', v)}
            />
            <InputField
              label="Other Zakatable Assets (optional)"
              hint="Cash, savings, silver — combined with gold for Nisab"
              value={form.otherAssets}
              onChangeText={v => set('otherAssets', v)}
            />

            <TouchableOpacity style={styles.calcBtn} onPress={calculate}>
              <Text style={styles.calcBtnText}>Calculate Gold Zakat →</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.resetBtn} onPress={() => { setForm(EMPTY); setResult(null); }}>
              <Text style={styles.resetBtnText}>Reset</Text>
            </TouchableOpacity>
          </SectionCard>

          
          {/* ── Result ── */}
          <View onLayout={e => { resultY.current = e.nativeEvent.layout.y; }}>
          {result ? (
            <ResultCard
              title="Gold Zakat Summary"
              amount={fmt(result.zakat)}
              label={result.zakatDue ? 'Total Zakat Due (2.5%)' : 'Below Nisab — No Zakat'}
              headerColor="#92400e"
            >
              <ResultRow label={`Weight (${unit})`}    value={`${result.grams.toFixed(2)}g`} />
              <ResultRow label="Pure 24K Equivalent"   value={`${result.pure24kGrams.toFixed(2)}g`} />
              <ResultRow label="Rate Used"             value={fmt(result.rate) + '/g'} />
              <ResultRow label="Gold Market Value"     value={fmt(result.goldValue)} highlight />
              <ResultRow label={`Nisab (${NISAB_GOLD_GRAMS}g gold)`} value={fmt(result.nisabValue)} />
              <ResultRow
                label="Nisab Reached?"
                value={result.zakatDue ? '✅ Yes' : '❌ No'}
              />
              {result.zakatDue && (
                <>
                  <ResultRow label="Zakat on Gold"   value={fmt(result.goldZakat)} />
                  <ResultRow label="Total Zakat Due"  value={fmt(result.zakat)} highlight />
                </>
              )}
            </ResultCard>
          ) : (
            <ResultPlaceholder icon="🥇" text="Enter gold weight, purity and rate above, then tap Calculate." />
          )}
          </View>

          {/* ── Nisab box ── */}
          <NisabBox items={[
            { value: '7.5 tola',   label: 'Gold Nisab' },
            { value: '87.48g',     label: '(24K pure)' },
          ]} />

          {/* ── Purity table ── */}
          <SectionCard title="Gold Purity Reference">
            <View style={styles.tableHeader}>
              <Text style={[styles.tableCell, { flex: 1.2 }]}>Karat</Text>
              <Text style={styles.tableCell}>Purity</Text>
              <Text style={[styles.tableCell, { textAlign: 'right' }]}>Common Use</Text>
            </View>
            {[
              ['24K', '99.9%', 'Coins, Bars'],
              ['22K', '91.7%', 'Jewellery (most common)'],
              ['21K', '87.5%', 'Jewellery'],
              ['18K', '75.0%', 'Jewellery (less yellow)'],
            ].map(([k, p, u]) => (
              <View key={k} style={[styles.tableRow, purity === k && styles.tableRowActive]}>
                <Text style={[styles.tableData, { flex: 1.2, fontWeight: '700' }]}>{k}</Text>
                <Text style={styles.tableData}>{p}</Text>
                <Text style={[styles.tableData, { textAlign: 'right' }]}>{u}</Text>
              </View>
            ))}
          </SectionCard>

          <InfoCard title="🥇 Gold Nisab" variant="gold">
            <InfoText>Gold Nisab = 7.5 tola = 87.48 grams of pure (24K) gold</InfoText>
            <InfoText>If gold + other assets reach Nisab after one lunar year — Zakat is due</InfoText>
            <InfoText>Hanafi school: Zakat applies to jewellery. Consult your scholar.</InfoText>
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
  segmentRow: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  segment: {
    flex: 1, paddingVertical: 10, paddingHorizontal: spacing.sm,
    borderWidth: 1.5, borderColor: colors.ink200,
    borderRadius: radius.sm, alignItems: 'center',
    backgroundColor: colors.parchment, minWidth: 60,
  },
  segmentActive: { borderColor: colors.g600, backgroundColor: colors.g50 },
  segmentGold:   { borderColor: colors.gold,  backgroundColor: colors.goldPale },
  segmentText: { fontSize: 13, fontWeight: '600', color: colors.ink500 },
  segmentTextActive: { color: colors.g900 },
  segmentTextGold:   { color: colors.goldDeep, fontWeight: '800' },
  hint: { fontSize: 12, color: colors.ink400, marginTop: spacing.sm },
  calcBtn: {
    backgroundColor: colors.gold,
    borderRadius: radius.sm,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: spacing.sm,
    shadowColor: colors.gold,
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
  tableHeader: {
    flexDirection: 'row', backgroundColor: colors.ink,
    borderRadius: radius.xs,
    paddingVertical: 8, paddingHorizontal: spacing.sm, marginBottom: 2,
  },
  tableCell: { flex: 1, fontSize: 11, fontWeight: '700', color: colors.white, textTransform: 'uppercase', letterSpacing: 0.5 },
  tableRow: {
    flexDirection: 'row', paddingVertical: 9, paddingHorizontal: spacing.sm,
    borderBottomWidth: 1, borderBottomColor: colors.parchmentD,
  },
  tableRowActive: { backgroundColor: colors.goldPale, borderLeftWidth: 3, borderLeftColor: colors.gold },
  tableData: { flex: 1, fontSize: 12, color: colors.ink700 },
});
