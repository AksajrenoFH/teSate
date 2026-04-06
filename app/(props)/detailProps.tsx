import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router"; //
import { ChevronLeft, CookingPot, Search } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DetailProps() {
  const router = useRouter();
  const params = useLocalSearchParams(); // Ambil data dari halaman index
  const [qty, setQty] = useState(1);

  // Data dari params
  const { title, image, desc, price } = params;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFF" }}>
      <ScrollView style={{ flex: 1 }}>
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
          <Text style={{ fontWeight: "bold", fontSize: 18 }}>Detail Menu</Text>
          <Search size={28} color="#000" />
        </View>

        {/* Image Section */}
        <Image
          source={
            image
              ? { uri: image as string }
              : require("@/assets/teSate/sateh.png")
          }
          contentFit="cover"
          style={{ width: "100%", height: 320 }}
        />

        <View
          style={{
            padding: 24,
            gap: 15,
            marginTop: -20,
            backgroundColor: "#FFF",
            borderRadius: 25,
          }}
        >
          {/* Title & Info */}
          <View>
            <Text style={{ fontSize: 24, fontWeight: "800", color: "#2C3E50" }}>
              {title || "Sate Spesial"}
            </Text>
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                alignItems: "center",
                marginTop: 5,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  gap: 5,
                  alignItems: "center",
                  backgroundColor: "#F1F1F1",
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  borderRadius: 8,
                }}
              >
                <CookingPot size={16} color="#5CB85C" />
                <Text style={{ fontSize: 12, fontWeight: "600" }}>{desc}</Text>
              </View>
              <Text style={{ fontSize: 14, color: "#7F8C8D" }}>
                • 26 min cooking
              </Text>
            </View>
          </View>

          <Text style={{ fontSize: 14, color: "#7F8C8D", lineHeight: 22 }}>
            Olahan daging legendaris dengan resep turun temurun. Daging pilihan
            yang dibakar dengan tingkat kematangan sempurna, disajikan dengan
            bumbu rahasia yang bikin ketagihan. {title} ini wajib dicoba kalau
            lagi lapar!
          </Text>

          {/* Price & Counter */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 10,
            }}
          >
            <Text style={{ fontSize: 24, fontWeight: "800", color: "#5CB85C" }}>
              {price}
            </Text>

            <View
              style={{
                flexDirection: "row",
                gap: 15,
                alignItems: "center",
                backgroundColor: "#F8F8F8",
                padding: 8,
                borderRadius: 15,
              }}
            >
              <TouchableOpacity
                onPress={() => qty > 1 && setQty(qty - 1)}
                style={{
                  backgroundColor: "#FFF",
                  width: 30,
                  height: 30,
                  borderRadius: 10,
                  justifyContent: "center",
                  alignItems: "center",
                  elevation: 2,
                }}
              >
                <Text style={{ fontSize: 18, fontWeight: "bold" }}>-</Text>
              </TouchableOpacity>
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>{qty}</Text>
              <TouchableOpacity
                onPress={() => setQty(qty + 1)}
                style={{
                  backgroundColor: "#5CB85C",
                  width: 30,
                  height: 30,
                  borderRadius: 10,
                  justifyContent: "center",
                  alignItems: "center",
                  elevation: 2,
                }}
              >
                <Text
                  style={{ fontSize: 18, fontWeight: "bold", color: "#FFF" }}
                >
                  +
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={{ flexDirection: "row", gap: 15, marginTop: 20 }}>
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: "#E8F5E9",
                padding: 18,
                borderRadius: 15,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#5CB85C", fontWeight: "bold" }}>
                Add to Cart
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 2,
                backgroundColor: "#5CB85C",
                padding: 18,
                borderRadius: 15,
                alignItems: "center",
                elevation: 3,
              }}
            >
              <Text
                onPress={() => router.push("/(props)/payment")}
                style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}
              >
                Pesan Sekarang!
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
