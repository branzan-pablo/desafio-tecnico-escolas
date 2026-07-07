import { useWindowDimensions } from 'react-native';

// Decides how many columns a grid should render for the current screen width,
// so phones show a single column while tablets use the extra space.
export function useResponsiveColumns(): number {
  const { width } = useWindowDimensions();

  if (width >= 1024) return 3;
  if (width >= 700) return 2;
  return 1;
}
