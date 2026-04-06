import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Animated, StatusBar, Text, View } from "react-native";

export default function Splash() {
  const router = useRouter();

  // load app
  const [isReady, setIsReady] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // buat fadreAnim
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    async function prepare() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000));
      } finally {
        setIsReady(true);
      }
    }
    prepare();
  }, []);

  useEffect(() => {
    if (isReady) {
      router.replace("/(start)/welcome");
    }
  }, [isReady]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
      }}
    >
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <Animated.View style={{ opacity: fadeAnim }}>
        <Image
          source={require("./../../assets/teSate/sateh.png")}
          style={{
            width: 500,
            height: 426,
          }}
          contentFit="contain"
        />
      </Animated.View>

      <View style={{ position: "absolute", bottom: 50 }}>
        <Text style={{ color: "#888", letterSpacing: 2 }}>LOADING...</Text>
      </View>
    </View>
  );
}
