import { StyleSheet, View } from 'react-native';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { spacing } from '@/theme/spacing';

export default function BrowseScreen() {
  return (
    <ScreenContainer>
      <View style={styles.content}>
        <ThemedText variant="heading" style={styles.title}>
          Explore Paths
        </ThemedText>
        <ThemedText variant="body" style={styles.subtitle}>
          Browse all sefirotic paths and find what resonates with you.
        </ThemedText>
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
  subtitle: {
    textAlign: 'center',
  },
});
