import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function UserType() {
  const insets = useSafeAreaInsets();
  const [selectedType, setSelectedType] = useState(null);

  // User type data - All icons are now remote Image URLs
  const userTypes = [
    { 
      id: "student", 
      title: "Student", 
      description: "Search for goods, vendors and services within your campus", 
      iconUrl: "https://img.icons8.com/3d-fluency/94/student-male--v2.png", // Student Icon URL
    },
    { 
      id: "vendor", 
      title: "Vendor", 
      description: "List and manage your goods seamlessly", 
      iconUrl: "https://img.icons8.com/color/48/food-cart.png", // Vendor Icon URL
    },
    { 
      id: "rider", 
      title: "Dispatch Rider", 
      description: "Deliver goods assigned to you by the admin", 
      iconUrl: "https://img.icons8.com/3d-fluency/94/delivery-person-light-skin-tone.png", // Dispatch Icon URL
    }, 
  ];

  /**
   * Handles navigation when the Continue button is pressed.
   */
  const handleContinue = () => {
    if (selectedType) {
      // Navigate to the onboarding route, passing the selected user type as a parameter
      router.push({
        pathname: "/onboarding", 
        params: { userType: selectedType },
      });
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
        paddingTop: insets.top, 
        justifyContent: "space-between",
      }}
    >
      <StatusBar style="dark" />

      {/* Main Content Area */}
      <View style={{ flex: 1, paddingHorizontal: 24 }}>
        
        {/* Question Header */}
        <View
          style={{
            marginTop: 30,
            marginBottom: 40,
          }}
        >
          <Text
            style={{
              fontSize: 24,
              fontWeight: "700",
              color: "#000000",
              textAlign: "left",
            }}
          >
            How do you want to use Cbay?
          </Text>
        </View>

        {/* Options List */}
        <View
          style={{
            gap: 16,
          }}
        >
          {userTypes.map((type) => {
            const isSelected = selectedType === type.id;
            
            return (
              <TouchableOpacity
                key={type.id}
                onPress={() => setSelectedType(type.id)}
                activeOpacity={0.8}
                style={{
                  width: "100%",
                  // Light gray background when selected
                  backgroundColor: isSelected ? "#F9FAFB" : "#FFFFFF", 
                  borderRadius: 12,
                  padding: 20,
                  flexDirection: "row",
                  alignItems: "center",
                  borderWidth: 1,
                  // Use a primary color for selection border
                  borderColor: isSelected ? "#4C51BF" : "#F3F4F6", 
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 3,
                  elevation: 1,
                }}
              >
                {/* Icon Wrapper - MODIFIED: No background or specific size, only margin */}
                <View 
                    style={{ 
                        marginRight: 16, 
                        justifyContent: 'center', 
                        alignItems: 'center',
                        // Removed background color and circular shape
                    }}
                >
                  {/* Image Component for remote URL */}
                  <Image 
                    source={{ uri: type.iconUrl }}
                    style={{ 
                        width: 40, // Larger icon size
                        height: 40, // Larger icon size
                        resizeMode: 'contain'
                    }}
                  />
                </View>

                {/* Text Content */}
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "700",
                      color: "#1F2937",
                      marginBottom: 4,
                      textAlign: "left",
                    }}
                  >
                    {type.title}
                  </Text>
                  <Text
                    style={{
                      fontSize: 13,
                      color: "#6B7280",
                      textAlign: "left",
                    }}
                  >
                    {type.description} 
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Continue Button - Fixed Bottom */}
      <View
        style={{
          backgroundColor: "#FFFFFF",
          paddingHorizontal: 24, 
          paddingBottom: insets.bottom + 20, 
          paddingTop: 16,
          borderTopWidth: 1,
          borderTopColor: "#F3F4F6",
        }}
      >
        <TouchableOpacity
          onPress={handleContinue}
          disabled={!selectedType}
          activeOpacity={0.8}
          style={{
            // Toggled button color for enabled/disabled state
            backgroundColor: selectedType ? "#1E2746" : "#E5E7EB", 
            borderRadius: 12, 
            paddingVertical: 18,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              // Toggled text color
              color: selectedType ? "#FFFFFF" : "#9CA3AF", 
            }}
          >
            Continue
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}