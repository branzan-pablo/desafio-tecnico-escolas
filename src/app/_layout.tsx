import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import '@/global.css';
import { Box } from '@/components/ui/box';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { Spinner } from '@/components/ui/spinner';
import { useAuthStore } from '@/features/auth/auth.store';
import { ToastHost } from '@/shared/components/toast-host';

export default function RootLayout() {
  // In development the app talks to an in-app MSW mock. Wait for it to boot
  // before rendering the routes so the first data request is never missed.
  const [mockReady, setMockReady] = useState(!__DEV__);

  useEffect(() => {
    if (!__DEV__) {
      return;
    }
    let active = true;
    void import('@/mocks/start').then(({ startMockApi }) =>
      startMockApi().then(() => {
        if (active) {
          setMockReady(true);
        }
      }),
    );
    return () => {
      active = false;
    };
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <GluestackUIProvider mode="light">
        <StatusBar style="dark" />
        {mockReady ? <RootNavigator /> : null}
      </GluestackUIProvider>
    </GestureHandlerRootView>
  );
}

// Renders the navigator and keeps the current route in sync with the session:
// signed-out users are sent to /login, signed-in users are kept out of it.
function RootNavigator() {
  const status = useAuthStore((state) => state.status);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    void useAuthStore.getState().bootstrap();
  }, []);

  useEffect(() => {
    if (status === 'checking') {
      return;
    }
    const onLogin = segments[0] === 'login';
    if (status === 'unauthenticated' && !onLogin) {
      router.replace('/login');
    } else if (status === 'authenticated' && onLogin) {
      router.replace('/schools');
    }
  }, [status, segments, router]);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <ToastHost />
      {status === 'checking' ? (
        <Box className="absolute inset-0 items-center justify-center bg-background">
          <Spinner />
        </Box>
      ) : null}
    </>
  );
}
