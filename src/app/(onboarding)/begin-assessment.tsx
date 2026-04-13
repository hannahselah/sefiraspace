import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedButton } from '@/components/ui/themed-button';
import { useAuth } from '@/providers/auth-provider';
import { supabase } from '@/lib/supabase';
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

export default function BeginAssessmentScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const markOnboardingComplete = async () => {
    if (user) {
      await supabase
        .from('profiles')
        .update({ onboarding_completed: true })
        .eq('id', user.id);
    }
  };

  const handleBeginAssessment = async () => {
    await markOnboardingComplete();
    router.replace('/(tabs)/assess?start=true');
  };

  const handleExploreOnOwn = async () => {
    await markOnboardingComplete();
    router.replace('/(tabs)/browse');
  };

  return (
    <ScreenContainer variant="lavender">
      <View style={styles.content}>
        <View style={styles.spacer} />
        <ThemedText variant="heading" style={styles.heading}>
          Discover Your Path
        </ThemedText>
        <ThemedText variant="body" style={styles.body}>
          A few reflective questions to help you find the path that speaks to
          where you are right now. There are no wrong answers -- just honest
          ones.
        </ThemedText>
        <View style={styles.spacer} />
        <PageDots active={2} />
        <ThemedButton
          title="Begin Assessment"
          onPress={handleBeginAssessment}
          style={styles.button}
        />
        <ThemedButton
          title="I'll explore on my own"
          variant="ghost"
          onPress={handleExploreOnOwn}
          style={styles.secondaryButton}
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
    marginBottom: spacing.md,
  },
  secondaryButton: {
    width: '100%',
    marginBottom: spacing['3xl'],
  },
});
