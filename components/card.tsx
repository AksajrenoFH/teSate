import { Image } from "expo-image";
import React from "react";
import { Text, View } from "react-native";

export default function Card({ title, parag, image }: any) {
  return (
    <View
      style={{
        flex: 1,
        flexDirection: "row",
        gap: 10,
        backgroundColor: "white",
        padding: 10,
      }}
    >
      <Image
        source={image}
        style={{
          width: 100,
          height: 100,
          borderRadius: 10,
          borderColor: "black",
          borderWidth: 1,
        }}
      />
      <View>
        <Text
          style={{
            fontSize: 22,
            fontWeight: "bold",
            textTransform: "uppercase",
          }}
        >
          {title}
        </Text>
        <Text style={{ marginTop: 10 }}>{parag}</Text>
      </View>
    </View>
  );
}
