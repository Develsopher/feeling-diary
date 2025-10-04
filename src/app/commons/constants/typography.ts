/**
 * 타이포그래피 토큰 시스템
 * 모바일/데스크톱 분기 및 한글/영문 폰트 분리를 지원하는 타이포그래피 관리
 */

// Font Families
export const FONT_FAMILY = {
  korean: {
    primary: "'Pretendard Variable', 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    secondary: "'Noto Sans KR', sans-serif",
  },
  english: {
    primary: "'Inter Variable', 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    secondary: "'Roboto', sans-serif",
  },
  mono: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
} as const;

// Font Sizes (rem 단위)
export const FONT_SIZE = {
  xs: "0.75rem", // 12px
  sm: "0.875rem", // 14px
  base: "1rem", // 16px
  lg: "1.125rem", // 18px
  xl: "1.25rem", // 20px
  "2xl": "1.5rem", // 24px
  "3xl": "1.875rem", // 30px
  "4xl": "2.25rem", // 36px
  "5xl": "3rem", // 48px
  "6xl": "3.75rem", // 60px
  "7xl": "4.5rem", // 72px
} as const;

// Font Weights
export const FONT_WEIGHT = {
  thin: "100",
  extralight: "200",
  light: "300",
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800",
  black: "900",
} as const;

// Line Heights
export const LINE_HEIGHT = {
  none: "1",
  tight: "1.25",
  snug: "1.375",
  normal: "1.5",
  relaxed: "1.625",
  loose: "2",
} as const;

// Letter Spacing
export const LETTER_SPACING = {
  tighter: "-0.05em",
  tight: "-0.025em",
  normal: "0",
  wide: "0.025em",
  wider: "0.05em",
  widest: "0.1em",
} as const;

// Typography Variants - Mobile
export const TYPOGRAPHY_MOBILE = {
  // Display Styles
  display: {
    large: {
      fontSize: FONT_SIZE["5xl"],
      lineHeight: LINE_HEIGHT.tight,
      fontWeight: FONT_WEIGHT.bold,
      letterSpacing: LETTER_SPACING.tight,
    },
    medium: {
      fontSize: FONT_SIZE["4xl"],
      lineHeight: LINE_HEIGHT.tight,
      fontWeight: FONT_WEIGHT.bold,
      letterSpacing: LETTER_SPACING.tight,
    },
    small: {
      fontSize: FONT_SIZE["3xl"],
      lineHeight: LINE_HEIGHT.snug,
      fontWeight: FONT_WEIGHT.bold,
      letterSpacing: LETTER_SPACING.normal,
    },
  },
  // Heading Styles
  heading: {
    h1: {
      fontSize: FONT_SIZE["2xl"],
      lineHeight: LINE_HEIGHT.snug,
      fontWeight: FONT_WEIGHT.bold,
      letterSpacing: LETTER_SPACING.normal,
    },
    h2: {
      fontSize: FONT_SIZE.xl,
      lineHeight: LINE_HEIGHT.snug,
      fontWeight: FONT_WEIGHT.bold,
      letterSpacing: LETTER_SPACING.normal,
    },
    h3: {
      fontSize: FONT_SIZE.lg,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.semibold,
      letterSpacing: LETTER_SPACING.normal,
    },
    h4: {
      fontSize: FONT_SIZE.base,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.semibold,
      letterSpacing: LETTER_SPACING.normal,
    },
    h5: {
      fontSize: FONT_SIZE.sm,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.semibold,
      letterSpacing: LETTER_SPACING.normal,
    },
    h6: {
      fontSize: FONT_SIZE.xs,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.semibold,
      letterSpacing: LETTER_SPACING.wide,
    },
  },
  // Body Styles
  body: {
    large: {
      fontSize: FONT_SIZE.lg,
      lineHeight: LINE_HEIGHT.relaxed,
      fontWeight: FONT_WEIGHT.regular,
      letterSpacing: LETTER_SPACING.normal,
    },
    medium: {
      fontSize: FONT_SIZE.base,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.regular,
      letterSpacing: LETTER_SPACING.normal,
    },
    small: {
      fontSize: FONT_SIZE.sm,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.regular,
      letterSpacing: LETTER_SPACING.normal,
    },
    xsmall: {
      fontSize: FONT_SIZE.xs,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.regular,
      letterSpacing: LETTER_SPACING.normal,
    },
  },
  // Label Styles
  label: {
    large: {
      fontSize: FONT_SIZE.base,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.medium,
      letterSpacing: LETTER_SPACING.normal,
    },
    medium: {
      fontSize: FONT_SIZE.sm,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.medium,
      letterSpacing: LETTER_SPACING.normal,
    },
    small: {
      fontSize: FONT_SIZE.xs,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.medium,
      letterSpacing: LETTER_SPACING.wide,
    },
  },
  // Caption
  caption: {
    fontSize: FONT_SIZE.xs,
    lineHeight: LINE_HEIGHT.normal,
    fontWeight: FONT_WEIGHT.regular,
    letterSpacing: LETTER_SPACING.normal,
  },
} as const;

