import ButtonPrimary from "@/components/teSate/ButtonPrimary";
import InputButton from "@/components/teSate/InputButton";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function login() {
  const router = useRouter();
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFF",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        gap: 30,
      }}
    >
      <ScrollView
        contentContainerStyle={{
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          gap: 30,
        }}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={{ position: "absolute", top: 60, left: 24 }}
          onPress={() => router.push("/(start)/welcome")}
        >
          <ChevronLeft color="#333" size={32} />
        </TouchableOpacity>

        <Image
          source={require("@/assets/teSate/sateh.png")}
          style={{ width: 214, height: 183 }}
          contentFit="contain"
        />

        <View style={{ gap: 10 }}>
          <Text
            style={{ fontSize: 32, fontWeight: "bold", textAlign: "center" }}
          >
            Login dulu kali ah
          </Text>
          <Text
            style={{
              fontSize: 20,
              textAlign: "center",
              color: "#666",
              paddingHorizontal: 20,
            }}
          >
            Masuk pake akun kamu yang udah didaftarin ya!
          </Text>
        </View>

        <View style={{ width: "100%", gap: 8 }}>
          <View style={{ gap: 20 }}>
            <InputButton title="Email" type="email-address" />
            <InputButton title="Password" type="default" />
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View
              style={{ gap: 8, flexDirection: "row", alignItems: "center" }}
            >
              <View
                style={{
                  width: 24,
                  height: 24,
                  backgroundColor: "#D9D9D9",
                  borderRadius: 4,
                }}
              />
              <Text>Ingatin aku</Text>
            </View>
            <Text style={{ color: "#275AB9", fontWeight: "bold" }}>
              Lupa password?
            </Text>
          </View>
        </View>

        <View style={{ width: "100%", gap: 8 }}>
          <ButtonPrimary
            title="Masuk!"
            bgColor="#5CB85C"
            color="white"
            onPress={() => router.push("/(tabs)")}
          />
          <ButtonPrimary
            title="Masuk Admin!"
            bgColor="#418A41"
            color="white"
            onPress={() => router.push("/(admin)/screen")}
          />
        </View>

        <Text
          style={{
            fontSize: 18,
            textAlign: "center",
            textTransform: "capitalize",
          }}
        >
          Belum punya akun?{" "}
          <TouchableOpacity
            onPress={() => router.push("/(auth)/register")}
            style={{
              borderBottomColor: "#342EE2",
              borderBottomWidth: 1,
            }}
          >
            <Text
              style={{
                color: "#342EE2",
              }}
            >
              Daptar buru!
            </Text>
          </TouchableOpacity>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
