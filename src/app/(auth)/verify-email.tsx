import { StyleSheet, View } from 'react-native';
import { Link } from 'expo-router';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedButton } from '@/components/ui/themed-button';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function VerifyEmailScreen() {
  return (
    <ScreenContainer>
      <View style={styles.content}>
        <View style={styles.header}>
          <ThemedText variant="heading" style={styles.title}>
            Check Your Email
          </ThemedText>
        </View>

        <View style={styles.body}>
          <ThemedText variant="body" style={styles.message}>
            We've sent a verification link to your email. Tap the link to
            activate your account.
          </ThemedText>

          <ThemedText variant="caption" style={styles.hint}>
            Didn't receive it? Check your spam folder or try again in a few
            minutes.
          </ThemedText>
        </View>

        <View style={styles.links}>
          <Link href="/(auth)/login" asChild>
            <ThemedButton
              variant="secondary"
              title="Back to Sign In"
            />
          </Link>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  header: {
    marginBottom: spacing['2xl'],
  },
  title: {
    textAlign: 'center',
  },
  body: {
    marginBottom: spacing['3xl'],
  },
  message: {
    textAlign: 'center',
    marginBottom: spacing.lg,
    color: colors.text.secondary,
    lineHeight: 24,
  },
  hint: {
    textAlign: 'center',
  },
  links: {
    alignItems: 'center',
  },
});
