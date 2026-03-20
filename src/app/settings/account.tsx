import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedButton } from '@/components/ui/themed-button';
import { ThemedInput } from '@/components/ui/themed-input';
import { useAuth } from '@/providers/auth-provider';
import { supabase } from '@/lib/supabase';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function AccountScreen() {
  const { user, updatePassword } = useAuth();
  const currentEmail = user?.email ?? '';

  // Email editing state
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailMessage, setEmailMessage] = useState('');
  const [emailError, setEmailError] = useState('');

  // Password editing state
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleUpdateEmail = async () => {
    if (!newEmail.trim()) {
      setEmailError('Please enter an email address.');
      return;
    }

    setEmailLoading(true);
    setEmailError('');
    setEmailMessage('');

    const { error } = await supabase.auth.updateUser({ email: newEmail });

    if (error) {
      setEmailError(
        'We could not update your email right now. Please try again.',
      );
    } else {
      setEmailMessage(
        'A confirmation link has been sent to your new email address.',
      );
      setIsEditingEmail(false);
      setNewEmail('');
    }

    setEmailLoading(false);
  };

  const handleUpdatePassword = async () => {
    if (!newPassword.trim()) {
      setPasswordError('Please enter a new password.');
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError('Password should be at least 8 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }

    setPasswordLoading(true);
    setPasswordError('');
    setPasswordMessage('');

    const { error } = await updatePassword(newPassword);

    if (error) {
      setPasswordError(
        'We could not update your password right now. Please try again.',
      );
    } else {
      setPasswordMessage('Your password has been updated.');
      setIsEditingPassword(false);
      setNewPassword('');
      setConfirmPassword('');
    }

    setPasswordLoading(false);
  };

  return (
    <ScreenContainer>
      <View style={styles.container}>
        {/* Email Section */}
        <View style={styles.section}>
          <ThemedText variant="subheading" style={styles.sectionTitle}>
            Email
          </ThemedText>
          <ThemedText variant="body" style={styles.currentValue}>
            {currentEmail}
          </ThemedText>

          {isEditingEmail ? (
            <View style={styles.editSection}>
              <ThemedInput
                label="New email address"
                value={newEmail}
                onChangeText={setNewEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                error={emailError}
              />
              <View style={styles.editActions}>
                <ThemedButton
                  variant="primary"
                  title="Save"
                  onPress={handleUpdateEmail}
                  loading={emailLoading}
                />
                <ThemedButton
                  variant="ghost"
                  title="Cancel"
                  onPress={() => {
                    setIsEditingEmail(false);
                    setNewEmail('');
                    setEmailError('');
                  }}
                />
              </View>
            </View>
          ) : (
            <ThemedButton
              variant="secondary"
              title="Update Email"
              onPress={() => {
                setIsEditingEmail(true);
                setEmailMessage('');
              }}
            />
          )}

          {emailMessage ? (
            <ThemedText variant="caption" style={styles.successMessage}>
              {emailMessage}
            </ThemedText>
          ) : null}
        </View>

        <View style={styles.divider} />

        {/* Password Section */}
        <View style={styles.section}>
          <ThemedText variant="subheading" style={styles.sectionTitle}>
            Password
          </ThemedText>

          {isEditingPassword ? (
            <View style={styles.editSection}>
              <ThemedInput
                label="New password"
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry
                autoCapitalize="none"
              />
              <ThemedInput
                label="Confirm new password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                autoCapitalize="none"
                error={passwordError}
              />
              <View style={styles.editActions}>
                <ThemedButton
                  variant="primary"
                  title="Save"
                  onPress={handleUpdatePassword}
                  loading={passwordLoading}
                />
                <ThemedButton
                  variant="ghost"
                  title="Cancel"
                  onPress={() => {
                    setIsEditingPassword(false);
                    setNewPassword('');
                    setConfirmPassword('');
                    setPasswordError('');
                  }}
                />
              </View>
            </View>
          ) : (
            <ThemedButton
              variant="secondary"
              title="Change Password"
              onPress={() => {
                setIsEditingPassword(true);
                setPasswordMessage('');
              }}
            />
          )}

          {passwordMessage ? (
            <ThemedText variant="caption" style={styles.successMessage}>
              {passwordMessage}
            </ThemedText>
          ) : null}
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: spacing.lg,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    marginBottom: spacing.sm,
  },
  currentValue: {
    marginBottom: spacing.md,
    color: colors.text.secondary,
  },
  editSection: {
    marginTop: spacing.sm,
  },
  editActions: {
    gap: spacing.sm,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.neutral[200],
    marginHorizontal: spacing.lg,
    marginVertical: spacing.lg,
  },
  successMessage: {
    color: colors.success,
    marginTop: spacing.sm,
  },
});
