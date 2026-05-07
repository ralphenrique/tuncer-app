import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';

import { useLocalSearchParams } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { getUserUiColors } from '@/components/users/user-theme';
import { getUserById } from '@/data/users';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { User } from '@/types/User';

function getInitials(fullName: string) {
  return fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

type DetailRowProps = {
  icon: 'mail' | 'phone' | 'location.fill' | 'person.fill';
  label: string;
  value: string;
  colors: ReturnType<typeof getUserUiColors>;
};

function DetailRow({ icon, label, value, colors }: DetailRowProps) {
  return (
    <View style={[styles.row, { borderColor: colors.border, backgroundColor: colors.input }]}>
      <View style={[styles.rowIcon, { backgroundColor: colors.cardElevated }]}>
        <IconSymbol name={icon} size={18} color={colors.accent} />
      </View>
      <View style={styles.rowContent}>
        <ThemedText style={[styles.rowLabel, { color: colors.muted }]}>{label}</ThemedText>
        <ThemedText type="defaultSemiBold" style={styles.rowValue} numberOfLines={2}>
          {value}
        </ThemedText>
      </View>
    </View>
  );
}

export default function UserDetailScreen() {
  const colorScheme = useColorScheme();
  const colors = getUserUiColors(colorScheme);
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const userId = Array.isArray(id) ? id[0] : id;
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function fetchUser() {
      if (!userId) {
        if (isActive) {
          setError('Missing user id.');
          setLoading(false);
        }
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const foundUser = await getUserById(userId);

        if (isActive) {
          if (foundUser) {
            setUser(foundUser);
          } else {
            setError('User not found.');
          }
        }
      } catch {
        if (isActive) {
          setError('Unable to load user details right now.');
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    void fetchUser();

    return () => {
      isActive = false;
    };
  }, [userId]);

  return (
    <ThemedView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {loading ? (
          <View style={styles.loadingState}>
            <ActivityIndicator size="large" color={colors.accent} />
            <ThemedText style={{ color: colors.muted }}>Loading user details...</ThemedText>
          </View>
        ) : error || !user ? (
          <View style={[styles.emptyCard, { borderColor: colors.border, backgroundColor: colors.card }]}>
            <IconSymbol name="person.crop.circle" size={44} color={colors.muted} />
            <ThemedText type="subtitle" style={styles.emptyTitle}>
              {error ?? 'User not available'}
            </ThemedText>
            <ThemedText style={[styles.emptyCopy, { color: colors.muted }]}>
              The user record could not be found in local storage.
            </ThemedText>
          </View>
        ) : (
          <>
            <View style={[styles.hero, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
                <ThemedText type="title" style={styles.avatarText}>
                  {getInitials(user.fullName)}
                </ThemedText>
              </View>
              <ThemedText type="title" style={styles.name}>
                {user.fullName}
              </ThemedText>
              <View style={[styles.roleChip, { backgroundColor: colors.input, borderColor: colors.border }]}>
                <ThemedText style={{ color: colors.text }}>{user.role}</ThemedText>
              </View>
            </View>

            <View style={styles.section}>
              <ThemedText type="subtitle" style={styles.sectionTitle}>
                Profile
              </ThemedText>
              <DetailRow icon="person.fill" label="Full name" value={user.fullName} colors={colors} />
              <DetailRow icon="mail" label="Email" value={user.email} colors={colors} />
              <DetailRow icon="phone" label="Phone number" value={user.phoneNumber} colors={colors} />
              <DetailRow icon="location.fill" label="Address" value={user.address} colors={colors} />
            </View>
          </>
        )}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 18,
    paddingBottom: 32,
  },
  loadingState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: 12,
  },
  emptyCard: {
    alignItems: 'center',
    borderRadius: 28,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 24,
    gap: 12,
  },
  emptyTitle: {
    textAlign: 'center',
  },
  emptyCopy: {
    textAlign: 'center',
    lineHeight: 22,
  },
  hero: {
    alignItems: 'center',
    borderRadius: 28,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 24,
    gap: 12,
  },
  avatar: {
    height: 92,
    width: 92,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
  },
  name: {
    textAlign: 'center',
  },
  roleChip: {
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    marginLeft: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    borderRadius: 22,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
  },
  rowIcon: {
    height: 36,
    width: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowContent: {
    flex: 1,
    gap: 4,
  },
  rowLabel: {
    fontSize: 13,
  },
  rowValue: {
    fontSize: 16,
    lineHeight: 22,
  },
});
