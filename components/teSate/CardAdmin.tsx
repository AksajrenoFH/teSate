import { Image } from "expo-image";
import { Pencil, Trash2 } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function CardAdmin({
  title,
  desc,
  price,
  image,
  onEdit,
  onDelete,
}: any) {
  return (
    <View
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
        marginBottom: 15,
      }}
    >
      <Image
        source={image}
        contentFit="cover"
        style={{ width: "100%", height: 110, borderRadius: 15 }}
      />

      <View style={{ marginTop: 10, gap: 2 }}>
        <Text numberOfLines={1} style={{ fontWeight: "bold", fontSize: 16 }}>
          {title}
        </Text>
        <Text
          numberOfLines={2}
          style={{ fontSize: 11, color: "#7F8C8D", height: 32 }}
        >
          {desc}
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 10,
        }}
      >
        <Text style={{ fontWeight: "800", fontSize: 14 }}>{price}</Text>
        <View style={{ flexDirection: "row", gap: 5 }}>
          <TouchableOpacity
            onPress={onEdit}
            style={{ backgroundColor: "#F2F2F2", padding: 6, borderRadius: 8 }}
          >
            <Pencil size={16} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onDelete}
            style={{ backgroundColor: "#C0392B", padding: 6, borderRadius: 8 }}
          >
            <Trash2 size={16} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
