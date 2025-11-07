import { router } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useState } from "react";
import { Text, View } from "react-native";

// Prevent native splash from auto-hiding
SplashScreen.preventAutoHideAsync();

// Configuration Constants
const TOTAL_SPLASH_TIME_MS = 3000;
const INITIAL_LOAD_TIME_MS = 500; 

export default function Index() {
  const [appIsReady, setAppIsReady] = useState(false);

  // Handler to hide the native splash screen
  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  // 1. Initial preparation and loading simulation
  useEffect(() => {
    const prepare = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, INITIAL_LOAD_TIME_MS));
      } catch (e) {
        console.warn("Error during initial load:", e);
      } finally {
        setAppIsReady(true);
      }
    };
    prepare();
  }, []);

  // 2. Navigation timer (Remaining display time)
  useEffect(() => {
    if (appIsReady) {
      const remainingTime = TOTAL_SPLASH_TIME_MS - INITIAL_LOAD_TIME_MS;
      const timer = setTimeout(() => {
        // Use router.replace to navigate to the user selection screen
        router.replace("/user-type");
      }, Math.max(0, remainingTime)); 

      return () => clearTimeout(timer);
    }
  }, [appIsReady]);

  // While not ready, return null to show the native splash
  if (!appIsReady) {
    return null;
  }

  // Render the custom CBay splash screen
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#1a365d", 
        justifyContent: "center",
        alignItems: "center",
      }}
      onLayout={onLayoutRootView}
    >
      <StatusBar style="light" />
      
      <Text
        style={{
          fontSize: 48,
          fontWeight: "bold",
          color: "#fff",
          letterSpacing: 2,
          marginBottom: 12,
        }}
      >
        CBay
      </Text>

      <Text
        style={{
          color: "#E2E8F0",
          fontSize: 12,
          position: 'absolute',
          bottom: 40,
          alignSelf: 'center',
        }}>
        Affordable campus shopping
      </Text>
    </View>
  );
}