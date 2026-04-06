import { Image } from "expo-image";
import { ShoppingCart } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function CardComponent({
  title,
  desc,
  price,
  image,
  onPress,
}: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flex: 1,
        padding: 12,
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#B9BCBE10",
        borderRadius: 20,
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginBottom: 5,
      }}
    >
      <Image
        source={image}
        contentFit="cover"
        style={{
          width: "100%",
          height: 130,
          alignSelf: "center",
          borderRadius: 15,
        }}
      />
      <View style={{ marginTop: 10, gap: 5 }}>
        <Text numberOfLines={1} style={{ fontWeight: "bold", fontSize: 18 }}>
          {title}
        </Text>
        <Text numberOfLines={1} style={{ fontSize: 13, color: "#7F8C8D" }}>
          {desc}
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 15,
        }}
      >
        <Text style={{ fontWeight: "800", fontSize: 16 }}>{price}</Text>
        <TouchableOpacity
          activeOpacity={0.7}
          style={{
            backgroundColor: "#5CB85C",
            padding: 8,
            borderRadius: 10,
          }}
        >
          <ShoppingCart size={18} color="#FFF" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
