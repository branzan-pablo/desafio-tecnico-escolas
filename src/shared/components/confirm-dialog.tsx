import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
} from '@/components/ui/alert-dialog';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

// Reusable confirmation dialog, used before destructive actions like deleting a
// school or a class.
export function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  destructive = false,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  return (
    <AlertDialog isOpen={isOpen} onClose={onClose}>
      <AlertDialogBackdrop />
      <AlertDialogContent className="max-w-[400px] rounded-2xl p-6">
        <AlertDialogHeader>
          <Heading size="lg" className="text-foreground">
            {title}
          </Heading>
        </AlertDialogHeader>
        {description ? (
          <AlertDialogBody className="mt-2">
            <Text className="leading-relaxed text-muted-foreground">{description}</Text>
          </AlertDialogBody>
        ) : null}
        <AlertDialogFooter className="mt-6 gap-3">
          <Button variant="outline" onPress={onClose}>
            <ButtonText>{cancelLabel}</ButtonText>
          </Button>
          <Button variant={destructive ? 'destructive' : 'default'} onPress={onConfirm}>
            <ButtonText>{confirmLabel}</ButtonText>
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
