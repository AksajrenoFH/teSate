import InputButton from "@/components/teSate/InputButton";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import {
  ChevronLeft,
  ChevronRight,
  LogOut,
  Pencil,
  Settings,
} from "lucide-react-native";
import React from "react";
import {
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { height } = Dimensions.get("window");

export default function profile() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, backgroundColor: "#5CB85C" }}>
      <Image
        source={require("@/assets/teSate/satewal.jpeg")}
        style={{ width: "100%", height: 300, position: "absolute", top: 0 }}
        contentFit="cover"
      />

      <SafeAreaView
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingHorizontal: 20,
          paddingTop: 10,
        }}
      >
        <TouchableOpacity>
          <ChevronLeft color="#FFF" size={30} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Settings color="#FFF" size={28} />
        </TouchableOpacity>
      </SafeAreaView>

      <View
        style={{
          flex: 1,
          backgroundColor: "#FFF",
          marginTop: 120,
          borderTopLeftRadius: 40,
          borderTopRightRadius: 40,
          paddingHorizontal: 25,
          paddingTop: 40,
        }}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{ gap: 15 }}>
            <InputButton value="Kurniawan" />
            <InputButton value="kurniawan@gmail.com" />
            <InputButton value="Jl. Bambu Apus 3, Jakarta Timur" />
            <InputButton value="***********" />
          </View>

          <View style={{ marginTop: 30, gap: 25 }}>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 16, color: "#2C3E50" }}>
                Kebijakan dan Privasi
              </Text>
              <ChevronRight size={20} color="#BDC3C7" />
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 16, color: "#2C3E50" }}>
                Riwayat Order
              </Text>
              <ChevronRight size={20} color="#BDC3C7" />
            </TouchableOpacity>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 50,
              marginBottom: 125,
            }}
          >
            <TouchableOpacity
              style={{
                flexDirection: "row",
                backgroundColor: "#333",
                paddingVertical: 15,
                paddingHorizontal: 20,
                borderRadius: 12,
                alignItems: "center",
                gap: 10,
                flex: 0.48,
              }}
            >
              <Text style={{ color: "#FFF", fontWeight: "bold" }}>
                Edit Profile
              </Text>
              <Pencil size={18} color="#FFF" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push("/(auth)/login")}
              style={{
                flexDirection: "row",
                backgroundColor: "#C0392B",
                paddingVertical: 15,
                paddingHorizontal: 20,
                borderRadius: 12,
                alignItems: "center",
                gap: 10,
                flex: 0.48,
                justifyContent: "center",
              }}
            >
              <Text style={{ color: "#FFF", fontWeight: "bold" }}>Keluar</Text>
              <LogOut size={18} color="#FFF" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}
