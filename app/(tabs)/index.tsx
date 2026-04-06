import ButtonPrimary from "@/components/teSate/ButtonPrimary";
import CardComponent from "@/components/teSate/CardComponent";
import InputButton from "@/components/teSate/InputButton";
import { router } from "expo-router";
import { Drumstick } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
  idMeal: string;
  strMeal: string;
  strArea: string;
  strCategory: string;
  strMealThumb: string;
  isPlaceholder?: boolean;
};

export default function index() {
  const [data, setData] = useState<Props[]>([]);
  const [isLoad, setIsLoad] = useState(true);
  const [isErr, setIsErr] = useState(false);

  const fetchData = async () => {
    setIsLoad(true);
    setIsErr(false);
    try {
      const response = await fetch(
        "https://www.themealdb.com/api/json/v1/1/search.php?s=beef",
      );
      const json = await response.json();
      if (json.meals) {
        setData([
          ...json.meals,
          { idMeal: "coming_soon", isPlaceholder: true } as Props,
        ]);
      } else {
        setData([{ idMeal: "coming_soon", isPlaceholder: true } as Props]);
      }
    } catch (e) {
      console.error(e);
      setIsErr(true);
    } finally {
      setIsLoad(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const ListHeader = () => (
    <View style={{ gap: 20, marginBottom: 20, paddingHorizontal: 20 }}>
      <Text style={{ fontSize: 14, textAlign: "center", color: "#7F8C8D" }}>
        Bambu Apus, Jakarta Timur
      </Text>

      <View>
        <Text style={{ fontSize: 26, fontWeight: "800", color: "#2C3E50" }}>
          Sore, Mang Saswi
        </Text>
      </View>

      <InputButton title="Cari kesukaan kamu!" />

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
    </View>
  );

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#FFF", paddingBottom: 105 }}
    >
      {isLoad ? (
        <View style={{ flex: 1, justifyContent: "center" }}>
          <ActivityIndicator size="large" color="#5CB85C" />
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.idMeal}
          numColumns={2}
          ListHeaderComponent={ListHeader}
          columnWrapperStyle={{ gap: 15, paddingHorizontal: 20 }}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            if (item.isPlaceholder) {
              return (
                <View
                  style={{
                    flex: 1,
                    padding: 15,
                    backgroundColor: "#fff",
                    borderWidth: 2,
                    borderStyle: "dashed",
                    borderColor: "#B9BCBE80",
                    borderRadius: 15,
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: 250,
                  }}
                >
                  <Drumstick size={80} color="#B9BCBE80" />
                  <Text
                    style={{
                      fontWeight: "bold",
                      fontSize: 18,
                      textAlign: "center",
                      color: "#B9BCBE80",
                      marginTop: 10,
                    }}
                  >
                    Tunggu Menu{"\n"}Selanjutnya
                  </Text>
                </View>
              );
            }
            return (
              <CardComponent
                title={item.strMeal}
                desc={`${item.strArea} | ${item.strCategory}`}
                image={{ uri: item.strMealThumb }}
                price={"Rp " + item.idMeal.slice(0, 2) + "K"}
                onPress={() =>
                  router.push({
                    pathname: "/(props)/detailProps",
                    params: {
                      title: item.strMeal,
                      price: "Rp " + item.idMeal.slice(0, 2) + ".000",
                      image: item.strMealThumb,
                      desc: `${item.strArea} | ${item.strCategory}`,
                    },
                  })
                }
              />
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}
