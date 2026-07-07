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
      <AlertDialogContent>
        <AlertDialogHeader>
          <Heading size="lg" className="text-foreground">
            {title}
          </Heading>
        </AlertDialogHeader>
        <AlertDialogBody>
          {description ? <Text className="text-muted-foreground">{description}</Text> : null}
        </AlertDialogBody>
        <AlertDialogFooter className="gap-3">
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
