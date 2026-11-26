export const colors = {
  primary: '#1a5276', // same palette as the printed report
  primaryDark: '#123a54',
  secondary: '#2e86c1',
  tint: '#d4e6f1',
  tintSoft: '#eaf2f8',
  bg: '#f4f7fa',
  card: '#ffffff',
  border: '#dbe3ea',
  text: '#1b2a36',
  muted: '#6b7c8a',
  success: '#1e8449',
  successBg: '#e6f4ea',
  danger: '#c0392b',
  dangerBg: '#fdecea',
  warning: '#b9770e',
  warningBg: '#fef5e0',
  info: '#2471a3',
  infoBg: '#e8f1f8',
  white: '#ffffff',
};

export const fonts = {
  regular: 'Cairo_400Regular',
  semibold: 'Cairo_600SemiBold',
  bold: 'Cairo_700Bold',
};

export const radius = { sm: 8, md: 12, lg: 16, pill: 999 };
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };

export const shadow = {
  shadowColor: '#0b2a3f',
  shadowOpacity: 0.08,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 2 },
  elevation: 2,
} as const;
