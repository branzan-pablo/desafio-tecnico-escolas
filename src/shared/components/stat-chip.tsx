import type { ComponentProps } from 'react';

import { HStack } from '@/components/ui/hstack';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';

type IconType = ComponentProps<typeof Icon>['as'];

interface StatChipProps {
  icon: IconType;
  label: string;
}

// Compact pill for a single metric, e.g. how many turmas a school has. Kept
// quiet (muted surface) so the monogram plate stays the loudest element.
export function StatChip({ icon, label }: StatChipProps) {
  return (
    <HStack className="items-center gap-1.5 self-start rounded-full bg-secondary px-2.5 py-1">
      <Icon as={icon} size="2xs" className="text-muted-foreground" />
      <Text className="text-xs font-semibold text-muted-foreground">{label}</Text>
    </HStack>
  );
}
