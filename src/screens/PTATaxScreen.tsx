// src/screens/PTATaxScreen.tsx

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

import InputField from '../components/InputField';
import ResultRow from '../components/ResultRow';
import {
  SectionCard,
  ResultCard,
  ResultPlaceholder,
  InfoCard,
  InfoText,
} from '../components/Cards';

import { colors, spacing, radius } from '../theme';
import { parseNum, fmt } from '../utils/taxUtils';

const EMPTY = {
  usdPrice: '',
  usdRate: '285',
};

export default function PTATaxScreen() {
  const [form, setForm] = useState(EMPTY);
  const [result, setResult] = useState<any>(null);

  const scrollRef = useRef<ScrollView>(null);
  const resultY = useRef(0);

  const set = (k: keyof typeof EMPTY, v: string) =>
    setForm(f => ({ ...f, [k]: v }));

  const calculate = () => {
    const usd = parseNum(form.usdPrice);
    const rate = parseNum(form.usdRate);

    const valuePkr = usd * rate;

    let tax = 0;

    if (valuePkr <= 50000) tax = 0;
    else if (valuePkr <= 100000) tax = valuePkr * 0.18;
    else if (valuePkr <= 200000) tax = valuePkr * 0.35;
    else tax = valuePkr * 0.50;

    setResult({
      valuePkr,
      tax,
      total: valuePkr + tax,
    });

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

      <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>PTA Tax Calculator</Text>
          <Text style={styles.heroSub}>
            Estimate taxes on imported mobile phones
          </Text>
        </View>

        <View style={styles.content}>
          <SectionCard title="Phone Details">
            <InputField
              label="Phone Price (USD)"
              hint="Example: 500"
              value={form.usdPrice}
              onChangeText={v => set('usdPrice', v)}
            />

            <InputField
              label="USD to PKR Rate"
              hint="Example: 285"
              value={form.usdRate}
              onChangeText={v => set('usdRate', v)}
            />

            <TouchableOpacity
              style={styles.calcBtn}
              onPress={calculate}
            >
              <Text style={styles.calcBtnText}>
                Calculate PTA Tax →
              </Text>
            </TouchableOpacity>
          </SectionCard>

          <View
            onLayout={e => {
              resultY.current = e.nativeEvent.layout.y;
            }}
          >
            {result ? (
              <ResultCard
                title="PTA Tax Estimate"
                amount={fmt(result.tax)}
                label="Estimated Tax"
              >
                <ResultRow
                  label="Phone Value"
                  value={fmt(result.valuePkr)}
                />

                <ResultRow
                  label="Estimated PTA Tax"
                  value={fmt(result.tax)}
                  danger
                />

                <ResultRow
                  label="Total Cost"
                  value={fmt(result.total)}
                  highlight
                />
              </ResultCard>
            ) : (
              <ResultPlaceholder
                icon="📱"
                text="Enter phone value to calculate PTA tax."
              />
            )}
          </View>

          <InfoCard title="📌 Notes">
            <InfoText>
              Actual PTA duties vary by model and registration type.
            </InfoText>

            <InfoText>
              This calculator provides an estimate only.
            </InfoText>
          </InfoCard>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.parchment },
  hero: {
    backgroundColor: colors.g900,
    padding: spacing.xl,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.white,
  },
  heroSub: {
    color: colors.g200,
    marginTop: 8,
  },
  content: {
    padding: spacing.lg,
    marginTop: -spacing.lg,
  },
  calcBtn: {
    backgroundColor: colors.g600,
    borderRadius: radius.sm,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  calcBtnText: {
    color: colors.white,
    fontWeight: '800',
    fontSize: 15,
  },
});