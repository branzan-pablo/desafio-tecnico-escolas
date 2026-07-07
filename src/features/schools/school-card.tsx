import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { ChevronRightIcon, Icon, ThreeDotsIcon } from '@/components/ui/icon';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import type { School } from './schools.types';

interface SchoolCardProps {
  school: School;
  onPress: () => void;
  onOpenActions: () => void;
}

function classesLabel(count: number): string {
  return count === 1 ? '1 turma' : `${count} turmas`;
}

// A single school row. Tapping it opens the school's classes; the trailing button
// opens the edit and delete actions.
export function SchoolCard({ school, onPress, onOpenActions }: SchoolCardProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button">
      <Card className="flex-1 border border-border bg-card">
        <HStack className="items-center gap-3">
          <VStack className="flex-1 gap-1">
            <Heading size="md" numberOfLines={1} className="text-foreground">
              {school.name}
            </Heading>
            <Text size="sm" numberOfLines={1} className="text-muted-foreground">
              {school.address}
            </Text>
            <Text size="xs" className="pt-1 text-muted-foreground">
              {classesLabel(school.classesCount)}
            </Text>
          </VStack>
          <Pressable
            onPress={onOpenActions}
            accessibilityRole="button"
            accessibilityLabel={`Ações de ${school.name}`}
            className="rounded-full p-2"
          >
            <Icon as={ThreeDotsIcon} className="text-muted-foreground" />
          </Pressable>
          <Icon as={ChevronRightIcon} size="sm" className="text-muted-foreground" />
        </HStack>
      </Card>
    </Pressable>
  );
}
