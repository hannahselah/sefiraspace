import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import { Link, useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedButton } from '@/components/ui/themed-button';
import { ThemedInput } from '@/components/ui/themed-input';
import { useAuth } from '@/providers/auth-provider';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

/**
 * Map Supabase registration error messages to warm, user-friendly copy.
 */
function friendlyError(message: string): string {
  if (message.includes('already registered') || message.includes('already been registered')) {
    return 'An account with this email already exists. Try signing in instead.';
  }
  if (message.includes('password') && message.includes('least')) {
    return 'Please choose a password with at least 6 characters.';
  }
  if (message.includes('valid email')) {
    return 'Please enter a valid email address.';
  }
  if (message.includes('Too many requests')) {
    return "We're taking a brief pause. Please wait a moment and try again.";
  }
  return 'Something went wrong. Please try again.';
}

export default function RegisterScreen() {
  const { signUp } = useAuth();
  const router = useRouter();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignUp = async () => {
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!password) {
      setError('Please choose a password.');
      return;
    }
    if (password.length < 6) {
      setError('Please choose a password with at least 6 characters.');
      return;
    }

    setError(null);
    setLoading(true);

    const { error: signUpError } = await signUp(
      email.trim(),
      password,
      displayName.trim() || undefined,
    );

    if (signUpError) {
      setError(friendlyError(signUpError.message));
      setLoading(false);
      return;
    }

    setLoading(false);
    router.replace('/(auth)/verify-email');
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
              Begin Your Journey
            </ThemedText>
            <ThemedText variant="body" style={styles.subtitle}>
              Create your space for growth and reflection
            </ThemedText>
          </View>

          <View style={styles.form}>
            <ThemedInput
              label="Display Name (optional)"
              placeholder="How would you like to be called?"
              value={displayName}
              onChangeText={setDisplayName}
              autoCapitalize="words"
              autoComplete="name"
            />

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

            <ThemedInput
              label="Password"
              placeholder="At least 6 characters"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="new-password"
            />

            {error && (
              <ThemedText style={styles.errorText}>{error}</ThemedText>
            )}

            <ThemedButton
              title="Create Account"
              onPress={handleSignUp}
              loading={loading}
              disabled={loading}
              style={styles.button}
            />
          </View>

          <View style={styles.links}>
            <Link href="/(auth)/login" asChild>
              <ThemedButton
                variant="ghost"
                title="Already have an account? Sign in"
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
    marginBottom: spacing.sm,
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
  links: {
    alignItems: 'center',
  },
});
