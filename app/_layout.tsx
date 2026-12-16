import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';

import { ProductsGate } from '@/components/ProductsGate';
import { colors } from '@/constants/theme';
import { ProductProvider } from '@/context/ProductContext';
import { ToastProvider } from '@/context/ToastContext';

// ProductsGate hides the native splash screen once its own matching one is visible.
SplashScreen.preventAutoHideAsync().catch(() => {
  // Not fatal: the splash screen just hides earlier.
});

export default function RootLayout() {
  return (
    <ProductProvider>
      <ProductsGate>
        <ToastProvider>
          <Stack
            screenOptions={{
              contentStyle: { backgroundColor: colors.background },
              headerStyle: { backgroundColor: colors.background },
              headerTintColor: colors.textPrimary,
              headerShadowVisible: false,
            }}
          >
            <Stack.Screen name="index" options={{ title: 'My Products', headerShown: false }} />
            <Stack.Screen
              name="add-product"
              options={{ title: 'Add Product', headerShown: false }}
            />
            <Stack.Screen
              name="edit-product/[id]"
              options={{ title: 'Edit Product', headerShown: false }}
            />
            <Stack.Screen
              name="product/index"
              options={{ title: 'Product Details', headerShown: false }}
            />
            <Stack.Screen
              name="product/[id]"
              options={{ title: 'Product Details', headerShown: false }}
            />
          </Stack>
        </ToastProvider>
      </ProductsGate>
      <StatusBar style="dark" />
    </ProductProvider>
  );
}
