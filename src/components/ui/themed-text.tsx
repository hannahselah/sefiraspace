import { Text, TextProps, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';

type TextVariant = 'heading' | 'subheading' | 'body' | 'caption' | 'label';

interface ThemedTextProps extends TextProps {
  variant?: TextVariant;
}

export function ThemedText({
  variant = 'body',
  style,
  ...props
}: ThemedTextProps) {
  return <Text style={[styles.base, variantStyles[variant], style]} {...props} />;
}

const styles = StyleSheet.create({
  base: {
    color: colors.text.primary,
  },
});

const variantStyles = StyleSheet.create({
  heading: {
    fontFamily: typography.families.heading,
    fontSize: typography.sizes['3xl'],
    fontWeight: typography.weights.bold,
    lineHeight: typography.sizes['3xl'] * typography.lineHeights.tight,
    color: colors.text.primary,
  },
  subheading: {
    fontFamily: typography.families.heading,
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semibold,
    lineHeight: typography.sizes.xl * typography.lineHeights.tight,
    color: colors.text.primary,
  },
  body: {
    fontFamily: typography.families.body,
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.base * typography.lineHeights.normal,
    color: colors.text.primary,
  },
  caption: {
    fontFamily: typography.families.body,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.sm * typography.lineHeights.normal,
    color: colors.text.muted,
  },
  label: {
    fontFamily: typography.families.body,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    lineHeight: typography.sizes.sm * typography.lineHeights.tight,
    color: colors.text.secondary,
  },
});
