import { Tabs } from "expo-router";
import {
  Bell,
  Home,
  MessageSquare,
  ShoppingCart,
  User,
} from "lucide-react-native";
import { Platform, View } from "react-native";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#5CB85C",
        tabBarInactiveTintColor: "#B9BCBE",
        tabBarStyle: {
          position: "absolute", // Penting biar bisa melayang
          bottom: 20,
          left: 20,
          right: 20,
          backgroundColor: "#FFF",
          borderRadius: 20,
          height: 70,
          paddingBottom: Platform.OS === "ios" ? 20 : 10,
          // Efek shadow
          elevation: 5,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Home color={color} size={24} />,
        }}
      />

      <Tabs.Screen
        name="info"
        options={{
          title: "Information",
          tabBarIcon: ({ color }) => <MessageSquare color={color} size={24} />,
        }}
      />

      {/* Tombol Keranjang Melayang (Floating Button) */}
      <Tabs.Screen
        name="cart"
        options={{
          title: "", // Kosongkan title biar fokus ke icon
          tabBarIcon: () => (
            <View
              style={{
                width: 70,
                height: 70,
                backgroundColor: "#5CB85C",
                borderRadius: 35,
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 40, // Naikin ke atas
                borderWidth: 5,
                borderColor: "#FFF", // Putih di pinggir icon
                elevation: 5,
              }}
            >
              <ShoppingCart color="#FFF" size={30} />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="notif"
        options={{
          title: "Notification",
          tabBarIcon: ({ color }) => <Bell color={color} size={24} />,
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <User color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}
