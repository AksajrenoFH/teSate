import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function welcome() {
  const router = useRouter();
  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
        padding: 20,
        gap: 20,
      }}
    >
      <Image
        source={require("@/assets/teSate/sateh.png")}
        style={{ width: 415, height: 302 }}
      />
      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          textAlign: "center",
          textTransform: "capitalize",
        }}
      >
        pet cepet, sen pesen!
      </Text>
      <Text style={{ fontSize: 20, textAlign: "center" }}>
        Pengantaran ke rumah, dan reservasi online untuk sate Cak Awih
      </Text>
      <TouchableOpacity
        style={{
          backgroundColor: "#5CB85C",
          padding: 20,
          borderRadius: 10,
          width: "100%",
        }}
      >
        <Text
          onPress={() => router.push("/(tabs)")}
          style={{
            fontSize: 20,
            color: "#fff",
            fontWeight: "bold",
            textAlign: "center",
            textTransform: "capitalize",
          }}
        >
          pesan sekarang!
        </Text>
      </TouchableOpacity>
      <Text
        style={{
          fontSize: 20,
          textAlign: "center",
          textTransform: "capitalize",
        }}
      >
        Sudah punya akun?{" "}
        <TouchableOpacity
          onPress={() => router.push("/(auth)/login")}
          style={{
            borderBottomColor: "#342EE2",
            borderBottomWidth: 1,
          }}
        >
          <Text
            style={{
              color: "#342EE2",
              fontWeight: "bold",
            }}
          >
            masuk!
          </Text>
        </TouchableOpacity>
      </Text>
    </SafeAreaView>
  );
}
