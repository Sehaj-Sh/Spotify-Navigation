import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const TabIcon = (name: any) => ({ color, size }: any) => (
  <Ionicons name={name} size={size} color={color} />
);

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#1A1A1A" },
        tabBarActiveTintColor: "#1DB954",
        tabBarInactiveTintColor: "#b3b3b3",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
        title: "Home",
        tabBarIcon: TabIcon("home"),
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
        title: "Search",
        tabBarIcon: TabIcon("search"),
        }}
      />

      <Tabs.Screen
        name="library"
        options={{
        title: "Library",
        tabBarIcon: TabIcon("library"),
        }}
      />
    </Tabs>
  );
}