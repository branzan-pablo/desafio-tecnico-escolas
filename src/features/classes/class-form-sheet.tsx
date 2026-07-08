import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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
import { ChevronDownIcon } from '@/components/ui/icon';
import { Input, InputField } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import {
  Select,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectIcon,
  SelectInput,
  SelectItem,
  SelectPortal,
  SelectTrigger,
} from '@/components/ui/select';
import { VStack } from '@/components/ui/vstack';

import { classFormSchema } from './classes.schema';
import { SHIFT_LABELS, SHIFTS, type SchoolClass, type SchoolClassInput } from './classes.types';

interface ClassFormSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: SchoolClassInput) => Promise<void>;
  schoolClass?: SchoolClass;
}

// Bottom-sheet form to create or edit a class, with a shift picker and a numeric
// school-year field. Validation comes from the shared zod schema.
export function ClassFormSheet({ isOpen, onClose, onSubmit, schoolClass }: ClassFormSheetProps) {
  const insets = useSafeAreaInsets();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SchoolClassInput>({
    resolver: zodResolver(classFormSchema),
    defaultValues: { name: '', shift: 'manha', schoolYear: new Date().getFullYear() },
  });

  useEffect(() => {
    if (!isOpen) return;
    reset(
      schoolClass
        ? { name: schoolClass.name, shift: schoolClass.shift, schoolYear: schoolClass.schoolYear }
        : { name: '', shift: 'manha', schoolYear: new Date().getFullYear() },
    );
  }, [isOpen, schoolClass, reset]);

  const submit = handleSubmit(async (values) => {
    await onSubmit(values);
    onClose();
  });

  return (
    <Actionsheet isOpen={isOpen} onClose={onClose}>
      <ActionsheetBackdrop />
      <ActionsheetContent className="w-full max-w-md self-center" style={{ paddingBottom: insets.bottom + 28 }}>
        <ActionsheetDragIndicatorWrapper>
          <ActionsheetDragIndicator />
        </ActionsheetDragIndicatorWrapper>
        <VStack className="w-full gap-4 px-1 pt-2">
          <VStack className="gap-0.5">
            <Text
              className="text-[11px] font-bold uppercase text-primary"
              style={{ letterSpacing: 1.4 }}
            >
              {schoolClass ? 'Editar cadastro' : 'Nova turma'}
            </Text>
            <Heading size="lg" className="text-foreground">
              {schoolClass ? 'Editar turma' : 'Cadastrar turma'}
            </Heading>
          </VStack>

          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <FormControl isInvalid={Boolean(errors.name)}>
                <FormControlLabel>
                  <FormControlLabelText>Nome da turma</FormControlLabelText>
                </FormControlLabel>
                <Input>
                  <InputField
                    placeholder="Ex.: 1º Ano A"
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
            name="shift"
            render={({ field }) => (
              <FormControl isInvalid={Boolean(errors.shift)}>
                <FormControlLabel>
                  <FormControlLabelText>Turno</FormControlLabelText>
                </FormControlLabel>
                <Select selectedValue={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectInput
                      placeholder="Selecione o turno"
                      value={SHIFT_LABELS[field.value]}
                    />
                    <SelectIcon as={ChevronDownIcon} className="mr-3" />
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectBackdrop />
                    <SelectContent>
                      <SelectDragIndicatorWrapper>
                        <SelectDragIndicator />
                      </SelectDragIndicatorWrapper>
                      {SHIFTS.map((shift) => (
                        <SelectItem key={shift} label={SHIFT_LABELS[shift]} value={shift} />
                      ))}
                    </SelectContent>
                  </SelectPortal>
                </Select>
                <FormControlError>
                  <FormControlErrorText>{errors.shift?.message}</FormControlErrorText>
                </FormControlError>
              </FormControl>
            )}
          />

          <Controller
            control={control}
            name="schoolYear"
            render={({ field }) => (
              <FormControl isInvalid={Boolean(errors.schoolYear)}>
                <FormControlLabel>
                  <FormControlLabelText>Ano letivo</FormControlLabelText>
                </FormControlLabel>
                <Input>
                  <InputField
                    keyboardType="number-pad"
                    maxLength={4}
                    placeholder="2026"
                    value={Number.isNaN(field.value) ? '' : String(field.value)}
                    onChangeText={(text) => {
                      const digits = text.replace(/\D/g, '');
                      field.onChange(digits ? Number(digits) : Number.NaN);
                    }}
                    onBlur={field.onBlur}
                  />
                </Input>
                <FormControlError>
                  <FormControlErrorText>{errors.schoolYear?.message}</FormControlErrorText>
                </FormControlError>
              </FormControl>
            )}
          />

          <Button onPress={submit} isDisabled={isSubmitting} className="mt-2">
            {isSubmitting ? <ButtonSpinner /> : null}
            <ButtonText>{schoolClass ? 'Salvar' : 'Adicionar'}</ButtonText>
          </Button>
        </VStack>
      </ActionsheetContent>
    </Actionsheet>
  );
}
