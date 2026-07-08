import { zodResolver } from '@hookform/resolvers/zod';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Defs, Path as SvgPath, Pattern, Rect, Svg } from 'react-native-svg';

import { Box } from '@/components/ui/box';
import { Button, ButtonSpinner, ButtonText } from '@/components/ui/button';
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
} from '@/components/ui/form-control';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { EyeIcon, EyeOffIcon, Icon, LockIcon, MailIcon } from '@/components/ui/icon';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { GraduationCapIcon } from '@/components/ui/registry-icons';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { DEMO_CREDENTIALS } from '@/features/auth/auth.constants';
import { loginFormSchema } from '@/features/auth/auth.schema';
import { useAuthStore } from '@/features/auth/auth.store';
import type { Credentials } from '@/features/auth/auth.types';
import { HttpError } from '@/shared/lib/http';
import { toast } from '@/shared/lib/toast';

// Faint squared-caderno grid drawn over the chalkboard panel — the signature
// texture that makes the green band read as a school quadro.
function ChalkboardGrid() {
  return (
    <Box className="absolute inset-0" style={{ pointerEvents: 'none' }}>
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern id="chalk" width={26} height={26} patternUnits="userSpaceOnUse">
            <SvgPath d="M26 0H0V26" fill="none" stroke="#FFFFFF" strokeWidth={1} strokeOpacity={0.06} />
          </Pattern>
        </Defs>
        <Rect x={0} y={0} width="100%" height="100%" fill="url(#chalk)" />
      </Svg>
    </Box>
  );
}

// Sign-in screen. On success the root route guard sends the user to the schools
// list. The demo backend accepts a single account, shown below the form.
export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const signIn = useAuthStore((state) => state.signIn);
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | undefined>();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Credentials>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: '', password: '' },
  });

  const submit = handleSubmit(async (values) => {
    setFormError(undefined);
    try {
      await signIn(values);
    } catch (error) {
      const message =
        error instanceof HttpError && error.status === 401
          ? 'E-mail ou senha inválidos.'
          : 'Não foi possível entrar. Tente novamente.';
      setFormError(message);
      toast.error(message);
    }
  });

  return (
    <Box className="flex-1 bg-primary">
      <StatusBar style="light" />
      <ChalkboardGrid />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Chalkboard hero */}
        <VStack
          className="items-center gap-4 px-6 w-full self-center"
          style={{ paddingTop: insets.top + 44, paddingBottom: 52 }}
        >
          <Box
            className="items-center justify-center rounded-2xl bg-card"
            style={{
              width: 66,
              height: 66,
              shadowColor: '#000',
              shadowOpacity: 0.2,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 6 },
              elevation: 6,
            }}
          >
            <Icon as={GraduationCapIcon} size="xl" className="text-primary" />
          </Box>
          <VStack className="items-center gap-1">
            <Text className="text-[11px] font-bold uppercase text-white/70" style={{ letterSpacing: 1.6 }}>
              Secretaria de Educação
            </Text>
            <Heading size="2xl" className="text-white" style={{ letterSpacing: -0.4 }}>
              Rede Escolar
            </Heading>
          </VStack>
        </VStack>

        {/* Paper sheet */}
        <Box
          className="flex-1 rounded-t-3xl bg-background px-6"
          style={{
            marginTop: -20,
            paddingTop: 32,
            paddingBottom: insets.bottom + 20,
            shadowColor: '#000',
            shadowOpacity: 0.1,
            shadowRadius: 18,
            shadowOffset: { width: 0, height: -4 },
            elevation: 10,
          }}
        >
          <VStack className="flex-1 justify-center gap-6 w-full max-w-md self-center">
            <VStack className="gap-1">
              <Heading size="xl" className="text-foreground">
                Entrar
              </Heading>
              <Text className="text-muted-foreground">
                Acesse o cadastro das escolas e turmas da rede pública.
              </Text>
            </VStack>

            <VStack className="gap-4">
              <Controller
                control={control}
                name="email"
                render={({ field }) => (
                  <FormControl isInvalid={Boolean(errors.email)}>
                    <FormControlLabel>
                      <FormControlLabelText>E-mail</FormControlLabelText>
                    </FormControlLabel>
                    <Input className="h-12">
                      <InputSlot className="pl-3.5">
                        <InputIcon as={MailIcon} className="text-muted-foreground" />
                      </InputSlot>
                      <InputField
                        placeholder="voce@rede.gov.br"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        autoComplete="email"
                        value={field.value}
                        onChangeText={field.onChange}
                        onBlur={field.onBlur}
                      />
                    </Input>
                    <FormControlError>
                      <FormControlErrorText>{errors.email?.message}</FormControlErrorText>
                    </FormControlError>
                  </FormControl>
                )}
              />

              <Controller
                control={control}
                name="password"
                render={({ field }) => (
                  <FormControl isInvalid={Boolean(errors.password)}>
                    <FormControlLabel>
                      <FormControlLabelText>Senha</FormControlLabelText>
                    </FormControlLabel>
                    <Input className="h-12">
                      <InputSlot className="pl-3.5">
                        <InputIcon as={LockIcon} className="text-muted-foreground" />
                      </InputSlot>
                      <InputField
                        placeholder="Sua senha"
                        secureTextEntry={!showPassword}
                        autoCapitalize="none"
                        autoComplete="password"
                        value={field.value}
                        onChangeText={field.onChange}
                        onBlur={field.onBlur}
                        onSubmitEditing={submit}
                        returnKeyType="go"
                      />
                      <InputSlot
                        className="pr-3.5"
                        onPress={() => setShowPassword((value) => !value)}
                        accessibilityRole="button"
                        accessibilityLabel={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                      >
                        <InputIcon
                          as={showPassword ? EyeOffIcon : EyeIcon}
                          className="text-muted-foreground"
                        />
                      </InputSlot>
                    </Input>
                    <FormControlError>
                      <FormControlErrorText>{errors.password?.message}</FormControlErrorText>
                    </FormControlError>
                  </FormControl>
                )}
              />

              {formError ? <Text className="text-sm text-destructive">{formError}</Text> : null}

              <Button onPress={submit} isDisabled={isSubmitting} className="mt-1 h-12">
                {isSubmitting ? <ButtonSpinner /> : null}
                <ButtonText>Entrar</ButtonText>
              </Button>
            </VStack>

            <VStack className="gap-1.5 rounded-xl border border-border bg-card px-4 py-3">
              <Text
                className="text-[11px] font-bold uppercase text-muted-foreground"
                style={{ letterSpacing: 1 }}
              >
                Acesso de demonstração
              </Text>
              <HStack className="items-center justify-between">
                <Text className="text-xs text-muted-foreground">E-mail</Text>
                <Text className="text-xs font-semibold text-foreground">
                  {DEMO_CREDENTIALS.email}
                </Text>
              </HStack>
              <HStack className="items-center justify-between">
                <Text className="text-xs text-muted-foreground">Senha</Text>
                <Text className="text-xs font-semibold text-foreground">
                  {DEMO_CREDENTIALS.password}
                </Text>
              </HStack>
            </VStack>
          </VStack>
        </Box>
      </KeyboardAvoidingView>
    </Box>
  );
}
