import { Button, ButtonText } from '@/components/ui/button';
import { AlertCircleIcon, Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <VStack className="flex-1 items-center justify-center gap-4 px-8 py-16">
      <Icon as={AlertCircleIcon} size="xl" className="text-destructive" />
      <Text className="text-center text-muted-foreground">{message}</Text>
      {onRetry ? (
        <Button variant="outline" onPress={onRetry}>
          <ButtonText>Tentar novamente</ButtonText>
        </Button>
      ) : null}
    </VStack>
  );
}
