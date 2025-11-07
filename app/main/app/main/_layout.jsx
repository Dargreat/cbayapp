import { Stack } from 'expo-router';

// This layout file handles the navigation within the main application screens
const MainLayout = () => {
  return (
    <Stack>
      {/* Hide headers for screens that use CustomHeader or have a custom tab bar */}
      <Stack.Screen name="home" options={{ headerShown: false }} />
      <Stack.Screen name="vendors" options={{ headerShown: false }} />
      <Stack.Screen name="vendor-details" options={{ headerShown: false }} />
      <Stack.Screen name="cart-items" options={{ headerShown: false }} />
      <Stack.Screen name="checkout" options={{ headerShown: false }} />
      <Stack.Screen name="delivery-details" options={{ headerShown: false }} />
      <Stack.Screen name="make-payment" options={{ headerShown: false }} />
      <Stack.Screen name="order-confirmed" options={{ headerShown: false }} />
    </Stack>
  );
};

export default MainLayout;