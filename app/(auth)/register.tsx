import ButtonPrimary from "@/components/teSate/ButtonPrimary";
import InputButton from "@/components/teSate/InputButton";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function register() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFF" }}>
      {/* KeyboardAvoidingView biar pas ngetik, inputannya gak ketutup keyboard */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            padding: 24,
            alignItems: "center",
            gap: 30,
            paddingBottom: 50, // Kasih space tambahan di bawah biar gak mepet
          }}
          showsVerticalScrollIndicator={false}
        >
          <Image
            source={require("@/assets/teSate/sateh.png")}
            style={{ width: 180, height: 150, marginTop: 20 }}
            contentFit="contain"
          />

          <View style={{ gap: 10 }}>
            <Text
              style={{ fontSize: 32, fontWeight: "bold", textAlign: "center" }}
            >
              Daftar dulu
            </Text>
            <Text
              style={{
                fontSize: 16,
                textAlign: "center",
                color: "#666",
                lineHeight: 22,
              }}
            >
              Daftarin akun kamu disini, isi yang lengkap ya data yang aku
              minta, jangan sampe ngga!
            </Text>
          </View>

          {/* Container Input */}
          <View style={{ width: "100%", gap: 20 }}>
            <InputButton title="Nama Lengkap" type="default" />
            <InputButton title="Email" type="email-address" />
            <InputButton title="Password" type="default" />
            <InputButton title="Konfirmasi Password" type="default" />
          </View>

          {/* Button */}
          <View style={{ width: "100%", marginTop: 10 }}>
            <ButtonPrimary
              title="Daftar!"
              bgColor="#5CB85C"
              color="white"
              onPress={() => router.push("/(tabs)")}
            />
          </View>

          {/* Footer Text (Ganti cara susunnya biar inline) */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <Text style={{ fontSize: 16, color: "#666" }}>
              Sudah punya akun?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
              <Text
                style={{
                  fontSize: 16,
                  color: "#342EE2",
                  fontWeight: "bold",
                  textDecorationLine: "underline", // Pake ini lebih simpel buat garis bawah
                }}
              >
                Masuk!
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
