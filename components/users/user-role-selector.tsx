import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { USER_ROLES, type UserRole } from '@/types/User';

import { getUserUiColors } from './user-theme';

type Props = {
  value: UserRole | '';
  onChange: (role: UserRole) => void;
  error?: string;
};

export function UserRoleSelector({ value, onChange, error }: Props) {
  const colorScheme = useColorScheme();
  const colors = getUserUiColors(colorScheme);

  return (
    <View style={styles.wrapper}>
      <ThemedText type="defaultSemiBold" style={styles.label}>
        Role
      </ThemedText>
      <View style={styles.row}>
        {USER_ROLES.map((role) => {
          const selected = value === role;

          return (
            <Pressable
              key={role}
              onPress={() => onChange(role)}
              style={[
                styles.chip,
                {
                  backgroundColor: selected ? colors.accent : colors.input,
                  borderColor: selected ? colors.accent : colors.border,
                },
              ]}>
              <ThemedText
                type="defaultSemiBold"
                style={{ color: selected ? '#fff' : colors.text, fontSize: 14 }}>
                {role}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>
      {error ? <ThemedText style={[styles.error, { color: colors.danger }]}>{error}</ThemedText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },
  label: {
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  error: {
    fontSize: 13,
    lineHeight: 18,
  },
});