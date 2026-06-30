import React, { createContext, useContext } from 'react';

interface AdsCtx {
  adsReady: boolean;
}

const defaultCtx: AdsCtx = { adsReady: false };
export const AdsContext = createContext<AdsCtx>(defaultCtx);
export const useAdsReady = () => useContext(AdsContext).adsReady;
