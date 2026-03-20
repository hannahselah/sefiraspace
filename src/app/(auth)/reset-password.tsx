import { useState, useEffect } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import * as Linking from 'expo-linking';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedButton } from '@/components/ui/themed-button';
import { ThemedInput } from '@/components/ui/themed-input';
import { useAuth } from '@/providers/auth-provider';
import { createSessionFromUrl } from '@/lib/deep-link-handler';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function ResetPasswordScreen() {
  const { updatePassword } = useAuth();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // On mount, extract URL params and establish session from deep link
  useEffect(() => {
    const handleUrl = async () => {
      try {
        const initialUrl = await Linking.getInitialURL();
        if (initialUrl) {
          await createSessionFromUrl(initialUrl);
        }
      } catch {
        // Session may already be established or URL may not have tokens
        // This is not a blocking error
      }
    };

    handleUrl();
  }, []);

  const handleUpdatePassword = async () => {
    if (!newPassword) {
      setError('Please enter a new password.');
      return;
    }
    if (newPassword.length < 6) {
      setError('Please choose a password with at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please try again.');
      return;
    }

    setError(null);
    setLoading(true);

    const { error: updateError } = await updatePassword(newPassword);

    if (updateError) {
      setError('Something went wrong. Please try again.');
      setLoading(false);
      return;
    }

    setLoading(false);
    setSuccess(true);
    // Auth state change will redirect to authenticated app automatically
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <ThemedText variant="heading" style={styles.title}>
              Create New Password
            </ThemedText>
            <ThemedText variant="body" style={styles.subtitle}>
              Choose a new password for your account
            </ThemedText>
          </View>

          {success ? (
            <View style={styles.successContainer}>
              <ThemedText variant="subheading" style={styles.successTitle}>
                Password Updated
              </ThemedText>
              <ThemedText variant="body" style={styles.successText}>
                Your password has been updated successfully. You'll be
                redirected to the app shortly.
              </ThemedText>
            </View>
          ) : (
            <View style={styles.form}>
              <ThemedInput
                label="New Password"
                placeholder="At least 6 characters"
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry
                autoCapitalize="none"
                autoComplete="new-password"
              />

              <ThemedInput
                label="Confirm Password"
                placeholder="Enter your password again"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                autoCapitalize="none"
                autoComplete="new-password"
              />

              {error && (
                <ThemedText style={styles.errorText}>{error}</ThemedText>
              )}

              <ThemedButton
                title="Update Password"
                onPress={handleUpdatePassword}
                loading={loading}
                disabled={loading}
                style={styles.button}
              />
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  header: {
    marginBottom: spacing['3xl'],
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    textAlign: 'center',
    color: colors.text.secondary,
  },
  form: {
    marginBottom: spacing.xl,
  },
  errorText: {
    color: colors.error,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  button: {
    marginTop: spacing.sm,
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  successTitle: {
    textAlign: 'center',
    color: colors.success,
    marginBottom: spacing.md,
  },
  successText: {
    textAlign: 'center',
    color: colors.text.secondary,
  },
});
