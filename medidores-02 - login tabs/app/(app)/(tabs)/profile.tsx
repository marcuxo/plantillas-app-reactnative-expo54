import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Profile() {
  const router = useRouter();

  return (
    <View>
      <Text>Profile</Text>
      <Button
        title="Ir a detalles"
        onPress={() => router.push("/(app)/details")}
      />
    </View>
  );
}