// Typography Variants - Desktop
export const TYPOGRAPHY_DESKTOP = {
  // Display Styles
  display: {
    large: {
      fontSize: FONT_SIZE["7xl"],
      lineHeight: LINE_HEIGHT.tight,
      fontWeight: FONT_WEIGHT.bold,
      letterSpacing: LETTER_SPACING.tight,
    },
    medium: {
      fontSize: FONT_SIZE["6xl"],
      lineHeight: LINE_HEIGHT.tight,
      fontWeight: FONT_WEIGHT.bold,
      letterSpacing: LETTER_SPACING.tight,
    },
    small: {
      fontSize: FONT_SIZE["5xl"],
      lineHeight: LINE_HEIGHT.snug,
      fontWeight: FONT_WEIGHT.bold,
      letterSpacing: LETTER_SPACING.normal,
    },
  },
  // Heading Styles
  heading: {
    h1: {
      fontSize: FONT_SIZE["4xl"],
      lineHeight: LINE_HEIGHT.snug,
      fontWeight: FONT_WEIGHT.bold,
      letterSpacing: LETTER_SPACING.normal,
    },
    h2: {
      fontSize: FONT_SIZE["3xl"],
      lineHeight: LINE_HEIGHT.snug,
      fontWeight: FONT_WEIGHT.bold,
      letterSpacing: LETTER_SPACING.normal,
    },
    h3: {
      fontSize: FONT_SIZE["2xl"],
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.semibold,
      letterSpacing: LETTER_SPACING.normal,
    },
    h4: {
      fontSize: FONT_SIZE.xl,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.semibold,
      letterSpacing: LETTER_SPACING.normal,
    },
    h5: {
      fontSize: FONT_SIZE.lg,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.semibold,
      letterSpacing: LETTER_SPACING.normal,
    },
    h6: {
      fontSize: FONT_SIZE.base,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.semibold,
      letterSpacing: LETTER_SPACING.wide,
    },
  },
  // Body Styles
  body: {
    large: {
      fontSize: FONT_SIZE.xl,
      lineHeight: LINE_HEIGHT.relaxed,
      fontWeight: FONT_WEIGHT.regular,
      letterSpacing: LETTER_SPACING.normal,
    },
    medium: {
      fontSize: FONT_SIZE.lg,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.regular,
      letterSpacing: LETTER_SPACING.normal,
    },
    small: {
      fontSize: FONT_SIZE.base,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.regular,
      letterSpacing: LETTER_SPACING.normal,
    },
    xsmall: {
      fontSize: FONT_SIZE.sm,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.regular,
      letterSpacing: LETTER_SPACING.normal,
    },
  },
  // Label Styles
  label: {
    large: {
      fontSize: FONT_SIZE.lg,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.medium,
      letterSpacing: LETTER_SPACING.normal,
    },
    medium: {
      fontSize: FONT_SIZE.base,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.medium,
      letterSpacing: LETTER_SPACING.normal,
    },
    small: {
      fontSize: FONT_SIZE.sm,
      lineHeight: LINE_HEIGHT.normal,
      fontWeight: FONT_WEIGHT.medium,
      letterSpacing: LETTER_SPACING.wide,
    },
  },
  // Caption
  caption: {
    fontSize: FONT_SIZE.sm,
    lineHeight: LINE_HEIGHT.normal,
    fontWeight: FONT_WEIGHT.regular,
    letterSpacing: LETTER_SPACING.normal,
  },
} as const;

