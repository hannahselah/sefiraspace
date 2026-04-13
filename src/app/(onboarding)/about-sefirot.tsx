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

export default function AboutSefirotScreen() {
  const router = useRouter();

  return (
    <ScreenContainer variant="lavender">
      <View style={styles.content}>
        <View style={styles.spacer} />
        <ThemedText variant="heading" style={styles.heading}>
          The Sefirot
        </ThemedText>
        <ThemedText variant="body" style={styles.body}>
          In Kabbalistic wisdom, the sefirot are ten divine qualities that flow
          through all of creation -- and through you. Each one reflects a
          different way of being in the world: love, strength, wisdom,
          understanding...
        </ThemedText>
        <ThemedText variant="body" style={[styles.body, styles.bodySecond]}>
          Sefiraspace offers three paths, each exploring the dynamic between two
          sefirot. Your path is not fixed -- it is wherever your soul needs to
          be right now.
        </ThemedText>
        <View style={styles.spacer} />
        <PageDots active={1} />
        <ThemedButton
          title="Next"
          onPress={() => router.push('/(onboarding)/begin-assessment')}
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
  bodySecond: {
    marginTop: spacing.lg,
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
