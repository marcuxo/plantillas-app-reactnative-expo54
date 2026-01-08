import { View, Text, Pressable, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Details() {
  const router = useRouter();

  return (
    <View>

        <Text>ajustes</Text>

        <Button
            title="Ir a detalles"
            onPress={() => router.push("/(app)/details")}
        />
    </View>
  );
}
