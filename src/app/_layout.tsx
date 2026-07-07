import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import '@/global.css';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';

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
      <GluestackUIProvider mode="system">
        <StatusBar style="auto" />
        {mockReady ? <Stack screenOptions={{ headerShown: false }} /> : null}
      </GluestackUIProvider>
    </GestureHandlerRootView>
  );
}
