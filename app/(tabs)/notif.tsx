import { ChevronLeft, CircleAlert } from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function notif() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          padding: 20,
        }}
      >
        <ChevronLeft size={24} />
        <Text style={{ fontSize: 18, fontWeight: "600" }}>Notifikasi</Text>
      </View>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <CircleAlert size={80} color="#B9BCBE80" />
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: "#B9BCBE",
            marginTop: 20,
          }}
        >
          Belum ada Notifikasi Bang
        </Text>
      </View>
    </SafeAreaView>
  );
}
