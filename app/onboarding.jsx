import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Dimensions, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { height } = Dimensions.get("window");

export default function Onboarding() {
  const insets = useSafeAreaInsets();
  const [currentStep, setCurrentStep] = useState(0);

  const onboardingSteps = [
    {
      id: 0,
      title: "Welcome to CBay",
      description:
        "Your ultimate marketplace for buying and selling amazing products.",
    },
    {
      id: 1,
      title: "Let's Get You Connected",
      description:
        "Join thousands of buyers and sellers in our vibrant community.",
    },
    {
      id: 2,
      title: "What Are You Shopping For?",
      description:
        "Discover great deals and unique items from sellers around you.",
    },
  ];

  const handleContinue = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push("/auth");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F1F5F9" }}>
      <StatusBar style="dark" />
      <View style={{ flex: 1 }}>
        {/* Top Half */}
        <View
          style={{
            flex: 1,
            backgroundColor: "#F1F5F9",
            paddingTop: insets.top + 10,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Image Placeholder */}
          <Text
            style={{
              fontSize: 20,
              color: "#9CA3AF",
              fontWeight: "600",
            }}
          >
            Image Here
          </Text>
        </View>

        {/* Bottom Half */}
        <View
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: 24,
            paddingBottom: insets.bottom + 30,
          }}
        >
          {/* Title */}
          <Text
            style={{
              fontSize: 28,
              fontWeight: "700",
              color: "#0F172A",
              textAlign: "center",
              marginBottom: 12,
              lineHeight: 34,
            }}
          >
            {onboardingSteps[currentStep].title}
          </Text>

          {/* Description */}
          <Text
            style={{
              fontSize: 16,
              color: "#6B7280",
              textAlign: "center",
              lineHeight: 24,
              marginBottom: 24,
            }}
          >
            {onboardingSteps[currentStep].description}
          </Text>

          {/* Slim Vertical Progress Dashes (side-by-side) */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 30,
            }}
          >
            {onboardingSteps.map((_, index) => (
              <View
                key={index}
                style={{
                  width: 4, // slim width for all
                  height: currentStep === index ? 28 : 16, // only grows taller
                  borderRadius: 3,
                  backgroundColor:
                    currentStep === index ? "#1A365D" : "#E5E7EB",
                  marginHorizontal: 5,
                }}
              />
            ))}
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            onPress={handleContinue}
            activeOpacity={0.8}
            style={{
              backgroundColor: "#1A365D",
              borderRadius: 9999,
              paddingVertical: 16,
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              marginBottom: 10,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#FFFFFF",
              }}
            >
              {currentStep < onboardingSteps.length - 1
                ? "Continue"
                : "Get Started"}
            </Text>
          </TouchableOpacity>

          {/* Login Text */}
          <TouchableOpacity onPress={() => router.push("/auth")}>
            <Text
              style={{
                fontSize: 16,
                color: "#6B7280",
                fontWeight: "500",
                textAlign: "center",
                marginTop: 4,
              }}
            >
              Login
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}


