import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { CalendarDaysIcon, Icon, ThreeDotsIcon } from '@/components/ui/icon';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import { ShiftBadge } from './shift-badge';
import type { SchoolClass } from './classes.types';

interface ClassCardProps {
  schoolClass: SchoolClass;
  onOpenActions: () => void;
}

// A single class row. The shift is color-coded so the list reads as a daily
// schedule at a glance; the trailing button opens edit/delete actions.
export function ClassCard({ schoolClass, onOpenActions }: ClassCardProps) {
  return (
    <Card className="rounded-2xl border border-border bg-card p-3.5">
      <HStack className="items-center gap-3">
        <VStack className="flex-1 gap-2">
          <Heading size="sm" isTruncated className="text-foreground">
            {schoolClass.name}
          </Heading>
          <HStack className="items-center gap-2">
            <ShiftBadge shift={schoolClass.shift} />
            <HStack className="items-center gap-1">
              <Icon as={CalendarDaysIcon} size="2xs" className="text-muted-foreground" />
              <Text size="xs" className="text-muted-foreground">
                {schoolClass.schoolYear}
              </Text>
            </HStack>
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
