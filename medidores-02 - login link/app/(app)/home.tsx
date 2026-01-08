import { View, Text, Button, StatusBar } from "react-native";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "expo-router";

export default function Home() {
    const { logout, user } = useAuth();
    const router = useRouter();
    return (
        <View>
            <StatusBar style="auto" />
            <Text>Home</Text>
            <Button
                title="Ir a Profile"
                onPress={() => router.push("/(app)/profile")}
            />
            <Button title="Cerrar sesión" onPress={() => logout()} />
        </View>
    );
}
