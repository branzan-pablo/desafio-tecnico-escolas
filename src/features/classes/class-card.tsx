import { Badge, BadgeText } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Icon, ThreeDotsIcon } from '@/components/ui/icon';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import { SHIFT_LABELS, type SchoolClass } from './classes.types';

interface ClassCardProps {
  schoolClass: SchoolClass;
  onOpenActions: () => void;
}

// A single class row showing its shift as a badge and the school year. The
// trailing button opens the edit and delete actions.
export function ClassCard({ schoolClass, onOpenActions }: ClassCardProps) {
  return (
    <Card className="border border-border bg-card">
      <HStack className="items-center gap-3">
        <VStack className="flex-1 gap-2">
          <Heading size="sm" numberOfLines={1} className="text-foreground">
            {schoolClass.name}
          </Heading>
          <HStack className="items-center gap-2">
            <Badge>
              <BadgeText>{SHIFT_LABELS[schoolClass.shift]}</BadgeText>
            </Badge>
            <Text size="xs" className="text-muted-foreground">
              Ano letivo {schoolClass.schoolYear}
            </Text>
          </HStack>
        </VStack>
        <Pressable
          onPress={onOpenActions}
          accessibilityRole="button"
          accessibilityLabel={`Ações da turma ${schoolClass.name}`}
          className="rounded-full p-2"
        >
          <Icon as={ThreeDotsIcon} className="text-muted-foreground" />
        </Pressable>
      </HStack>
    </Card>
  );
}
