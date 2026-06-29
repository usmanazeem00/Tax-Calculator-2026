// App.tsx — Root entry point
// Replace the default App.tsx in your React Native project with this file

import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import mobileAds,{MaxAdContentRating}  from 'react-native-google-mobile-ads';
import { useEffect } from 'react';
export default function App() {

useEffect(() => {
  mobileAds()
    .setRequestConfiguration({
      maxAdContentRating: MaxAdContentRating.PG,
      testDeviceIdentifiers: ['56C0CC12E9B8A8AE0ED2E8B0B3CF63B4'],
    })
    .then(() => mobileAds().initialize())
    .then(adapterStatuses => {
      console.log('✅ MobileAds ready:', JSON.stringify(adapterStatuses));
    })
    .catch(err => {
      console.log('❌ MobileAds error:', err);
    });
}, []);
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppNavigator />
    </GestureHandlerRootView>
  );
}
