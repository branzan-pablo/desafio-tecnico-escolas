import { Spinner } from '@/components/ui/spinner';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

interface LoadingStateProps {
  label?: string;
}

export function LoadingState({ label = 'Carregando' }: LoadingStateProps) {
  return (
    <VStack className="flex-1 items-center justify-center gap-3 py-16">
      <Spinner />
      <Text className="text-muted-foreground">{label}</Text>
    </VStack>
  );
}
