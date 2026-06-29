// src/utils/taxUtils.ts
// PK Tax Calc — Finance Bill 2026 rates

// ─── FORMATTING ─────────────────────────────────────────────
export const fmt = (n: number): string =>
  'Rs ' + Math.round(n).toLocaleString('en-PK');

export const fmtPlain = (n: number): string =>
  Math.round(n).toLocaleString('en-PK');

export const parseNum = (v: string): number =>
  parseFloat(String(v).replace(/[^0-9.]/g, '')) || 0;

// ─── TAX YEARS ──────────────────────────────────────────────
export const TAX_YEARS = [
  { id: 'TY2027', label: '2026-27 (Finance Bill 2026) — Current' },
  { id: 'TY2026', label: '2025-26 (Finance Act 2025)' },
] as const;

export type TaxYear = 'TY2027' | 'TY2026';
export const DEFAULT_TAX_YEAR: TaxYear = 'TY2027';

// ─── SALARIED SLABS ─────────────────────────────────────────
// TY2026 — Finance Act 2025
const SALARIED_TY2026 = [
  { min: 0,       max: 600000,   rate: 0,    fixed: 0 },
  { min: 600001,  max: 1200000,  rate: 0.05, fixed: 0 },
  { min: 1200001, max: 2200000,  rate: 0.15, fixed: 30000 },
  { min: 2200001, max: 3200000,  rate: 0.25, fixed: 180000 },
  { min: 3200001, max: 4100000,  rate: 0.30, fixed: 430000 },
  { min: 4100001, max: Infinity, rate: 0.35, fixed: 700000 },
];

// TY2027 — Finance Bill 2026 (effective July 2026)
const SALARIED_TY2027 = [
  { min: 0,       max: 600000,   rate: 0,    fixed: 0 },
  { min: 600001,  max: 1200000,  rate: 0.01, fixed: 0 },
  { min: 1200001, max: 2200000,  rate: 0.11, fixed: 6000 },
  { min: 2200001, max: 3200000,  rate: 0.20, fixed: 116000 },
  { min: 3200001, max: 4100000,  rate: 0.25, fixed: 316000 },
  { min: 4100001, max: 5600000,  rate: 0.29, fixed: 541000 },
  { min: 5600001, max: 7000000,  rate: 0.32, fixed: 976000 },
  { min: 7000001, max: Infinity, rate: 0.35, fixed: 1424000 },
];

// ─── BUSINESS SLABS ─────────────────────────────────────────
// Same for TY2026 and TY2027 (Finance Bill 2026 unchanged)
const BUSINESS_SLABS = [
  { min: 0,       max: 600000,   rate: 0,    fixed: 0 },
  { min: 600001,  max: 1200000,  rate: 0.15, fixed: 0 },
  { min: 1200001, max: 1600000,  rate: 0.20, fixed: 90000 },
  { min: 1600001, max: 3200000,  rate: 0.30, fixed: 170000 },
  { min: 3200001, max: 5600000,  rate: 0.40, fixed: 650000 },
  { min: 5600001, max: Infinity, rate: 0.45, fixed: 1610000 },
];

export type Slab = { min: number; max: number; rate: number; fixed: number };

export function getSlabs(isSalaried: boolean, taxYear: TaxYear = DEFAULT_TAX_YEAR): Slab[] {
  if (isSalaried) return taxYear === 'TY2027' ? SALARIED_TY2027 : SALARIED_TY2026;
  return BUSINESS_SLABS;
}

export function calcIncomeTax(income: number, isSalaried = true, taxYear: TaxYear = DEFAULT_TAX_YEAR): number {
  const slabs = getSlabs(isSalaried, taxYear);
  for (const slab of slabs) {
    if (income <= slab.max) {
      return slab.fixed + Math.max(0, income - slab.min) * slab.rate;
    }
  }
  return 0;
}

export function getActiveSlab(income: number, isSalaried = true, taxYear: TaxYear = DEFAULT_TAX_YEAR): Slab {
  const slabs = getSlabs(isSalaried, taxYear);
  return slabs.find(s => income <= s.max) ?? slabs[slabs.length - 1];
}

// ─── ZAKAT ──────────────────────────────────────────────────
export const NISAB_GOLD_GRAMS   = 87.48;   // 7.5 tola
export const NISAB_SILVER_GRAMS = 612.36;  // 52.5 tola
export const GOLD_RATE_PER_GRAM   = 26000; // Rs/gram 24K — update regularly
export const SILVER_RATE_PER_GRAM = 320;   // Rs/gram — update regularly
export const NISAB_GOLD_PKR   = NISAB_GOLD_GRAMS   * GOLD_RATE_PER_GRAM;
export const NISAB_SILVER_PKR = NISAB_SILVER_GRAMS * SILVER_RATE_PER_GRAM;
export const ZAKAT_RATE = 0.025;

// Gold purity factors
export const PURITY: Record<string, number> = {
  '24K': 1,
  '22K': 22 / 24,
  '21K': 21 / 24,
  '18K': 18 / 24,
};

export const TOLA_TO_GRAM = 11.664;
