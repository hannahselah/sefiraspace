import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedButton } from '@/components/ui/themed-button';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

function PageDots({ active }: { active: number }) {
  return (
    <View style={styles.dotsRow}>
      {[0, 1, 2].map((i) => (
        <View
          key={i}
          style={[styles.dot, i === active && styles.dotActive]}
        />
      ))}
    </View>
  );
}

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <ScreenContainer variant="lavender">
      <View style={styles.content}>
        <View style={styles.spacer} />
        <ThemedText variant="heading" style={styles.heading}>
          Welcome to Sefiraspace
        </ThemedText>
        <ThemedText variant="body" style={styles.body}>
          A space for your spiritual practice, rooted in the wisdom of the
          sefirot.
        </ThemedText>
        <View style={styles.spacer} />
        <PageDots active={0} />
        <ThemedButton
          title="Next"
          onPress={() => router.push('/(onboarding)/about-sefirot')}
          style={styles.button}
        />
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
  spacer: {
    flex: 1,
  },
  heading: {
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  body: {
    textAlign: 'center',
    color: colors.text.secondary,
    lineHeight: 24,
    paddingHorizontal: spacing.lg,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing['2xl'],
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.neutral[300],
  },
  dotActive: {
    backgroundColor: colors.lavender[500],
    width: 24,
  },
  button: {
    width: '100%',
    marginBottom: spacing['3xl'],
  },
});
