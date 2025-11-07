// app/_layout.js
import { Stack } from "expo-router";

// This component acts as the root navigation container for the app.
export default function Layout() {
  return (
    <Stack>
      {/* The 'index' route (the splash screen) will be the first screen.
        It is hidden here because the `app/index.js` component already handles
        its own full-screen display and transition logic.
      */}
      <Stack.Screen name="index" options={{ headerShown: false }} />

      {/* The 'user-type' screen. 
        Note: You might want to hide the header here too, as done below.
      */}
      <Stack.Screen name="user-type" options={{ headerShown: false }} />
      
      {/*
        The 'onboarding' screen.
      */}
      <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      
      {/* Add other screen definitions here */}
    </Stack>
  );
}