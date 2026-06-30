// App.tsx — Root entry point
import React, { useState, useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import mobileAds, { MaxAdContentRating } from 'react-native-google-mobile-ads';
import { AdsContext } from './src/context/AdsContext';

export default function App() {
  const [adsReady, setAdsReady] = useState(false);

  useEffect(() => {
    const fallback = setTimeout(() => setAdsReady(true), 5000);
    mobileAds()
      .initialize()
      .then(() => {
        clearTimeout(fallback);
        setAdsReady(true);
        if (__DEV__) mobileAds().openAdInspector();
      })
      .catch(() => { clearTimeout(fallback); setAdsReady(true); });
  }, []);

  return (
    <AdsContext.Provider value={{ adsReady }}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <AppNavigator />
      </GestureHandlerRootView>
    </AdsContext.Provider>
  );
}
