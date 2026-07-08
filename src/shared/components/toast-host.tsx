import { Box } from '@/components/ui/box';
import { HStack } from '@/components/ui/hstack';
import { AlertCircleIcon, CheckCircleIcon, Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useToastStore } from '@/shared/lib/toast';

// Renders the toast queue as a centered stack just above the FAB. The container
// is non-interactive so it never intercepts taps meant for the screen.
export function ToastHost() {
  const toasts = useToastStore((state) => state.toasts);

  if (toasts.length === 0) return null;

  return (
    <Box
      pointerEvents="none"
      className="absolute inset-x-0 items-center gap-2 px-6"
      style={{ bottom: 104 }}
    >
      {toasts.map((toast) => {
        const isError = toast.variant === 'error';
        return (
          <HStack
            key={toast.id}
            className={`items-center gap-2.5 rounded-full px-4 py-2.5 ${
              isError ? 'bg-destructive' : 'bg-foreground'
            }`}
            style={{
              shadowColor: '#000',
              shadowOpacity: 0.18,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 4 },
              elevation: 4,
            }}
          >
            <Icon
              as={isError ? AlertCircleIcon : CheckCircleIcon}
              size="sm"
              className={isError ? 'text-white' : 'text-background'}
            />
            <Text className={`text-sm font-semibold ${isError ? 'text-white' : 'text-background'}`}>
              {toast.message}
            </Text>
          </HStack>
        );
      })}
    </Box>
  );
}
