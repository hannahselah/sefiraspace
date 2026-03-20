import { View, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '@/theme/colors';

type Variant = 'lavender' | 'teal' | 'gold' | 'neutral';

interface SacredGeometryBgProps {
  variant?: Variant;
  children?: React.ReactNode;
}

const gradientColors: Record<Variant, readonly [string, string, string]> = {
  lavender: [colors.lavender[50], colors.background, colors.lavender[50]],
  teal: [colors.teal[50], colors.background, colors.teal[50]],
  gold: [colors.gold[50], colors.background, colors.gold[50]],
  neutral: [colors.neutral[50], colors.background, colors.neutral[100]],
};

/**
 * A subtle sacred geometry background with gradient and low-opacity
 * geometric circles arranged in a Seed of Life pattern.
 * Overlay opacity is kept at 0.06 so the pattern is atmospheric,
 * not distracting.
 */
export function SacredGeometryBg({
  variant = 'lavender',
  children,
}: SacredGeometryBgProps) {
  const { width, height } = Dimensions.get('window');
  const cx = width / 2;
  const cy = height / 2;
  const r = Math.min(width, height) * 0.18;

  // Seed of Life: one centre circle + 6 around it
  const circles = [
    { x: cx, y: cy },
    { x: cx + r, y: cy },
    { x: cx - r, y: cy },
    { x: cx + r / 2, y: cy - r * 0.866 },
    { x: cx - r / 2, y: cy - r * 0.866 },
    { x: cx + r / 2, y: cy + r * 0.866 },
    { x: cx - r / 2, y: cy + r * 0.866 },
  ];

  const strokeColor =
    variant === 'lavender'
      ? colors.lavender[300]
      : variant === 'teal'
        ? colors.teal[300]
        : variant === 'gold'
          ? colors.gold[300]
          : colors.neutral[300];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={gradientColors[variant] as unknown as string[]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <View style={[StyleSheet.absoluteFill, styles.overlay]}>
        {circles.map((c, i) => (
          <View
            key={i}
            style={[
              styles.circle,
              {
                width: r * 2,
                height: r * 2,
                borderRadius: r,
                borderColor: strokeColor,
                left: c.x - r,
                top: c.y - r,
              },
            ]}
          />
        ))}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  overlay: {
    opacity: 0.06,
  },
  circle: {
    position: 'absolute',
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
});
