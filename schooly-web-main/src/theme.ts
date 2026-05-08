/**
 * Scholar Slate Institutional Intelligence — Global Theme
 * Auto-generated from design.md
 *
 * Usage:
 *   import { theme } from './theme';
 *   // or use CSS custom properties injected via injectTheme()
 */

// ─────────────────────────────────────────────
// COLOR TOKENS
// ─────────────────────────────────────────────
export const colors = {
  // Surfaces
  surface:                  '#f8f9ff',
  surfaceDim:               '#cbdbf5',
  surfaceBright:            '#f8f9ff',
  surfaceContainerLowest:   '#ffffff',
  surfaceContainerLow:      '#eff4ff',
  surfaceContainer:         '#e5eeff',
  surfaceContainerHigh:     '#dce9ff',
  surfaceContainerHighest:  '#d3e4fe',

  // On-Surface
  onSurface:                '#0b1c30',
  onSurfaceVariant:         '#464554',
  inverseSurface:           '#213145',
  inverseOnSurface:         '#eaf1ff',

  // Outline
  outline:                  '#767586',
  outlineVariant:           '#c7c4d7',

  // Primary — Deep Indigo
  surfaceTint:              '#494bd6',
  primary:                  '#1304ac',
  onPrimary:                '#ffffff',
  primaryContainer:         '#3130c0',
  onPrimaryContainer:       '#afb1ff',
  inversePrimary:           '#c0c1ff',
  primaryFixed:             '#e1e0ff',
  primaryFixedDim:          '#c0c1ff',
  onPrimaryFixed:           '#07006c',
  onPrimaryFixedVariant:    '#2f2dbe',

  // Secondary — Royal Purple
  secondary:                '#6b38d4',
  onSecondary:              '#ffffff',
  secondaryContainer:       '#8455ee',
  onSecondaryContainer:     '#fffbff',
  secondaryFixed:           '#e9ddff',
  secondaryFixedDim:        '#d0bcff',
  onSecondaryFixed:         '#23005c',
  onSecondaryFixedVariant:  '#5517be',

  // Tertiary — Forest Green (semantic success)
  tertiary:                 '#003b26',
  onTertiary:               '#ffffff',
  tertiaryContainer:        '#025439',
  onTertiaryContainer:      '#82c7a4',
  tertiaryFixed:            '#abf2cd',
  tertiaryFixedDim:         '#8fd5b2',
  onTertiaryFixed:          '#002114',
  onTertiaryFixedVariant:   '#005237',

  // Error
  error:                    '#ba1a1a',
  onError:                  '#ffffff',
  errorContainer:           '#ffdad6',
  onErrorContainer:         '#93000a',

  // Background (Ice Blue — reduces eye strain)
  background:               '#f8f9ff',
  onBackground:             '#0b1c30',
  surfaceVariant:           '#d3e4fe',
} as const;

// ─────────────────────────────────────────────
// TYPOGRAPHY TOKENS
// ─────────────────────────────────────────────
export const typography = {
  displayXl: {
    fontFamily: 'Manrope, sans-serif',
    fontSize:   '36px',
    fontWeight: '800',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
  },
  headlineMd: {
    fontFamily: 'Manrope, sans-serif',
    fontSize:   '20px',
    fontWeight: '700',
    lineHeight: '1.4',
  },
  headlineSm: {
    fontFamily: 'Manrope, sans-serif',
    fontSize:   '18px',
    fontWeight: '700',
    lineHeight: '1.4',
  },
  bodyMd: {
    fontFamily: 'Inter, sans-serif',
    fontSize:   '14px',
    fontWeight: '400',
    lineHeight: '1.6',
  },
  labelBold: {
    fontFamily:    'Inter, sans-serif',
    fontSize:      '12px',
    fontWeight:    '700',
    lineHeight:    '1',
    letterSpacing: '0.05em',
    textTransform: 'uppercase' as const,
  },
  caption: {
    fontFamily:    'Inter, sans-serif',
    fontSize:      '10px',
    fontWeight:    '600',
    lineHeight:    '1.2',
    letterSpacing: '0.02em',
    textTransform: 'uppercase' as const,
  },
} as const;

