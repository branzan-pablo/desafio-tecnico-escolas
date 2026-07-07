import { router } from 'expo-router';
import type { ReactNode } from 'react';

import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { ChevronLeftIcon, Icon } from '@/components/ui/icon';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  action?: ReactNode;
}

// Consistent screen header with an optional back button and a right-aligned
// action slot. Navigation uses the router so any screen can drop it in.
export function ScreenHeader({ title, subtitle, showBack = false, action }: ScreenHeaderProps) {
  return (
    <HStack className="items-center justify-between gap-3 px-5 pb-4 pt-2">
      <HStack className="flex-1 items-center gap-2">
        {showBack ? (
          <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
            className="-ml-1 rounded-full p-1"
          >
            <Icon as={ChevronLeftIcon} size="xl" className="text-foreground" />
          </Pressable>
        ) : null}
        <VStack className="flex-1">
          <Heading size="xl" className="text-foreground">
            {title}
          </Heading>
          {subtitle ? (
            <Text size="sm" className="text-muted-foreground">
              {subtitle}
            </Text>
          ) : null}
        </VStack>
      </HStack>
      {action}
    </HStack>
  );
}
