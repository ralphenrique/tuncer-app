import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';

import { getUserUiColors } from './user-theme';

type Props = {
    query: string;
    onQueryChange: (value: string) => void;
    onPressAdd: () => void;
    userCount: number;
};

export function  UserToolbar({ query, onQueryChange, onPressAdd, userCount }: Props) {
    const colorScheme = useColorScheme();
    const colors = getUserUiColors(colorScheme);

    return (
        <View style={styles.wrapper}>
            <View style={styles.headerRow}>
                <View>
                    <ThemedText type="title" style={styles.title}>
                        Users
                    </ThemedText>
                    <ThemedText style={{ color: colors.muted }}>
                        {userCount} saved {userCount === 1 ? 'user' : 'users'}
                    </ThemedText>
                </View>
            </View>
            <View style={styles.searchRow}>
                <View style={[styles.searchBox, { backgroundColor: colors.input, borderColor: colors.border }]}>
                    <IconSymbol name="magnifyingglass" size={18} color={colors.muted} />
                    <TextInput
                        value={query}
                        onChangeText={onQueryChange}
                        placeholder="Search name, email, phone"
                        placeholderTextColor={colors.muted}
                        style={[styles.input, { color: colors.text }]}
                        autoCorrect={false}
                        autoCapitalize="none"
                        returnKeyType="search"
                    />
                </View>
                <Pressable style={[styles.addButton, { backgroundColor: colors.accent }]} onPress={onPressAdd}>
                    <IconSymbol name="plus" size={22} color="#fff" />
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        gap: 14,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    title: {
        marginBottom: 4,
    },
    searchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    searchBox: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        borderRadius: 18,
        borderWidth: StyleSheet.hairlineWidth,
        paddingHorizontal: 14,
        paddingVertical: 12,
    },
    input: {
        flex: 1,
        fontSize: 16,
    },
    addButton: {
        height: 48,
        width: 48,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
});