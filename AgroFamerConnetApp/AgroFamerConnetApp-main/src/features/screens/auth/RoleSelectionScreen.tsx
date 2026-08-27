// src/features/auth/screens/RoleSelectionScreen.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RoleSelectionScreen() {
  const navigation = useNavigation();
  const [selectedRole, setSelectedRole] = useState<"farmer" | "buyer" | null>(null);

  const handleContinue = () => {
    if (selectedRole === "farmer") {
      navigation.navigate("FarmerLogin" as never);
    } else if (selectedRole === "buyer") {
      navigation.navigate("BuyerLogin" as never);
    }
  };

  const continueColor =
    selectedRole === "buyer" ? "#3B82F6" : selectedRole === "farmer" ? "#16A34A" : undefined;

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAFC]">

      {/* ── Branding Hero ── */}
      <View className="items-center px-6 pt-10 pb-6">
        <View className="w-20 h-20 rounded-full bg-green-100 items-center justify-center mb-5">
          <MaterialCommunityIcons name="leaf" size={40} color="#16A34A" />
        </View>
        <Text className="text-3xl font-extrabold text-[#111827] mb-2">AgroConnect</Text>
        <Text className="text-center text-[#6B7280] leading-5 px-4">
          Choose your role to get started
        </Text>
      </View>

      <View className="flex-1 px-5">

        {/* ── Farmer Card ── */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setSelectedRole("farmer")}
          style={{
            borderWidth: 2,
            borderColor: selectedRole === "farmer" ? "#16A34A" : "#E5E7EB",
            backgroundColor: selectedRole === "farmer" ? "#F0FDF4" : "#FFFFFF",
            borderRadius: 20,
            padding: 20,
            marginBottom: 14,
            shadowColor: "#0F172A",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.07,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <View className="flex-row items-center">
            <View className="w-14 h-14 rounded-2xl bg-green-100 items-center justify-center mr-4">
              <MaterialCommunityIcons name="sprout" size={28} color="#16A34A" />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-bold text-[#111827] mb-1">Farmer</Text>
              <Text className="text-[#6B7280] text-sm leading-5">
                List crops, manage inventory & connect with buyers
              </Text>
            </View>
            <View
              className="w-6 h-6 rounded-full border-2 items-center justify-center ml-2"
              style={{ borderColor: selectedRole === "farmer" ? "#16A34A" : "#D1D5DB" }}
            >
              {selectedRole === "farmer" && (
                <View className="w-3 h-3 rounded-full bg-[#16A34A]" />
              )}
            </View>
          </View>
          {selectedRole === "farmer" && (
            <View className="mt-4 pt-4 border-t border-green-200">
              <View className="flex-row flex-wrap gap-2">
                {["Sell Crops", "Track Orders", "Manage Profile", "Chat with Buyers"].map(tag => (
                  <View key={tag} className="bg-green-100 rounded-full px-3 py-1">
                    <Text className="text-[#16A34A] text-xs font-semibold">{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </TouchableOpacity>

        {/* ── Buyer Card ── */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setSelectedRole("buyer")}
          style={{
            borderWidth: 2,
            borderColor: selectedRole === "buyer" ? "#3B82F6" : "#E5E7EB",
            backgroundColor: selectedRole === "buyer" ? "#EFF6FF" : "#FFFFFF",
            borderRadius: 20,
            padding: 20,
            shadowColor: "#0F172A",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.07,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <View className="flex-row items-center">
            <View className="w-14 h-14 rounded-2xl bg-blue-100 items-center justify-center mr-4">
              <MaterialCommunityIcons name="storefront-outline" size={28} color="#3B82F6" />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-bold text-[#111827] mb-1">Buyer</Text>
              <Text className="text-[#6B7280] text-sm leading-5">
                Browse fresh produce & order directly from farms
              </Text>
            </View>
            <View
              className="w-6 h-6 rounded-full border-2 items-center justify-center ml-2"
              style={{ borderColor: selectedRole === "buyer" ? "#3B82F6" : "#D1D5DB" }}
            >
              {selectedRole === "buyer" && (
                <View className="w-3 h-3 rounded-full bg-[#3B82F6]" />
              )}
            </View>
          </View>
          {selectedRole === "buyer" && (
            <View className="mt-4 pt-4 border-t border-blue-200">
              <View className="flex-row flex-wrap gap-2">
                {["Browse Market", "Place Orders", "Track Delivery", "Compare Prices"].map(tag => (
                  <View key={tag} className="bg-blue-100 rounded-full px-3 py-1">
                    <Text className="text-[#3B82F6] text-xs font-semibold">{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </TouchableOpacity>

      </View>

      {/* ── Continue Button ── */}
      <View className="px-5 pb-8 pt-5">
        <TouchableOpacity
          onPress={handleContinue}
          disabled={!selectedRole}
          className="flex-row justify-center items-center h-14 rounded-xl"
          style={{
            backgroundColor: continueColor ?? "#D1D5DB",
            shadowColor: continueColor ?? "transparent",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: continueColor ? 5 : 0,
          }}
        >
          <Text
            className="text-base font-bold mr-2"
            style={{ color: selectedRole ? "white" : "#9CA3AF" }}
          >
            Continue as {selectedRole ? (selectedRole === "farmer" ? "Farmer" : "Buyer") : "..."}
          </Text>
          <MaterialCommunityIcons
            name="arrow-right"
            size={20}
            color={selectedRole ? "white" : "#9CA3AF"}
          />
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}
