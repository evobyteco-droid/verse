// Blossom Pink to Bottle Green Color Palette
export const lightColors = {
  // Primary gradient colors
  primary: '#F8B4D9', // Blossom Pink (lightest)
  primaryMedium: '#E892C4',
  primaryDark: '#D670AF',
  
  // Secondary gradient colors
  secondary: '#7CB342', // Bottle Green (lighter)
  secondaryMedium: '#558B2F',
  secondaryDark: '#33691E', // Bottle Green (darkest)
  
  // Background colors
  background: '#FFF5F8', // Very light pink tint
  surface: '#FFFFFF',
  surfaceVariant: '#FFF0F5',
  
  // Text colors
  textPrimary: '#1A1A2E',
  textSecondary: '#4A4A5A',
  textTertiary: '#7A7A8A',
  textInverse: '#FFFFFF',
  
  // Accent colors
  accent: '#C85C8E',
  accentLight: '#FFB6C1',
  
  // UI colors
  border: '#F0D0E0',
  divider: '#F5E0EA',
  shadow: 'rgba(200, 92, 142, 0.15)',
  shadowStrong: 'rgba(200, 92, 142, 0.25)',
  
  // Status colors
  success: '#558B2F',
  warning: '#F9A825',
  error: '#E53935',
  info: '#42A5F5',
  
  // Gradient arrays
  gradientPrimary: ['#F8B4D9', '#E892C4', '#C85C8E'],
  gradientSecondary: ['#7CB342', '#558B2F', '#33691E'],
  gradientMixed: ['#F8B4D9', '#D670AF', '#558B2F'],
  backgroundGradient: ['#FFF5F8', '#FFF0F5', '#F8FDF5'],
};

export const darkColors = {
  // Primary gradient colors
  primary: '#F8B4D9', // Blossom Pink remains
  primaryMedium: '#E892C4',
  primaryDark: '#D670AF',
  
  // Secondary - Dark Bottle Green to Black
  secondary: '#558B2F',
  secondaryMedium: '#33691E',
  secondaryDark: '#1B3D0C', // Dark bottle green
  
  // Background colors
  background: '#0D1117', // Near black with slight green tint
  surface: '#161B22',
  surfaceVariant: '#1C2128',
  
  // Text colors
  textPrimary: '#F0F6FC',
  textSecondary: '#B4BCD0',
  textTertiary: '#6E7681',
  textInverse: '#0D1117',
  
  // Accent colors
  accent: '#F8B4D9',
  accentLight: '#E892C4',
  
  // UI colors
  border: '#30363D',
  divider: '#21262D',
  shadow: 'rgba(0, 0, 0, 0.5)',
  shadowStrong: 'rgba(0, 0, 0, 0.7)',
  
  // Status colors
  success: '#7CB342',
  warning: '#FFD54F',
  error: '#FF5252',
  info: '#4FC3F7',
  
  // Gradient arrays
  gradientPrimary: ['#F8B4D9', '#E892C4', '#C85C8E'],
  gradientSecondary: ['#558B2F', '#33691E', '#1B3D0C'],
  gradientMixed: ['#F8B4D9', '#C85C8E', '#33691E'],
  backgroundGradient: ['#0D1117', '#161B22', '#0D1F0D'],
};

export type Colors = typeof lightColors;
