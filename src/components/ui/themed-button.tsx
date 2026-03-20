import {
  TouchableOpacity,
  TouchableOpacityProps,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { ThemedText } from './themed-text';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { shadows } from '@/theme/shadows';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ThemedButtonProps extends Omit<TouchableOpacityProps, 'children'> {
  variant?: ButtonVariant;
  title: string;
  loading?: boolean;
}

export function ThemedButton({
  variant = 'primary',
  title,
  loading = false,
  disabled,
  style,
  ...props
}: ThemedButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.base,
        containerVariants[variant],
        isDisabled && styles.disabled,
        style as ViewStyle,
      ]}
      disabled={isDisabled}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === 'primary'
              ? colors.text.inverse
              : colors.lavender[500]
          }
          size="small"
        />
      ) : (
        <ThemedText style={[styles.text, textVariants[variant]]}>
          {title}
        </ThemedText>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: spacing.sm,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    minHeight: 48,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
  },
});

const containerVariants = StyleSheet.create({
  primary: {
    backgroundColor: colors.lavender[500],
    ...shadows.sm,
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.teal[500],
  },
  ghost: {
    backgroundColor: 'transparent',
  },
});

const textVariants = StyleSheet.create({
  primary: {
    color: colors.text.inverse,
  } as TextStyle,
  secondary: {
    color: colors.teal[500],
  } as TextStyle,
  ghost: {
    color: colors.lavender[500],
  } as TextStyle,
});
