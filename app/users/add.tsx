import { useState } from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';

import { router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { UserFormField } from '@/components/users/user-form-field';
import { UserRoleSelector } from '@/components/users/user-role-selector';
import { getUserUiColors } from '@/components/users/user-theme';
import { addUser, getDuplicateFieldErrors, loadUsers } from '@/data/users';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { UserInput, UserRole } from '@/types/User';

type FormState = Omit<UserInput, 'role'> & {
  role: UserRole | '';
};

type FormErrors = Partial<Record<keyof FormState, string>> & {
  form?: string;
};

const EMAIL_PROVIDER_DOMAINS = new Set(['gmail.com', 'googlemail.com', 'hotmail.com', 'outlook.com', 'yahoo.com']);

const initialFormState: FormState = {
  fullName: '',
  email: '',
  phoneNumber: '',
  role: '',
  address: '',
};

function validateRequiredFields(form: FormState): FormErrors {
  const nextErrors: FormErrors = {};

  if (!form.fullName.trim()) {
    nextErrors.fullName = 'Full name is required.';
  }

  if (!form.email.trim()) {
    nextErrors.email = 'Email is required.';
  }

  if (!form.phoneNumber.trim()) {
    nextErrors.phoneNumber = 'Phone number is required.';
  }

  if (!form.role) {
    nextErrors.role = 'Role is required.';
  }

  if (!form.address.trim()) {
    nextErrors.address = 'Address is required.';
  }

  return nextErrors;
}

function validateEmail(email: string) {
  const trimmedEmail = email.trim().toLowerCase();

  if (!trimmedEmail) {
    return 'Email is required.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(trimmedEmail)) {
    return 'Enter a valid email address.';
  }

  const domain = trimmedEmail.split('@')[1];

  if (!domain || !EMAIL_PROVIDER_DOMAINS.has(domain)) {
    return 'Use a Gmail, Hotmail, Outlook, or Yahoo email address.';
  }

  return null;
}

export default function AddUserScreen() {
  const colorScheme = useColorScheme();
  const colors = getUserUiColors(colorScheme);
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSaving, setIsSaving] = useState(false);

  function updateField<FieldName extends keyof FormState>(field: FieldName, value: FormState[FieldName]) {
    setForm((previousForm) => ({ ...previousForm, [field]: value }));
    setErrors((previousErrors) => ({ ...previousErrors, [field]: undefined, form: undefined }));
  }

  async function handleSave() {
    const requiredErrors = validateRequiredFields(form);

    if (Object.keys(requiredErrors).length > 0) {
      setErrors(requiredErrors);
      return;
    }

    const emailError = validateEmail(form.email);

    if (emailError) {
      setErrors({ email: emailError });
      return;
    }

    if (!form.role) {
      setErrors({ role: 'Role is required.' });
      return;
    }

    setIsSaving(true);

    const userInput: UserInput = {
      fullName: form.fullName,
      email: form.email,
      phoneNumber: form.phoneNumber,
      role: form.role,
      address: form.address,
    };

    try {
      const existingUsers = await loadUsers();
      const duplicateErrors = getDuplicateFieldErrors(existingUsers, userInput);
      const hasDuplicateErrors = Boolean(duplicateErrors.email || duplicateErrors.phoneNumber);

      if (hasDuplicateErrors) {
        setErrors({
          ...duplicateErrors,
          form: 'Email and phone number must be unique.',
        });
        return;
      }

      await addUser(userInput);
      router.back();
    } catch {
      setErrors({ form: 'Unable to save user right now.' });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <ThemedView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView behavior={Platform.select({ ios: 'padding', android: undefined })} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <ThemedText type="title" style={styles.title}>
              Add user
            </ThemedText>
            <ThemedText style={[styles.description, { color: colors.muted }]}>
              All fields are required. Email and phone number must be unique.
            </ThemedText>

            {errors.form ? (
              <View style={[styles.banner, { borderColor: colors.danger, backgroundColor: colors.input }]}>
                <ThemedText style={{ color: colors.danger }}>{errors.form}</ThemedText>
              </View>
            ) : null}

            <View style={styles.form}>
              <UserFormField
                label="Full name"
                value={form.fullName}
                onChangeText={(value) => updateField('fullName', value)}
                placeholder="Enter full name"
                autoCapitalize="words"
                error={errors.fullName}
              />
              <UserFormField
                label="Email"
                value={form.email}
                onChangeText={(value) => updateField('email', value)}
                placeholder="Enter email"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                error={errors.email}
              />
              <UserFormField
                label="Phone number"
                value={form.phoneNumber}
                onChangeText={(value) => updateField('phoneNumber', value)}
                placeholder="Enter phone number"
                keyboardType="phone-pad"
                error={errors.phoneNumber}
              />
              <UserRoleSelector
                value={form.role}
                onChange={(role) => updateField('role', role)}
                error={errors.role}
              />
              <UserFormField
                label="Address"
                value={form.address}
                onChangeText={(value) => updateField('address', value)}
                placeholder="Enter address"
                autoCapitalize="words"
                multiline
                error={errors.address}
              />
            </View>

            <Pressable
              onPress={handleSave}
              disabled={isSaving}
              style={({ pressed }) => [
                styles.saveButton,
                {
                  backgroundColor: colors.accent,
                  opacity: pressed || isSaving ? 0.85 : 1,
                },
              ]}>
              {isSaving ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <ThemedText type="defaultSemiBold" style={styles.saveButtonLabel}>
                  Save user
                </ThemedText>
              )}
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 32,
  },
  card: {
    gap: 18,
  },
  title: {
    marginBottom: -2,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
  },
  banner: {
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
  },
  form: {
    gap: 16,
  },
  saveButton: {
    alignItems: 'center',
    borderRadius: 18,
    paddingVertical: 16,
  },
  saveButtonLabel: {
    color: '#fff',
    fontSize: 16,
  },
});
