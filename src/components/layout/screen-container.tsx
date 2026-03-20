import { ViewProps } from 'react-native';
import { SafeAreaWrapper } from './safe-area-wrapper';
import { SacredGeometryBg } from '@/components/ui/sacred-geometry-bg';

type Variant = 'lavender' | 'teal' | 'gold' | 'neutral';

interface ScreenContainerProps extends ViewProps {
  variant?: Variant;
  children: React.ReactNode;
}

/**
 * Standard screen wrapper combining SafeAreaWrapper + SacredGeometryBg.
 * All screens should use this as their root container for consistent
 * padding, safe-area handling, and background styling.
 */
export function ScreenContainer({
  variant = 'lavender',
  children,
  style,
  ...props
}: ScreenContainerProps) {
  return (
    <SacredGeometryBg variant={variant}>
      <SafeAreaWrapper style={style} {...props}>
        {children}
      </SafeAreaWrapper>
    </SacredGeometryBg>
  );
}