// Typography Token Export
export const TYPOGRAPHY_TOKENS = {
  mobile: TYPOGRAPHY_MOBILE,
  desktop: TYPOGRAPHY_DESKTOP,
} as const;

// CSS 변수용 타이포그래피 맵
export const CSS_TYPOGRAPHY_VARS = {
  // Font Families
  "--font-family-korean-primary": FONT_FAMILY.korean.primary,
  "--font-family-korean-secondary": FONT_FAMILY.korean.secondary,
  "--font-family-english-primary": FONT_FAMILY.english.primary,
  "--font-family-english-secondary": FONT_FAMILY.english.secondary,
  "--font-family-mono": FONT_FAMILY.mono,

  // Font Sizes
  "--font-size-xs": FONT_SIZE.xs,
  "--font-size-sm": FONT_SIZE.sm,
  "--font-size-base": FONT_SIZE.base,
  "--font-size-lg": FONT_SIZE.lg,
  "--font-size-xl": FONT_SIZE.xl,
  "--font-size-2xl": FONT_SIZE["2xl"],
  "--font-size-3xl": FONT_SIZE["3xl"],
  "--font-size-4xl": FONT_SIZE["4xl"],
  "--font-size-5xl": FONT_SIZE["5xl"],
  "--font-size-6xl": FONT_SIZE["6xl"],
  "--font-size-7xl": FONT_SIZE["7xl"],

  // Font Weights
  "--font-weight-thin": FONT_WEIGHT.thin,
  "--font-weight-extralight": FONT_WEIGHT.extralight,
  "--font-weight-light": FONT_WEIGHT.light,
  "--font-weight-regular": FONT_WEIGHT.regular,
  "--font-weight-medium": FONT_WEIGHT.medium,
  "--font-weight-semibold": FONT_WEIGHT.semibold,
  "--font-weight-bold": FONT_WEIGHT.bold,
  "--font-weight-extrabold": FONT_WEIGHT.extrabold,
  "--font-weight-black": FONT_WEIGHT.black,

  // Line Heights
  "--line-height-none": LINE_HEIGHT.none,
  "--line-height-tight": LINE_HEIGHT.tight,
  "--line-height-snug": LINE_HEIGHT.snug,
  "--line-height-normal": LINE_HEIGHT.normal,
  "--line-height-relaxed": LINE_HEIGHT.relaxed,
  "--line-height-loose": LINE_HEIGHT.loose,

  // Letter Spacing
  "--letter-spacing-tighter": LETTER_SPACING.tighter,
  "--letter-spacing-tight": LETTER_SPACING.tight,
  "--letter-spacing-normal": LETTER_SPACING.normal,
  "--letter-spacing-wide": LETTER_SPACING.wide,
  "--letter-spacing-wider": LETTER_SPACING.wider,
  "--letter-spacing-widest": LETTER_SPACING.widest,
} as const;

// 타이포그래피 토큰 타입 정의
export type DeviceType = "mobile" | "desktop";
export type FontFamilyTokens = typeof FONT_FAMILY;
export type FontSizeTokens = typeof FONT_SIZE;
export type FontWeightTokens = typeof FONT_WEIGHT;
export type LineHeightTokens = typeof LINE_HEIGHT;
export type LetterSpacingTokens = typeof LETTER_SPACING;
export type TypographyTokens = typeof TYPOGRAPHY_TOKENS;
export type TypographyMobileTokens = typeof TYPOGRAPHY_MOBILE;
export type TypographyDesktopTokens = typeof TYPOGRAPHY_DESKTOP;

