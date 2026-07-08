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

// Friendly placeholder shown when a list has no items yet. The icon sits on a
// brand-tinted plate so an empty screen still feels like part of the product.
export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <VStack className="flex-1 items-center justify-center gap-5 px-8 py-16">
      {icon ? (
        <Box className="rounded-3xl bg-accent p-5">
          <Icon as={icon} size="xl" className="text-primary" />
        </Box>
      ) : null}
      <VStack className="gap-1.5">
        <Text className="text-center text-lg font-bold text-foreground">{title}</Text>
        {description ? (
          <Text className="max-w-xs text-center text-muted-foreground">{description}</Text>
        ) : null}
      </VStack>
      {action}
    </VStack>
  );
}
