import { StyleSheet, TextInput, type TextInputProps, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';

import { getUserUiColors } from './user-theme';

type Props = TextInputProps & {
  label: string;
  error?: string;
};

export function UserFormField({ label, error, style, multiline, ...props }: Props) {
  const colorScheme = useColorScheme();
  const colors = getUserUiColors(colorScheme);

  return (
    <View style={styles.field}>
      <ThemedText type="defaultSemiBold" style={styles.label}>
        {label}
      </ThemedText>
      <TextInput
        placeholderTextColor={colors.muted}
        multiline={multiline}
        style={[
          styles.input,
          {
            backgroundColor: colors.input,
            borderColor: error ? colors.danger : colors.border,
            color: colors.text,
          },
          multiline ? styles.multiline : null,
          style,
        ]}
        {...props}
      />
      {error ? (
        <ThemedText style={[styles.error, { color: colors.danger }]}>{error}</ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
  },
  input: {
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  error: {
    fontSize: 13,
    lineHeight: 18,
  },
});