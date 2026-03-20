import { ScrollView, StyleSheet, View } from 'react-native';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <ThemedText variant="subheading" style={styles.sectionTitle}>
        {title}
      </ThemedText>
      {children}
    </View>
  );
}

export default function PrivacyPolicyScreen() {
  return (
    <ScreenContainer>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Section title="Your Privacy Matters">
          <ThemedText variant="body" style={styles.body}>
            Sefiraspace is a space for personal reflection and spiritual
            growth. We believe your inner world deserves the same respect
            and protection as your outer one.
          </ThemedText>
          <ThemedText variant="body" style={styles.body}>
            We have designed this app with your privacy at its heart. Your
            reflections, your journey, and your data belong to you.
          </ThemedText>
        </Section>

        <Section title="Journal Encryption">
          <ThemedText variant="body" style={styles.body}>
            Your journal entries are encrypted on your device using AES-256
            encryption before they are stored. This means that your
            reflections are protected by one of the strongest encryption
            standards available.
          </ThemedText>
          <ThemedText variant="body" style={styles.highlight}>
            Not even we can read your reflections. They are yours alone.
          </ThemedText>
        </Section>

        <Section title="Data We Store">
          <ThemedText variant="label" style={styles.listTitle}>
            What we store:
          </ThemedText>
          <ThemedText variant="body" style={styles.listItem}>
            {'\u2022'} Your profile information (email, display name)
          </ThemedText>
          <ThemedText variant="body" style={styles.listItem}>
            {'\u2022'} Your practice history (which paths you have walked)
          </ThemedText>
          <ThemedText variant="body" style={styles.listItem}>
            {'\u2022'} Your encrypted journal entries
          </ThemedText>

          <ThemedText variant="label" style={styles.listTitleNot}>
            What we do NOT store:
          </ThemedText>
          <ThemedText variant="body" style={styles.listItem}>
            {'\u2022'} Unencrypted journal text
          </ThemedText>
          <ThemedText variant="body" style={styles.listItem}>
            {'\u2022'} Usage analytics or behavioral tracking
          </ThemedText>
          <ThemedText variant="body" style={styles.listItem}>
            {'\u2022'} Third-party advertising data
          </ThemedText>
        </Section>

        <Section title="Your Control">
          <ThemedText variant="body" style={styles.body}>
            You are always in control of your data. If you choose to delete
            your account, all of your data is permanently removed from our
            servers. This includes your profile, practice history, and every
            journal entry. Nothing is retained.
          </ThemedText>
        </Section>

        <Section title="Contact">
          <ThemedText variant="body" style={styles.body}>
            If you have any questions about your privacy or how your data is
            handled, we welcome your inquiry.
          </ThemedText>
          <ThemedText variant="body" style={styles.contactEmail}>
            privacy@sefiraspace.app
          </ThemedText>
        </Section>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  section: {
    marginBottom: spacing['2xl'],
  },
  sectionTitle: {
    marginBottom: spacing.md,
  },
  body: {
    marginBottom: spacing.sm,
    lineHeight: 24,
  },
  highlight: {
    marginBottom: spacing.sm,
    fontStyle: 'italic',
    color: colors.lavender[500],
    lineHeight: 24,
  },
  listTitle: {
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  listTitleNot: {
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  listItem: {
    marginBottom: spacing.xs,
    paddingLeft: spacing.md,
    lineHeight: 22,
  },
  contactEmail: {
    color: colors.teal[500],
    marginTop: spacing.xs,
  },
});
