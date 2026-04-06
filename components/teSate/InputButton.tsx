import React from "react";
import { TextInput, View } from "react-native";

export default function InputButton({ title, type, value }: any) {
  return (
    <View>
      <TextInput
        placeholder={title}
        placeholderTextColor={"#B9BCBE"}
        style={{
          padding: 10,
          fontSize: 18,
          borderWidth: 1,
          borderColor: "#B9BCBE80",
          borderRadius: 10,
          backgroundColor: "#FAFAFA",
        }}
        keyboardType={type}
        value={value}
      />
    </View>
  );
}
