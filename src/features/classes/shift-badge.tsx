import { useColorScheme } from 'react-native';

import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Box } from '@/components/ui/box';

import { SHIFT_LABELS, type Shift } from './classes.types';

// Each turno maps to a time-of-day color so a glance down the list reads as a
// schedule, not a list of identical rows. `solid` carries text and the dot;
// `tint` is the badge fill. Tuned per scheme so both stay legible.
const SHIFT_VISUALS: Record<Shift, { light: Visual; dark: Visual }> = {
  manha: { light: { solid: '#B26A00', tint: '#F6E9CE' }, dark: { solid: '#F0B454', tint: '#382C13' } },
  tarde: { light: { solid: '#B5462A', tint: '#F7E1D7' }, dark: { solid: '#F0906B', tint: '#3A211A' } },
  noite: { light: { solid: '#3F49B0', tint: '#E3E5F8' }, dark: { solid: '#9AA4F2', tint: '#20233F' } },
  integral: { light: { solid: '#0B7355', tint: '#D7EEE5' }, dark: { solid: '#4FC79E', tint: '#123329' } },
};

interface Visual {
  solid: string;
  tint: string;
}

interface ShiftBadgeProps {
  shift: Shift;
}

export function ShiftBadge({ shift }: ShiftBadgeProps) {
  const scheme = useColorScheme();
  const visual = SHIFT_VISUALS[shift][scheme === 'dark' ? 'dark' : 'light'];

  return (
    <HStack
      className="items-center gap-1.5 self-start rounded-md px-2 py-1"
      style={{ backgroundColor: visual.tint }}
    >
      <Box style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: visual.solid }} />
      <Text
        className="text-[11px] font-bold uppercase"
        style={{ color: visual.solid, letterSpacing: 0.6 }}
      >
        {SHIFT_LABELS[shift]}
      </Text>
    </HStack>
  );
}
