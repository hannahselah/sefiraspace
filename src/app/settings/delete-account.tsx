import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedButton } from '@/components/ui/themed-button';
import { ThemedInput } from '@/components/ui/themed-input';
import { useAuth } from '@/providers/auth-provider';
import { deleteAccount } from '@/features/delete-account';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function DeleteAccountScreen() {
  const { signOut } = useAuth();
  const [confirmText, setConfirmText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState('');

  const isConfirmed = confirmText === 'DELETE';

  const handleDelete = async () => {
    if (!isConfirmed) return;

    setIsDeleting(true);
    setError('');

    const result = await deleteAccount(signOut);

    if (result.error) {
      setError(
        'We were unable to delete your account at this time. Please try again, or reach out to us for support.',
      );
      setIsDeleting(false);
    }
    // On success, signOut has already been called.
    // The auth state listener will redirect to the login screen.
  };

  return (
    <ScreenContainer>
      <View style={styles.container}>
        <View style={styles.warningSection}>
          <ThemedText variant="body" style={styles.warningText}>
            This will permanently delete your account and all associated
            data.
          </ThemedText>
          <ThemedText variant="body" style={styles.warningText}>
            This includes your profile, practice history, and all journal
            entries.
          </ThemedText>
          <ThemedText variant="body" style={styles.warningBold}>
            This action cannot be undone.
          </ThemedText>
        </View>

        <View style={styles.confirmSection}>
          <ThemedInput
            label={'Type DELETE to confirm'}
            value={confirmText}
            onChangeText={setConfirmText}
            autoCapitalize="characters"
            autoCorrect={false}
          />
        </View>

        {error ? (
          <ThemedText variant="body" style={styles.errorText}>
            {error}
          </ThemedText>
        ) : null}

        <ThemedButton
          variant="primary"
          title="Delete My Account"
          onPress={handleDelete}
          loading={isDeleting}
          disabled={!isConfirmed}
          style={[
            styles.deleteButton,
            isConfirmed ? styles.deleteButtonEnabled : undefined,
          ]}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  warningSection: {
    backgroundColor: colors.neutral[50],
    borderRadius: spacing.sm,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    borderLeftWidth: 3,
    borderLeftColor: colors.error,
  },
  warningText: {
    marginBottom: spacing.sm,
    lineHeight: 22,
  },
  warningBold: {
    fontWeight: '600',
    color: colors.error,
    lineHeight: 22,
  },
  confirmSection: {
    marginBottom: spacing.lg,
  },
  errorText: {
    color: colors.error,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  deleteButton: {
    backgroundColor: colors.neutral[300],
  },
  deleteButtonEnabled: {
    backgroundColor: colors.error,
  },
});
