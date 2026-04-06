import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { ChevronLeft, Search } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function process() {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFF" }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 20,
          }}
        >
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={28} color="#000" />
          </TouchableOpacity>
          <Search size={28} color="#000" />
        </View>

        <Image
          source={require("@/assets/teSate/process.png")}
          style={{
            width: 250,
            height: 250,
            alignSelf: "center",
            marginBottom: 20,
          }}
          contentFit="contain"
        />

        <View style={{ paddingHorizontal: 20, marginBottom: 40 }}>
          <Text
            style={{ fontSize: 32, fontWeight: "bold", textAlign: "center" }}
          >
            Tunggu lho...
          </Text>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "600",
              textAlign: "center",
              marginTop: 5,
            }}
          >
            Pesanan Kamu lagi diproses
          </Text>
          <Text
            style={{
              fontSize: 14,
              textAlign: "center",
              color: "#555",
              marginTop: 5,
            }}
          >
            Tunggu aja depan rumah nanti juga sampe kok
          </Text>
        </View>

        {/* Rincian Pesanan */}
        <View style={{ paddingHorizontal: 25 }}>
          <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 20 }}>
            Pesanan Kamu
          </Text>

          <View style={{ gap: 12 }}>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text style={{ fontSize: 16 }}>2x Beef Rendang</Text>
              <Text style={{ fontSize: 16 }}>Rp 106.000</Text>
            </View>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text style={{ fontSize: 16 }}>1x Kenyan Beef Curry</Text>
              <Text style={{ fontSize: 16 }}>Rp 53.000</Text>
            </View>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text style={{ fontSize: 16 }}>Biaya Aplikasi</Text>
              <Text style={{ fontSize: 16 }}>Rp 2.000</Text>
            </View>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text style={{ fontSize: 16 }}>Biaya Pesan Antar</Text>
              <Text style={{ fontSize: 16 }}>Rp 5.000</Text>
            </View>
          </View>

          <View
            style={{
              height: 2,
              backgroundColor: "#000",
              marginVertical: 15,
              opacity: 0.5,
            }}
          />

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
              Total Biaya
            </Text>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>Rp 166.000</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
