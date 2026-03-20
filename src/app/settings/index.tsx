import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ThemedText } from '@/components/ui/themed-text';
import { ThemedButton } from '@/components/ui/themed-button';
import { useAuth } from '@/providers/auth-provider';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

interface MenuItemProps {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  onPress: () => void;
  color?: string;
}

function MenuItem({ icon, label, onPress, color }: MenuItemProps) {
  return (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemLeft}>
        <Ionicons
          name={icon}
          size={22}
          color={color ?? colors.text.secondary}
        />
        <ThemedText
          variant="body"
          style={[styles.menuItemLabel, color ? { color } : undefined]}
        >
          {label}
        </ThemedText>
      </View>
      <Ionicons
        name="chevron-forward"
        size={18}
        color={colors.neutral[400]}
      />
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const { signOut } = useAuth();

  return (
    <ScreenContainer>
      <View style={styles.container}>
        <View style={styles.section}>
          <MenuItem
            icon="person-circle-outline"
            label="Account"
            onPress={() => router.push('/settings/account')}
          />
          <MenuItem
            icon="shield-checkmark-outline"
            label="Privacy & Security"
            onPress={() => router.push('/settings/privacy-policy')}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <MenuItem
            icon="trash-outline"
            label="Delete Account"
            onPress={() => router.push('/settings/delete-account')}
            color={colors.error}
          />
        </View>

        <View style={styles.spacer} />

        <View style={styles.bottomSection}>
          <ThemedButton
            variant="ghost"
            title="Sign Out"
            onPress={signOut}
          />
          <ThemedText variant="caption" style={styles.version}>
            Sefiraspace v1.0.0
          </ThemedText>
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
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[200],
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  menuItemLabel: {
    marginLeft: spacing.xs,
  },
  divider: {
    height: spacing.sm,
    backgroundColor: colors.neutral[100],
    marginVertical: spacing.sm,
  },
  spacer: {
    flex: 1,
  },
  bottomSection: {
    alignItems: 'center',
    paddingBottom: spacing['2xl'],
    gap: spacing.md,
  },
  version: {
    textAlign: 'center',
  },
});
