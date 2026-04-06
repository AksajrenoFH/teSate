import ButtonPrimary from "@/components/teSate/ButtonPrimary";
import InputButton from "@/components/teSate/InputButton";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function screen() {
  const router = useRouter();
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#FFF", paddingVertical: 20 }}
    >
      <View style={{ gap: 30, marginBottom: 20, paddingHorizontal: 20 }}>
        <View>
          <Text style={{ fontSize: 26, fontWeight: "800", color: "#2C3E50" }}>
            Sore, Mang Saswi
          </Text>
        </View>

        <FlatList
          horizontal
          data={["Rekomendasi", "Makanan", "Minuman", "Main Dish", "Dessert"]}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          contentContainerStyle={{ gap: 10 }}
          renderItem={({ item, index }) => (
            <ButtonPrimary
              title={item}
              bgColor={index === 0 ? "#5CB85C" : "#5CB85C15"}
              color={index === 0 ? "#FFF" : "#5CB85C"}
            />
          )}
        />

        <View style={{ gap: 20 }}>
          <InputButton title="Masukkan nama makanan" />
          <InputButton title="Masukkan harga" />
          <InputButton title="Masukkan Stock" />
        </View>
        <ButtonPrimary title="Masukin Menu!" bgColor="#5CB85C" color="#FFF" />
        <ButtonPrimary
          title="Liat Pesenan"
          bgColor="#2E2E2E"
          color="#FFF"
          onPress={() => router.push("/(admin)/order")}
        />
      </View>
    </SafeAreaView>
  );
}
