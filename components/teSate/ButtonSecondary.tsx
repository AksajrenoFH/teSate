import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function ButtonSecondary({
  title,
  bgColor,
  color,
  onPress,
}: any) {
  return (
    <View>
      <TouchableOpacity
        onPress={onPress}
        style={{ backgroundColor: bgColor, padding: 20, borderRadius: 16 }}
      >
        <Text style={{ textAlign: "center", color: color, fontWeight: "bold" }}>
          {title}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
