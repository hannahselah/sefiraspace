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

/**
 * Map Supabase error messages to warm, user-friendly copy.
 */
function friendlyError(message: string): string {
  if (message.includes('Invalid login credentials')) {
    return "That email and password combination didn't work. Please try again.";
  }
  if (message.includes('Email not confirmed')) {
    return 'Please check your email and confirm your account first.';
  }
  if (message.includes('Too many requests')) {
    return "We're taking a brief pause. Please wait a moment and try again.";
  }
  return 'Something went wrong. Please try again.';
}

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async () => {
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setError(null);
    setLoading(true);

    const { error: signInError } = await signIn(email.trim(), password);

    if (signInError) {
      setError(friendlyError(signInError.message));
    }

    setLoading(false);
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
              Welcome Back
            </ThemedText>
            <ThemedText variant="body" style={styles.subtitle}>
              We're glad to see you again
            </ThemedText>
          </View>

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

            <ThemedInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password"
            />

            {error && (
              <ThemedText style={styles.errorText}>{error}</ThemedText>
            )}

            <ThemedButton
              title="Sign In"
              onPress={handleSignIn}
              loading={loading}
              disabled={loading}
              style={styles.button}
            />
          </View>

          <View style={styles.links}>
            <Link href="/(auth)/forgot-password" asChild>
              <ThemedButton
                variant="ghost"
                title="Forgot your password?"
              />
            </Link>

            <Link href="/(auth)/register" asChild>
              <ThemedButton
                variant="ghost"
                title="New here? Create an account"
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
    gap: spacing.xs,
  },
});
