import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { ProductsGate } from '@/components/ProductsGate';
import { colors } from '@/constants/theme';
import { ProductProvider } from '@/context/ProductContext';

export default function RootLayout() {
  return (
    <ProductProvider>
      <ProductsGate>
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
      </ProductsGate>
      <StatusBar style="light" />
    </ProductProvider>
  );
}
