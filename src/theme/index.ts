// src/theme/index.ts
// PK Tax Calc — Design tokens (mirrors the web app palette)

export const colors = {
  // Brand greens
  g950:      '#051f10',
  g900:      '#0B3D2E',
  g800:      '#0e4f3a',
  g700:      '#116344',
  g600:      '#00A86B',
  g500:      '#00c47d',
  g200:      '#a7f3d0',
  g100:      '#d1fae5',
  g50:       '#f0fdf6',

  // Saffron / Zakat gold
  goldDeep:  '#c47d00',
  gold:      '#E8A020',
  goldLight: '#fef3c7',
  goldPale:  '#fffbeb',

  // Neutrals
  ink:       '#1A1A2E',
  ink700:    '#2d2d44',
  ink500:    '#555570',
  ink400:    '#7878a0',
  ink200:    '#c8c8e0',
  ink100:    '#e8e8f4',
  parchment: '#F7F4EE',
  parchmentD:'#EDE9E0',
  white:     '#ffffff',

  // Semantic
  danger:    '#e53e3e',
  dangerBg:  '#fff5f5',
};

export const spacing = {
  xs:  4,
  sm:  8,
  md:  16,
  lg:  24,
  xl:  32,
  xxl: 48,
};

export const radius = {
  xs: 4,
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  full: 999,
};

export const typography = {
  hero: {
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
    color: colors.white,
  },
  h1: {
    fontSize: 22,
    fontWeight: '800' as const,
    color: colors.ink,
    letterSpacing: -0.3,
  },
  h2: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: colors.ink,
  },
  label: {
    fontSize: 13,
    fontWeight: '700' as const,
    color: colors.ink700,
    marginBottom: 6,
  },
  body: {
    fontSize: 14,
    color: colors.ink500,
    lineHeight: 22,
  },
  caption: {
    fontSize: 12,
    color: colors.ink400,
    lineHeight: 18,
  },
  amount: {
    fontSize: 32,
    fontWeight: '800' as const,
    color: colors.white,
    letterSpacing: -1,
  },
};

export const shadow = {
  sm: {
    shadowColor: '#1A1A2E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  md: {
    shadowColor: '#1A1A2E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  lg: {
    shadowColor: '#1A1A2E',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 12,
  },
};
