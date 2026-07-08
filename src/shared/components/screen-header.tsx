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
  eyebrow?: string;
  showBack?: boolean;
  leading?: ReactNode;
  action?: ReactNode;
}

// Shared screen header. The eyebrow is a wide-tracked label that carries a fact
// (the network, or a live count); the leading slot holds a school's plate on
// detail screens so its identity follows the reader in from the list.
export function ScreenHeader({
  title,
  subtitle,
  eyebrow,
  showBack = false,
  leading,
  action,
}: ScreenHeaderProps) {
  return (
    <VStack className="gap-3 px-5 pb-4 pt-2">
      {showBack ? (
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          className="-ml-2 h-9 w-9 items-center justify-center rounded-full"
        >
          <Icon as={ChevronLeftIcon} size="xl" className="text-foreground" />
        </Pressable>
      ) : null}

      <HStack className="items-center gap-3">
        {leading}
        <VStack className="flex-1 gap-0.5">
          {eyebrow ? (
            <Text
              className="text-[11px] font-bold uppercase text-primary"
              style={{ letterSpacing: 1.4 }}
            >
              {eyebrow}
            </Text>
          ) : null}
          <Heading size="2xl" isTruncated className="text-foreground" style={{ letterSpacing: -0.4 }}>
            {title}
          </Heading>
          {subtitle ? (
            <Text size="sm" isTruncated className="text-muted-foreground">
              {subtitle}
            </Text>
          ) : null}
        </VStack>
        {action}
      </HStack>
    </VStack>
  );
}
