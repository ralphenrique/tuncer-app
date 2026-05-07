import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { User } from '@/types/User';

import { getRoleUiColors, getUserUiColors } from './user-theme';

type Props = {
  user: User;
  onPress: () => void;
};

function getInitials(fullName: string) {
  return fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0]?.toUpperCase())
    .join('');
}

export function UserCard({ user, onPress }: Props) {
  const colorScheme = useColorScheme();
  const colors = getUserUiColors(colorScheme);
  const roleColors = getRoleUiColors(user.role, colorScheme);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.88 : 1,
        },
      ]}>
      <View style={[styles.avatar, { backgroundColor: colors.cardElevated, borderColor: colors.border }]}>
        <ThemedText type="defaultSemiBold" style={{ color: colors.accent }}>
          {getInitials(user.fullName)}
        </ThemedText>
      </View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <ThemedText type="defaultSemiBold" style={styles.name} numberOfLines={1}>
            {user.fullName}
          </ThemedText>
          <View
            style={[
              styles.badge,
              {
                backgroundColor: roleColors.background,
                borderColor: roleColors.border,
              },
            ]}>
            <ThemedText style={{ color: roleColors.text, fontSize: 12 }}>{user.role}</ThemedText>
          </View>
        </View>

        <ThemedText style={[styles.meta, { color: colors.muted }]} numberOfLines={1}>
          {user.email}
        </ThemedText>
      </View>

      <IconSymbol name="chevron.right" size={18} color={colors.muted} style={styles.chevron} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: 24,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    elevation: 2,
  },
  avatar: {
    height: 52,
    width: 52,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
  },
  content: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  name: {
    flex: 1,
    fontSize: 17,
  },
  badge: {
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  meta: {
    fontSize: 14,
  },
  chevron: {
    marginLeft: 4,
  },
});