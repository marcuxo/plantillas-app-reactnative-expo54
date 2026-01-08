import { Tabs } from "expo-router";
import { Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { NativeTabs, Icon, Label } from 'expo-router/unstable-native-tabs';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 60
        }
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
            tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
            ),
            tabBarLabel: "Inicio"
        }}
      />

      <Tabs.Screen
        name="engine"
        options={{
            tabBarIcon: ({ color, size }) => (
            <Ionicons name="game-controller" size={size} color={color} />
            ),
            tabBarLabel: "Motor"
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
            tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
            ),
            tabBarLabel: "Perfil"
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
            tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
            ),
            tabBarLabel: "Ajustes"
        }}
      />
    </Tabs>

    // <NativeTabs>
    //   <NativeTabs.Trigger name="home">
    //     <label>Home</label>
    //     <Icon sf="house.fill" drawable="custom_android_drawable" />
    //   </NativeTabs.Trigger>
    //   <NativeTabs.Trigger name="engine">
    //     <label>Engine</label>
    //     <Icon sf="gamecontroller.fill" drawable="custom_engine_drawable" />
    //   </NativeTabs.Trigger>
    //   <NativeTabs.Trigger name="profile">
    //     <label>Profile</label>
    //     <Icon sf="person.fill" drawable="custom_profile_drawable" />
    //   </NativeTabs.Trigger>
    //   <NativeTabs.Trigger name="settings">
    //     <Icon sf="gear" drawable="custom_settings_drawable" />
    //     <Label>Settings</Label>
    //   </NativeTabs.Trigger>
    // </NativeTabs>
  );
}
