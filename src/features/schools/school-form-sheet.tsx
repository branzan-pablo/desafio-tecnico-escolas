import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';

import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  ActionsheetDragIndicator,
  ActionsheetDragIndicatorWrapper,
} from '@/components/ui/actionsheet';
import { Button, ButtonSpinner, ButtonText } from '@/components/ui/button';
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
} from '@/components/ui/form-control';
import { Heading } from '@/components/ui/heading';
import { Input, InputField } from '@/components/ui/input';
import { VStack } from '@/components/ui/vstack';

import { schoolFormSchema } from './schools.schema';
import type { School, SchoolInput } from './schools.types';

interface SchoolFormSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: SchoolInput) => Promise<void>;
  school?: School;
}

const EMPTY: SchoolInput = { name: '', address: '' };

// Bottom-sheet form used to create or edit a school. Validation is driven by the
// shared zod schema through react-hook-form.
export function SchoolFormSheet({ isOpen, onClose, onSubmit, school }: SchoolFormSheetProps) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SchoolInput>({
    resolver: zodResolver(schoolFormSchema),
    defaultValues: EMPTY,
  });

  useEffect(() => {
    if (isOpen) {
      reset(school ? { name: school.name, address: school.address } : EMPTY);
    }
  }, [isOpen, school, reset]);

  const submit = handleSubmit(async (values) => {
    await onSubmit(values);
    onClose();
  });

  return (
    <Actionsheet isOpen={isOpen} onClose={onClose}>
      <ActionsheetBackdrop />
      <ActionsheetContent className="pb-8">
        <ActionsheetDragIndicatorWrapper>
          <ActionsheetDragIndicator />
        </ActionsheetDragIndicatorWrapper>
        <VStack className="w-full gap-4 px-1 pt-2">
          <Heading size="lg" className="text-foreground">
            {school ? 'Editar escola' : 'Nova escola'}
          </Heading>

          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <FormControl isInvalid={Boolean(errors.name)}>
                <FormControlLabel>
                  <FormControlLabelText>Nome</FormControlLabelText>
                </FormControlLabel>
                <Input>
                  <InputField
                    placeholder="Nome da escola"
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                  />
                </Input>
                <FormControlError>
                  <FormControlErrorText>{errors.name?.message}</FormControlErrorText>
                </FormControlError>
              </FormControl>
            )}
          />

          <Controller
            control={control}
            name="address"
            render={({ field }) => (
              <FormControl isInvalid={Boolean(errors.address)}>
                <FormControlLabel>
                  <FormControlLabelText>Endereço</FormControlLabelText>
                </FormControlLabel>
                <Input>
                  <InputField
                    placeholder="Rua, número, bairro"
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                  />
                </Input>
                <FormControlError>
                  <FormControlErrorText>{errors.address?.message}</FormControlErrorText>
                </FormControlError>
              </FormControl>
            )}
          />

          <Button onPress={submit} isDisabled={isSubmitting} className="mt-2">
            {isSubmitting ? <ButtonSpinner /> : null}
            <ButtonText>{school ? 'Salvar' : 'Adicionar'}</ButtonText>
          </Button>
        </VStack>
      </ActionsheetContent>
    </Actionsheet>
  );
}
