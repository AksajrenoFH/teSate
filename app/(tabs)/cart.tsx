import { Image } from "expo-image";
import { ChevronLeft, Settings } from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function cart() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          padding: 20,
        }}
      >
        <ChevronLeft size={24} />
        <Text style={{ fontSize: 18, fontWeight: "600" }}>Keranjang</Text>
        <Settings size={24} />
      </View>
      <View style={{ flex: 1, alignItems: "center" }}>
        <Image
          source={require("@/assets/teSate/waiting.png")}
          style={{ width: 190, height: 170 }}
        />
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: "#B9BCBE",
            marginTop: 20,
            textTransform: "capitalize",
          }}
        >
          Kamu belom pesan loh, yuk pesan dulu!
        </Text>
      </View>
    </SafeAreaView>
  );
}