// ─────────────────────────────────────────────
// BORDER RADIUS TOKENS
// ─────────────────────────────────────────────
export const rounded = {
  sm:      '0.5rem',   //  8px — decorative icon containers
  DEFAULT: '1rem',     // 16px — cards, inputs
  md:      '1.5rem',   // 24px
  lg:      '2rem',     // 32px
  xl:      '3rem',     // 48px
  full:    '9999px',   // pills — buttons, nav items, avatars
} as const;

// ─────────────────────────────────────────────
// SPACING TOKENS
// ─────────────────────────────────────────────
export const spacing = {
  unit:             4,    // px — base grid unit
  containerPadding: 40,   // px — safe area around dashboard content
  elementGap:       24,   // px — gap between sibling elements
  sidebarWidth:     288,  // px — fixed sidebar width
  sectionMargin:    40,   // px — vertical rhythm between sections
} as const;

/** Spacing helper: multiples of 4px */
export const sp = (units: number) => `${units * spacing.unit}px`;

// ─────────────────────────────────────────────
// ELEVATION / DEPTH TOKENS
// ─────────────────────────────────────────────
export const elevation = {
  /** Glassmorphic sidebar — floats over canvas */
  sidebar: {
    backdropFilter: 'blur(20px)',
    boxShadow:      '8px 0 24px rgba(0, 0, 0, 0.04)',
  },
  /** Flat card — tonal border only, no shadow */
  card: {
    background: colors.surfaceContainerLowest,
    border:     `1px solid ${colors.outlineVariant}1a`, // 10% opacity
    boxShadow:  'none',
  },
  /** Primary CTA glow */
  primaryGlow: {
    boxShadow: `0 4px 16px rgba(19, 4, 172, 0.20)`,  // primary/20
  },
} as const;

// ─────────────────────────────────────────────
// COMPONENT-LEVEL TOKENS
// ─────────────────────────────────────────────
export const components = {
  button: {
    primary: {
      background:   colors.primary,
      color:        colors.onPrimary,
      borderRadius: rounded.full,
      boxShadow:    elevation.primaryGlow.boxShadow,
      padding:      `${sp(3)} ${sp(6)}`,
    },
    secondary: {
      background:   colors.surfaceContainerLowest,
      color:        colors.onSurface,
      border:       `1px solid ${colors.outlineVariant}`,
      borderRadius: rounded.full,
      padding:      `${sp(3)} ${sp(6)}`,
    },
  },
  input: {
    background:   colors.surfaceContainerLow,
    borderRadius: rounded.full,
    border:       'transparent',
    borderFocus:  colors.primary,
    padding:      `${sp(3)} ${sp(5)}`,
    color:        colors.onSurface,
  },
  navItem: {
    active: {
      background:   colors.surfaceContainerLowest,
      color:        colors.primary,
      borderRadius: rounded.full,
      boxShadow:    elevation.primaryGlow.boxShadow,
    },
    inactive: {
      background:   'transparent',
      color:        colors.onSurfaceVariant,
      borderRadius: rounded.full,
      hoverTranslate: 'translateX(2px)',
    },
  },
  metricCard: {
    background:   colors.surfaceContainerLowest,
    border:       `1px solid ${colors.outlineVariant}1a`,
    borderRadius: rounded.DEFAULT,
    padding:      sp(6),
  },
  progressBar: {
    height:       '12px',
    borderRadius: rounded.full,
    trackOpacity: 0.2,
  },
  avatar: {
    borderRadius: rounded.full,
    border:       `2px solid ${colors.surfaceContainerLowest}`,
    boxShadow:    `0 2px 8px rgba(0, 0, 0, 0.10)`,
  },
} as const;

// ─────────────────────────────────────────────
// FULL THEME OBJECT
// ─────────────────────────────────────────────
export const theme = {
  colors,
  typography,
  rounded,
  spacing,
  sp,
  elevation,
  components,
} as const;

export type Theme = typeof theme;
export default theme;

