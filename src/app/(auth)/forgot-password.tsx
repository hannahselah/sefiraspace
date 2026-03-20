import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import { Link } from 'expo-router';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedButton } from '@/components/ui/themed-button';
import { ThemedInput } from '@/components/ui/themed-input';
import { useAuth } from '@/providers/auth-provider';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function ForgotPasswordScreen() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleReset = async () => {
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    setError(null);
    setLoading(true);

    const { error: resetError } = await resetPassword(email.trim());

    if (resetError) {
      setError('Something went wrong. Please check your email and try again.');
      setLoading(false);
      return;
    }

    setLoading(false);
    setSent(true);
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
              Reset Your Password
            </ThemedText>
            <ThemedText variant="body" style={styles.subtitle}>
              Enter your email and we'll send you a link to create a new password.
            </ThemedText>
          </View>

          {sent ? (
            <View style={styles.successContainer}>
              <ThemedText variant="subheading" style={styles.successTitle}>
                Check Your Email
              </ThemedText>
              <ThemedText variant="body" style={styles.successText}>
                We've sent a password reset link to{' '}
                <ThemedText style={styles.emailHighlight}>{email}</ThemedText>.
                It may take a minute to arrive.
              </ThemedText>
              <ThemedText variant="caption" style={styles.spamHint}>
                Don't see it? Check your spam folder.
              </ThemedText>
            </View>
          ) : (
            <View style={styles.form}>
              <ThemedInput
                label="Email"
                placeholder="your@email.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
              />

              {error && (
                <ThemedText style={styles.errorText}>{error}</ThemedText>
              )}

              <ThemedButton
                title="Send Reset Link"
                onPress={handleReset}
                loading={loading}
                disabled={loading}
                style={styles.button}
              />
            </View>
          )}

          <View style={styles.links}>
            <Link href="/(auth)/login" asChild>
              <ThemedButton
                variant="ghost"
                title="Back to Sign In"
              />
            </Link>
          </View>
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
    marginBottom: spacing.md,
  },
  emailHighlight: {
    fontWeight: '600',
    color: colors.lavender[500],
  },
  spamHint: {
    textAlign: 'center',
  },
  links: {
    alignItems: 'center',
  },
});
