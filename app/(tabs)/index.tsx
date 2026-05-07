import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';

import { router, useFocusEffect } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { UserCard } from '@/components/users/user-card';
import { getUserUiColors } from '@/components/users/user-theme';
import { UserToolbar } from '@/components/users/user-toolbar';
import { loadUsers } from '@/data/users';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { User } from '@/types/User';

function matchesQuery(user: User, query: string) {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return true;
  }

  const normalizedQuery = trimmedQuery.toLowerCase();
  const normalizedPhoneQuery = trimmedQuery.replace(/\D/g, '');
  const hasPhoneQuery = normalizedPhoneQuery.length > 0;

  return (
    user.fullName.toLowerCase().includes(normalizedQuery) ||
    user.email.toLowerCase().includes(normalizedQuery) ||
    (hasPhoneQuery && user.phoneNumber.replace(/\D/g, '').includes(normalizedPhoneQuery))
  );
}

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = getUserUiColors(colorScheme);
  const [users, setUsers] = useState<User[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function fetchUsers() {
        try {
          setLoading(true);
          setError(null);
          const storedUsers = await loadUsers();

          if (isActive) {
            setUsers(storedUsers);
          }
        } catch {
          if (isActive) {
            setError('Unable to load users right now.');
          }
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      }

      void fetchUsers();

      return () => {
        isActive = false;
      };
    }, [])
  );

  const filteredUsers = users.filter((user) => matchesQuery(user, query));

  return (
    <ThemedView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.toolbarBackground, { backgroundColor: colors.background }]}>
        <View style={styles.toolbarContent}>
          <UserToolbar
            query={query}
            onQueryChange={setQuery}
            onPressAdd={() => router.push('/users/add' as never)}
            userCount={users.length}
          />
        </View>
      </View>
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <UserCard
            user={item}
            onPress={() => router.push({ pathname: '/users/[id]', params: { id: item.id } } as never)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            {loading ? (
              <ActivityIndicator size="large" color={colors.accent} />
            ) : (
              <>
                <ThemedText type="subtitle" style={styles.emptyTitle}>
                  {error ? 'Could not load users' : query.trim() ? 'No matches found' : 'No users yet'}
                </ThemedText>
                <ThemedText style={[styles.emptyCopy, { color: colors.muted }]}>
                  {error
                    ? error
                    : query.trim()
                      ? 'Try a different name, email, or phone number.'
                      : 'Use the plus button to add your first user.'}
                </ThemedText>
              </>
            )}
          </View>
        }
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  toolbarBackground: {
    width: '100%',
    paddingTop: 20,
    paddingBottom: 14,
  },
  toolbarContent: {
    paddingHorizontal: 20,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
  },
  separator: {
    height: 12,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 56,
    gap: 10,
  },
  emptyTitle: {
    textAlign: 'center',
  },
  emptyCopy: {
    textAlign: 'center',
    maxWidth: 300,
  },
});