// ─────────────────────────────────────────────
// CSS CUSTOM PROPERTIES INJECTOR
// Call once at app root: injectTheme()
// ─────────────────────────────────────────────
export function injectTheme(root: HTMLElement = document.documentElement): void {
  const vars: Record<string, string> = {
    // Surfaces
    '--color-surface':                   colors.surface,
    '--color-surface-dim':               colors.surfaceDim,
    '--color-surface-bright':            colors.surfaceBright,
    '--color-surface-container-lowest':  colors.surfaceContainerLowest,
    '--color-surface-container-low':     colors.surfaceContainerLow,
    '--color-surface-container':         colors.surfaceContainer,
    '--color-surface-container-high':    colors.surfaceContainerHigh,
    '--color-surface-container-highest': colors.surfaceContainerHighest,

    // On-Surface
    '--color-on-surface':                colors.onSurface,
    '--color-on-surface-variant':        colors.onSurfaceVariant,
    '--color-inverse-surface':           colors.inverseSurface,
    '--color-inverse-on-surface':        colors.inverseOnSurface,

    // Outline
    '--color-outline':                   colors.outline,
    '--color-outline-variant':           colors.outlineVariant,

    // Primary
    '--color-surface-tint':              colors.surfaceTint,
    '--color-primary':                   colors.primary,
    '--color-on-primary':                colors.onPrimary,
    '--color-primary-container':         colors.primaryContainer,
    '--color-on-primary-container':      colors.onPrimaryContainer,
    '--color-inverse-primary':           colors.inversePrimary,
    '--color-primary-fixed':             colors.primaryFixed,
    '--color-primary-fixed-dim':         colors.primaryFixedDim,
    '--color-on-primary-fixed':          colors.onPrimaryFixed,
    '--color-on-primary-fixed-variant':  colors.onPrimaryFixedVariant,

    // Secondary
    '--color-secondary':                 colors.secondary,
    '--color-on-secondary':              colors.onSecondary,
    '--color-secondary-container':       colors.secondaryContainer,
    '--color-on-secondary-container':    colors.onSecondaryContainer,
    '--color-secondary-fixed':           colors.secondaryFixed,
    '--color-secondary-fixed-dim':       colors.secondaryFixedDim,
    '--color-on-secondary-fixed':        colors.onSecondaryFixed,
    '--color-on-secondary-fixed-variant':colors.onSecondaryFixedVariant,

    // Tertiary
    '--color-tertiary':                  colors.tertiary,
    '--color-on-tertiary':               colors.onTertiary,
    '--color-tertiary-container':        colors.tertiaryContainer,
    '--color-on-tertiary-container':     colors.onTertiaryContainer,
    '--color-tertiary-fixed':            colors.tertiaryFixed,
    '--color-tertiary-fixed-dim':        colors.tertiaryFixedDim,
    '--color-on-tertiary-fixed':         colors.onTertiaryFixed,
    '--color-on-tertiary-fixed-variant': colors.onTertiaryFixedVariant,

    // Error
    '--color-error':                     colors.error,
    '--color-on-error':                  colors.onError,
    '--color-error-container':           colors.errorContainer,
    '--color-on-error-container':        colors.onErrorContainer,

    // Background
    '--color-background':                colors.background,
    '--color-on-background':             colors.onBackground,
    '--color-surface-variant':           colors.surfaceVariant,

    // Typography
    '--font-brand':                      'Manrope, sans-serif',
    '--font-body':                       'Inter, sans-serif',

    // Font sizes
    '--text-display-xl':                 '36px',
    '--text-headline-md':                '20px',
    '--text-headline-sm':                '18px',
    '--text-body-md':                    '14px',
    '--text-label':                      '12px',
    '--text-caption':                    '10px',

    // Border radius
    '--rounded-sm':                      rounded.sm,
    '--rounded-base':                    rounded.DEFAULT,
    '--rounded-md':                      rounded.md,
    '--rounded-lg':                      rounded.lg,
    '--rounded-xl':                      rounded.xl,
    '--rounded-full':                    rounded.full,

    // Spacing
    '--spacing-unit':                    `${spacing.unit}px`,
    '--spacing-container':               `${spacing.containerPadding}px`,
    '--spacing-element-gap':             `${spacing.elementGap}px`,
    '--spacing-sidebar-width':           `${spacing.sidebarWidth}px`,
    '--spacing-section-margin':          `${spacing.sectionMargin}px`,

    // Elevation
    '--shadow-sidebar':                  '8px 0 24px rgba(0, 0, 0, 0.04)',
    '--shadow-primary-glow':             '0 4px 16px rgba(19, 4, 172, 0.20)',
    '--backdrop-sidebar':                'blur(20px)',
  };

  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
}
