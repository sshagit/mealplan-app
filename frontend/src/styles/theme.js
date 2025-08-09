// Cultural color palette inspired by South Indian aesthetics
export const colors = {
  // Primary colors - warm saffron and turmeric tones
  primary: {
    main: '#FF6B35', // Saffron orange
    light: '#FF8A65',
    dark: '#E64A19',
    50: '#FFF3E0',
    100: '#FFE0B2',
    200: '#FFCC80',
    300: '#FFB74D',
    400: '#FFA726',
    500: '#FF6B35',
    600: '#FB8C00',
    700: '#F57C00',
    800: '#EF6C00',
    900: '#E65100'
  },

  // Secondary colors - curry leaf green and coconut white
  secondary: {
    main: '#4CAF50', // Curry leaf green
    light: '#81C784',
    dark: '#388E3C',
    50: '#F1F8E9',
    100: '#DCEDC8',
    200: '#C5E1A5',
    300: '#AED581',
    400: '#9CCC65',
    500: '#4CAF50',
    600: '#7CB342',
    700: '#689F38',
    800: '#558B2F',
    900: '#33691E'
  },

  // Accent colors - tamarind brown and cardamom cream
  accent: {
    tamarind: '#8D4004',
    cardamom: '#F5F5DC',
    turmeric: '#FFDB58',
    chili: '#DC143C',
    coconut: '#FFFDD0'
  },

  // Neutral colors
  neutral: {
    white: '#FFFFFF',
    cream: '#FFF8E7', // Warm background
    lightGray: '#F5F5F5',
    gray: '#9E9E9E',
    darkGray: '#424242',
    black: '#212121'
  },

  // Status colors
  status: {
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#F44336',
    info: '#2196F3'
  },

  // Gradient combinations
  gradients: {
    primary: 'linear-gradient(135deg, #FF6B35 0%, #F57C00 100%)',
    secondary: 'linear-gradient(135deg, #4CAF50 0%, #81C784 100%)',
    warm: 'linear-gradient(135deg, #FFF8E7 0%, #FFE0B2 100%)',
    sunset: 'linear-gradient(135deg, #FF6B35 0%, #FFDB58 50%, #F57C00 100%)'
  }
};

// Typography inspired by traditional and modern Indian design
export const typography = {
  fontFamily: {
    primary: '"Poppins", "Segoe UI", "Roboto", sans-serif',
    display: '"Playfair Display", "Georgia", serif',
    body: '"Poppins", "Segoe UI", "Roboto", sans-serif'
  },
  
  fontSize: {
    xs: '0.75rem',   // 12px
    sm: '0.875rem',  // 14px
    base: '1rem',    // 16px
    lg: '1.125rem',  // 18px
    xl: '1.25rem',   // 20px
    '2xl': '1.5rem', // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
    '6xl': '3.75rem'   // 60px
  },

  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700
  },

  lineHeight: {
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2
  }
};

// Spacing system
export const spacing = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '3rem',   // 48px
  '3xl': '4rem',   // 64px
  '4xl': '6rem',   // 96px
  '5xl': '8rem'    // 128px
};

// Border radius
export const borderRadius = {
  none: '0',
  sm: '0.25rem',    // 4px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  xl: '0.75rem',    // 12px
  '2xl': '1rem',    // 16px
  '3xl': '1.5rem',  // 24px
  full: '9999px'
};

// Shadows with warm undertones
export const shadows = {
  sm: '0 1px 2px 0 rgba(255, 107, 53, 0.05)',
  md: '0 4px 6px -1px rgba(255, 107, 53, 0.1), 0 2px 4px -1px rgba(255, 107, 53, 0.06)',
  lg: '0 10px 15px -3px rgba(255, 107, 53, 0.1), 0 4px 6px -2px rgba(255, 107, 53, 0.05)',
  xl: '0 20px 25px -5px rgba(255, 107, 53, 0.1), 0 10px 10px -5px rgba(255, 107, 53, 0.04)',
  '2xl': '0 25px 50px -12px rgba(255, 107, 53, 0.25)',
  inner: 'inset 0 2px 4px 0 rgba(255, 107, 53, 0.06)'
};

// Animation timings
export const transitions = {
  fast: '150ms ease-in-out',
  medium: '300ms ease-in-out',
  slow: '500ms ease-in-out'
};

// Breakpoints for responsive design
export const breakpoints = {
  xs: '320px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
};

// Component-specific theme values
export const components = {
  card: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.xl,
    boxShadow: shadows.md,
    padding: spacing.lg
  },
  
  button: {
    borderRadius: borderRadius.lg,
    fontWeight: typography.fontWeight.medium,
    transition: transitions.medium
  },
  
  input: {
    borderRadius: borderRadius.md,
    borderColor: colors.neutral.lightGray,
    focusBorderColor: colors.primary.main,
    fontSize: typography.fontSize.base
  }
};

export default {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  transitions,
  breakpoints,
  components
};
