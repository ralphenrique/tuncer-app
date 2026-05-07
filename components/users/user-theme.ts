import { Colors } from '@/constants/theme';
import type { UserRole } from '@/types/User';
import type { ColorSchemeName } from 'react-native';

export function getUserUiColors(colorScheme: ColorSchemeName) {
  const isDark = colorScheme === 'dark';

  return {
    background: Colors[colorScheme ?? 'light'].background,
    card: isDark ? '#1C2024' : '#FFFFFF',
    cardElevated: isDark ? '#24292E' : '#F8FAFC',
    border: isDark ? '#2F363D' : '#D8E0E8',
    input: isDark ? '#171B1F' : '#F3F7FB',
    inputFocused: isDark ? '#20262B' : '#EAF2F9',
    text: Colors[colorScheme ?? 'light'].text,
    muted: isDark ? '#97A0AA' : '#5C6B77',
    accent: Colors[colorScheme ?? 'light'].tint,
    danger: '#D64545',
    success: '#2E8B57',
  };
}

export function getRoleUiColors(role: UserRole, colorScheme: ColorSchemeName) {
  const isDark = colorScheme === 'dark';

  const roleColors = {
    Rider: {
      background: isDark ? '#1B2B3E' : '#E8F2FF',
      text: isDark ? '#8BC2FF' : '#2563EB',
      border: isDark ? '#2C4460' : '#BFDBFE',
    },
    Merchant: {
      background: isDark ? '#1B3024' : '#E7F7EE',
      text: isDark ? '#7AD39A' : '#15803D',
      border: isDark ? '#2B4A35' : '#BBF7D0',
    },
    'Local Seller': {
      background: isDark ? '#30281B' : '#FFF3DF',
      text: isDark ? '#F0C36A' : '#B45309',
      border: isDark ? '#4A3B2B' : '#FCD34D',
    },
  } as const;

  return roleColors[role];
}