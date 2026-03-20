import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { ThemedText } from './themed-text';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

interface LoadingIndicatorProps {
  message?: string;
}

export function LoadingIndicator({
  message = 'Taking a breath...',
}: LoadingIndicatorProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.lavender[400]} />
      <ThemedText variant="caption" style={styles.message}>
        {message}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    padding: spacing.xl,
  },
  message: {
    marginTop: spacing.lg,
    color: colors.text.secondary,
  },
});
