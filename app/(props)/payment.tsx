import { useRouter } from "expo-router";
import {
  ChevronLeft,
  CircleDot,
  CreditCard,
  HandCoins,
  QrCode,
  Search,
} from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function payment() {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFF" }}>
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

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 20 }}
      >
        <Text style={{ fontSize: 32, fontWeight: "bold", marginBottom: 30 }}>
          Pesanan Kamu
        </Text>

        <View style={{ gap: 15 }}>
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
            <Text style={{ fontSize: 16 }}>5x Minced Beef Pie</Text>
            <Text style={{ fontSize: 16 }}>Rp 260.000</Text>
          </View>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>2x Jamaican Beef Patties</Text>
            <Text style={{ fontSize: 16 }}>Rp 104.000</Text>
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
            <Text style={{ fontSize: 16 }}>Biaya Aplikasi</Text>
            <Text style={{ fontSize: 16 }}>Rp 2.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Admin</Text>
            <Text style={{ fontSize: 16 }}>Rp 5.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Parkir</Text>
            <Text style={{ fontSize: 16 }}>Rp 2.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Layanan</Text>
            <Text style={{ fontSize: 16 }}>Rp 6.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Asuransi</Text>
            <Text style={{ fontSize: 16 }}>Rp 5.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya BPJS</Text>
            <Text style={{ fontSize: 16 }}>Rp 10.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Keamanan</Text>
            <Text style={{ fontSize: 16 }}>Rp 10.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Bensin</Text>
            <Text style={{ fontSize: 16 }}>Rp 50.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Santunan Kurir</Text>
            <Text style={{ fontSize: 16 }}>Rp 7.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Terimakasih Admin</Text>
            <Text style={{ fontSize: 16 }}>Rp 5.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Terimakasih Penjual</Text>
            <Text style={{ fontSize: 16 }}>Rp 5.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Terimakasih Kurir</Text>
            <Text style={{ fontSize: 16 }}>Rp 5.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Terimakasih Koki</Text>
            <Text style={{ fontSize: 16 }}>Rp 5.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Terimakasih Indonesia</Text>
            <Text style={{ fontSize: 16 }}>Rp 5.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya Terimakasih Makanan</Text>
            <Text style={{ fontSize: 16 }}>Rp 5.000</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ fontSize: 16 }}>Biaya</Text>
            <Text style={{ fontSize: 16 }}>Rp 1.000</Text>
          </View>
        </View>

        <View
          style={{ height: 1, backgroundColor: "#000", marginVertical: 20 }}
        />

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 5,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Total Biaya</Text>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Rp 653.000</Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 40,
          }}
        >
          <Text style={{ fontSize: 14, color: "#7F8C8D" }}>
            Estimasi Waktu Antar
          </Text>
          <Text style={{ fontSize: 14, color: "#7F8C8D" }}>30-35 mins</Text>
        </View>

        <TouchableOpacity
          onPress={() => router.push("/(props)/process")}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#2E2E2E",
            padding: 10,
            marginVertical: 5,
            borderRadius: 15,
          }}
        >
          <HandCoins size={26} color={"#fff"} />
          <Text style={{ fontSize: 26, color: "#fff", fontWeight: "bold" }}>
            Pakai Cash Aja
          </Text>
          <CircleDot size={26} color={"#fff"} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push("/(props)/process")}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#680BB0",
            padding: 10,
            marginVertical: 5,
            borderRadius: 15,
          }}
        >
          <CreditCard size={26} color={"#fff"} />
          <Text style={{ fontSize: 26, color: "#fff", fontWeight: "bold" }}>
            Pakai Ovo Aja
          </Text>
          <CircleDot size={26} color={"#fff"} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push("/(props)/process")}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#B00B3F",
            padding: 10,
            marginVertical: 5,
            borderRadius: 15,
            marginBottom: 40,
          }}
        >
          <QrCode size={26} color={"#fff"} />
          <Text style={{ fontSize: 26, color: "#fff", fontWeight: "bold" }}>
            Pakai QRIS Aja
          </Text>
          <CircleDot size={26} color={"#fff"} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
