import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedButton } from '@/components/ui/themed-button';
import { useAuth } from '@/providers/auth-provider';
import { spacing } from '@/theme/spacing';

export default function ProfileScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const displayName =
    user?.user_metadata?.display_name || user?.email || 'Traveler';

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <ThemedText variant="heading" style={styles.title}>
          Your Journey
        </ThemedText>
        <ThemedText variant="body" style={styles.greeting}>
          {displayName}
        </ThemedText>
        <ThemedText variant="body" style={styles.subtitle}>
          Your Tree of Life visualization will appear here as you walk the
          sefirotic paths.
        </ThemedText>
        <View style={styles.buttonContainer}>
          <ThemedButton
            variant="secondary"
            title="Settings"
            onPress={() => router.push('/settings')}
          />
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  greeting: {
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: spacing['2xl'],
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 280,
  },
});
