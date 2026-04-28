// import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors["light"].tint,
        headerShown: false,
        // tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen name="index" options={{ href: null }} />
      <Tabs.Screen
        name="open-issues"
        options={{
          title: "Open Issues",
          headerStyle: { backgroundColor: "#D32F2F" },
          headerTintColor: "#fff",
          tabBarIcon: ({ color }) => (
            <IconSymbol
              size={28}
              name="smallcircle.filled.circle"
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="closed-issues"
        options={{
          title: "Closed Issues",
          headerStyle: { backgroundColor: "#388E3C" },
          headerTintColor: "#fff",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="checkmark.circle" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
