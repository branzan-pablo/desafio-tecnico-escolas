import type { ReactNode } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Box } from '@/components/ui/box';

interface ScreenContainerProps {
  children: ReactNode;
}

// Fills the screen with the themed background and pads the top by the safe-area
// inset, so every screen shares the same frame without clipping the status bar.
// On large screens (web/tablet), the content is capped at max-w-5xl and centered.
export function ScreenContainer({ children }: ScreenContainerProps) {
  const insets = useSafeAreaInsets();

  return (
    <Box className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
      <Box className="w-full max-w-5xl self-center flex-1">
        {children}
      </Box>
    </Box>
  );
}
