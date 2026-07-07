import type { ComponentProps, ReactNode } from 'react';

import { Box } from '@/components/ui/box';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

type IconType = ComponentProps<typeof Icon>['as'];

interface EmptyStateProps {
  icon?: IconType;
  title: string;
  description?: string;
  action?: ReactNode;
}

// Friendly placeholder shown when a list has no items yet.
export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <VStack className="flex-1 items-center justify-center gap-4 px-8 py-16">
      {icon ? (
        <Box className="rounded-2xl bg-secondary p-4">
          <Icon as={icon} size="xl" className="text-muted-foreground" />
        </Box>
      ) : null}
      <VStack className="gap-1">
        <Text className="text-center text-lg font-semibold text-foreground">{title}</Text>
        {description ? (
          <Text className="text-center text-muted-foreground">{description}</Text>
        ) : null}
      </VStack>
      {action}
    </VStack>
  );
}
