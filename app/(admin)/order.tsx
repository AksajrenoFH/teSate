import ButtonPrimary from "@/components/teSate/ButtonPrimary";
import CardAdmin from "@/components/teSate/CardAdmin"; // Komponen baru di atas
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image as RNImage,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function order() {
  const router = useRouter();
  const [data, setData] = useState([]);
  const [isLoad, setIsLoad] = useState(true);

  const fetchData = async () => {
    setIsLoad(true);
    try {
      const response = await fetch(
        "https://www.themealdb.com/api/json/v1/1/search.php?s=beef",
      );
      const json = await response.json();
      setData(json.meals || []);
    } catch (e) {
      console.error(e);
      setData([]);
    } finally {
      setIsLoad(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const Header = () => (
    <View style={{ gap: 20, marginBottom: 20, paddingHorizontal: 20 }}>
      <Text
        style={{
          fontSize: 26,
          fontWeight: "800",
          color: "#2C3E50",
          marginTop: 10,
        }}
      >
        Sore, Mang Saswi
      </Text>
      <FlatList
        horizontal
        data={["Makanan", "Minuman", "Snack"]}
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
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFF" }}>
      {isLoad ? (
        <View style={{ flex: 1, justifyContent: "center" }}>
          <ActivityIndicator size="large" color="#5CB85C" />
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          {data.length === 0 ? (
            /* Gambar 1 Kiri: Jika API Gagal / Kosong */
            <View style={{ flex: 1 }}>
              <Header />
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <RNImage
                  source={require("@/assets/teSate/waiting.png")}
                  style={{ width: 250, height: 250 }}
                  resizeMode="contain"
                />
              </View>
            </View>
          ) : (
            /* Gambar 1 Kanan: Jika API Berhasil */
            <FlatList
              data={data}
              numColumns={2}
              ListHeaderComponent={Header}
              keyExtractor={(item: any) => item.idMeal}
              columnWrapperStyle={{ gap: 15, paddingHorizontal: 20 }}
              renderItem={({ item }: any) => (
                <CardAdmin
                  title={item.strMeal}
                  desc={item.strInstructions}
                  image={{ uri: item.strMealThumb }}
                  price={"Rp " + item.idMeal.slice(0, 2) + ".000"}
                  onEdit={() => console.log("Edit", item.idMeal)}
                  onDelete={() => console.log("Delete", item.idMeal)}
                />
              )}
            />
          )}

          {/* Tombol Back di Paling Bawah */}
          <View style={{ padding: 20 }}>
            <ButtonPrimary
              title="Back"
              bgColor="#2E2E2E"
              color="#FFF"
              onPress={() => router.push("/(admin)/screen")}
            />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}
