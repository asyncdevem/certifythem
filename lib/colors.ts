// CertifyThem Brand Colors
export const colors = {
  // Primary Brand Color - Professional Blue
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',  // Main brand color
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
    950: '#172554',
  },
  
  // Secondary Color - Success Green (for verification)
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',  // Success/verified state
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  
  // Accent Color - Vibrant Purple (for highlights)
  accent: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',  // Accent color
    600: '#9333ea',
    700: '#7e22ce',
    800: '#6b21a8',
    900: '#581c87',
  },
  
  // Warning/Alert Color
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
  
  // Error/Danger Color
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
  
  // Neutral Grays
  neutral: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
    950: '#030712',
  },
} as const;

// Semantic color mappings
export const semanticColors = {
  // Backgrounds
  background: {
    primary: 'bg-white dark:bg-neutral-950',
    secondary: 'bg-neutral-50 dark:bg-neutral-900',
    tertiary: 'bg-neutral-100 dark:bg-neutral-800',
  },
  
  // Text colors
  text: {
    primary: 'text-neutral-900 dark:text-white',
    secondary: 'text-neutral-600 dark:text-neutral-300',
    tertiary: 'text-neutral-500 dark:text-neutral-400',
    inverse: 'text-white dark:text-neutral-900',
  },
  
  // Borders
  border: {
    default: 'border-neutral-200 dark:border-neutral-700',
    focus: 'border-primary-500 dark:border-primary-400',
  },
  
  // Buttons
  button: {
    primary: 'bg-primary-600 hover:bg-primary-700 text-white',
    secondary: 'bg-neutral-100 hover:bg-neutral-200 text-neutral-900 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-white',
    success: 'bg-success-600 hover:bg-success-700 text-white',
    danger: 'bg-error-600 hover:bg-error-700 text-white',
    outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 dark:hover:bg-neutral-800',
  },
  
  // Status indicators
  status: {
    success: 'bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200',
    warning: 'bg-warning-100 text-warning-800 dark:bg-warning-900 dark:text-warning-200',
    error: 'bg-error-100 text-error-800 dark:bg-error-900 dark:text-error-200',
    info: 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200',
  },
} as const;
