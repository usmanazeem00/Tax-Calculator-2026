// src/navigation/AppNavigator.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen      from '../screens/HomeScreen';
import IncomeTaxScreen from '../screens/IncomeTaxScreen';
import ZakatScreen     from '../screens/ZakatScreen';
import GoldZakatScreen from '../screens/GoldZakatScreen';
import { colors, radius } from '../theme';
import MoreScreen from '../screens/MoreScreen';
import PTATaxScreen from '../screens/PTATaxScreen';
import SimLoadTaxScreen from '../screens/SimLoadTaxScreen';
const Stack = createNativeStackNavigator();
const Tab   = createBottomTabNavigator();

// ─── Tab icons (emoji — no vector-icons dependency needed) ──
const TAB_ICONS: Record<string, string> = {
  Home: '🏠',
  IncomeTax: '🧾',
  Zakat: '☪️',
  More: '⋯',
};
function CustomTabBar({ state, descriptors, navigation }: any) {
  return (
    <View style={tabStyles.bar}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel ?? route.name;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={tabStyles.tab}
            activeOpacity={0.7}
          >
            <Text style={tabStyles.icon}>{TAB_ICONS[route.name]}</Text>
            <Text style={[tabStyles.label, isFocused && tabStyles.labelActive]}>
              {label}
            </Text>
            {isFocused && <View style={tabStyles.dot} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ─── Stack for each tab (allows deeper navigation later) ────
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
       <Stack.Screen name="PTATax" component={PTATaxScreen} />
      <Stack.Screen name="SimLoadTax" component={SimLoadTaxScreen} />
      <Stack.Screen name="GoldZakat" component={GoldZakatScreen} />
    </Stack.Navigator>
  );
}

function IncomeTaxStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="IncomeTaxMain" component={IncomeTaxScreen} />
    </Stack.Navigator>
  );
}

function ZakatStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ZakatMain" component={ZakatScreen} />
    </Stack.Navigator>
  );
}

function GoldZakatStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="GoldZakatMain" component={GoldZakatScreen} />
    </Stack.Navigator>
  );
}

function PTATaxStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PTATaxMain" component={PTATaxScreen} />
    </Stack.Navigator>
  );
}

function SimLoadTaxStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SimLoadTaxMain" component={SimLoadTaxScreen} />
    </Stack.Navigator>
  );
}

function MoreStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MoreMain" component={MoreScreen} />
      <Stack.Screen name="GoldZakat" component={GoldZakatScreen} />
      <Stack.Screen name="PTATax" component={PTATaxScreen} />
      <Stack.Screen name="SimLoadTax" component={SimLoadTaxScreen} />
    </Stack.Navigator>
  );
}


// ─── Main navigator ─────────────────────────────────────────
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={{ headerShown: false }}
      >
        <Tab.Screen name="Home"      component={HomeStack}       options={{ tabBarLabel: 'Home' }} />
        <Tab.Screen name="IncomeTax" component={IncomeTaxStack}  options={{ tabBarLabel: 'Tax' }} />
        <Tab.Screen name="Zakat"     component={ZakatStack}      options={{ tabBarLabel: 'Zakat' }} />
        <Tab.Screen name="More"      component={MoreStack}       options={{ tabBarLabel: 'More' }}/>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const tabStyles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.ink100,
    paddingBottom: 8,
    paddingTop: 4,
    shadowColor: colors.ink,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 12,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 8,
    position: 'relative',
  },
  icon: {
    fontSize: 22,
    marginBottom: 2,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.ink400,
    letterSpacing: 0.3,
  },
  labelActive: {
    color: colors.g600,
    fontWeight: '800',
  },
  dot: {
    position: 'absolute',
    top: 0,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.g600,
  },
});
