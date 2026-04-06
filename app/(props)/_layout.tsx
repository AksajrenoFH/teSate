import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="detailProps" />
      <Stack.Screen name="payment" />
      <Stack.Screen name="process" />
    </Stack>
  );
}
