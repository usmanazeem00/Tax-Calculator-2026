// src/screens/SimLoadTaxScreen.tsx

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
  amount: '',
};

export default function SimLoadTaxScreen() {
  const [form, setForm] = useState(EMPTY);
  const [result, setResult] = useState<any>(null);

  const scrollRef = useRef<ScrollView>(null);
  const resultY = useRef(0);

  const calculate = () => {
    const amount = parseNum(form.amount);

    const totalTax = amount * 0.1304;
    const balance = amount - totalTax;

    setResult({
      amount,
      totalTax,
      balance,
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
          <Text style={styles.heroTitle}>SIM Load Tax Calculator</Text>
          <Text style={styles.heroSub}>
            Calculate actual balance after taxes
          </Text>
        </View>

        <View style={styles.content}>
          <SectionCard title="Load Details">
            <InputField
              label="Load Amount"
              hint="Example: 100"
              value={form.amount}
              onChangeText={v =>
                setForm({
                  amount: v,
                })
              }
            />

            <TouchableOpacity style={styles.calcBtn} onPress={calculate}>
              <Text style={styles.calcBtnText}>Calculate Balance →</Text>
            </TouchableOpacity>
          </SectionCard>

          <View
            onLayout={e => {
              resultY.current = e.nativeEvent.layout.y;
            }}
          >
            {result ? (
              <ResultCard
                title="Load Summary"
                amount={fmt(result.balance)}
                label="Balance Received"
              >
                <ResultRow label="Recharge Amount" value={fmt(result.amount)} />

                <ResultRow
                  label="Taxes Deducted (13.04%)"
                  value={fmt(result.totalTax)}
                  danger
                />

                <ResultRow
                  label="Balance Received"
                  value={fmt(result.balance)}
                  highlight
                />
              </ResultCard>
            ) : (
              <ResultPlaceholder
                icon="📞"
                text="Enter load amount to calculate taxes."
              />
            )}
          </View>

          <InfoCard title="📌 Notes">
            <InfoText>
              Standard prepaid recharge deduction is approximately 13.04%.
            </InfoText>

            <InfoText>
              Actual deductions can vary by province, operator, and package
              type.
            </InfoText>

            <InfoText>
              Rs 100 recharge typically gives about Rs 86.96 usable balance.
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
