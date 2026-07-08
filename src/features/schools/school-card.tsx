import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Icon, ThreeDotsIcon } from '@/components/ui/icon';
import { LayersIcon } from '@/components/ui/registry-icons';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { MonogramTile } from '@/shared/components/monogram-tile';
import { StatChip } from '@/shared/components/stat-chip';

import type { School } from './schools.types';

interface SchoolCardProps {
  school: School;
  onPress: () => void;
  onOpenActions: () => void;
}

function classesLabel(count: number): string {
  return count === 1 ? '1 turma' : `${count} turmas`;
}

// A single school row. The colored plate carries the school's identity; tapping
// the row opens its turmas, and the trailing button opens edit/delete actions.
export function SchoolCard({ school, onPress, onOpenActions }: SchoolCardProps) {
  return (
    <Card className="rounded-2xl border border-border bg-card p-3.5">
      <HStack className="items-center gap-3">
        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={`Abrir turmas de ${school.name}`}
          className="flex-1"
        >
          <HStack className="items-center gap-3">
            <MonogramTile name={school.name} />
            <VStack className="flex-1 gap-1.5">
              <Heading size="sm" isTruncated className="text-foreground">
                {school.name}
              </Heading>
              <Text size="xs" isTruncated className="text-muted-foreground">
                {school.address}
              </Text>
              <StatChip icon={LayersIcon} label={classesLabel(school.classesCount)} />
            </VStack>
          </HStack>
        </Pressable>
        <Pressable
          onPress={onOpenActions}
          accessibilityRole="button"
          accessibilityLabel={`Ações de ${school.name}`}
          className="rounded-full p-2"
        >
          <Icon as={ThreeDotsIcon} className="text-muted-foreground" />
        </Pressable>
      </HStack>
    </Card>
  );
}
