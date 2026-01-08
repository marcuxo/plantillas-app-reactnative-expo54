import { router, Stack } from "expo-router";
import { View, Text, Pressable } from "react-native";

export default function Profile() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={{ flex: 1, padding: 20 }}>
      <Pressable
        onPress={() => router.back()}
        style={{
          padding: 10,
          backgroundColor: "#eee",
          alignSelf: "flex-start",
          borderRadius: 6
        }}
      >
        <Text>⬅️◀️</Text>
      </Pressable>

      <Text style={{ marginTop: 20 }}>Profile</Text>
    </View>
    </>
  );
}