import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function Details() {
  const router = useRouter();

  return (
    <View>
      <Pressable onPress={() => router.back()}>
        <Text>← Volver</Text>
      </Pressable>

      <Text>Detalles</Text>
    </View>
  );
}
