// src/screens/MoreScreen.tsx

import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { colors, spacing, radius } from '../theme';

const ITEMS = [
  {
    icon: '🥇',
    title: 'Gold Zakat',
    screen: 'GoldZakat',
  },
  {
    icon: '📱',
    title: 'PTA Tax',
    screen: 'PTATax',
  },
  {
    icon: '📞',
    title: 'SIM Load Tax',
    screen: 'SimLoadTax',
  },
];

export default function MoreScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.title}>More Calculators</Text>

      {ITEMS.map(item => (
        <TouchableOpacity
          key={item.title}
          style={styles.card}
          onPress={() => navigation.navigate(item.screen)}
        >
          <Text style={styles.icon}>{item.icon}</Text>

          <Text style={styles.text}>
            {item.title}
          </Text>

          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.parchment,
    padding: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: spacing.lg,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  icon: {
    fontSize: 28,
    marginRight: spacing.md,
  },
  text: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  arrow: {
    fontSize: 20,
    color: colors.g600,
  },
});