import { TouchableOpacity, StyleSheet } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/auth-provider';
import { ThemedText } from '@/components/ui/themed-text';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function OnboardingLayout() {
  const router = useRouter();
  const { user } = useAuth();

  const handleSkip = async () => {
    if (user) {
      await supabase
        .from('profiles')
        .update({ onboarding_completed: true })
        .eq('id', user.id);
    }
    router.replace('/(tabs)');
  };

  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerTransparent: true,
        headerTitle: '',
        headerBackVisible: false,
        headerRight: () => (
          <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
            <ThemedText variant="label" style={styles.skipText}>
              Skip
            </ThemedText>
          </TouchableOpacity>
        ),
      }}
    >
      <Stack.Screen name="welcome" />
      <Stack.Screen name="about-sefirot" />
      <Stack.Screen name="begin-assessment" />
    </Stack>
  );
}

const styles = StyleSheet.create({
  skipButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  skipText: {
    color: colors.text.secondary,
  },
});
