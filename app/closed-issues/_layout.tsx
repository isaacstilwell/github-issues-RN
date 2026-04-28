import { Stack } from "expo-router";

export default function ClosedIssuesLayout() {
  return (
    <Stack
      // using a green header like the original issues app
      screenOptions={{
        headerStyle: { backgroundColor: "#388E3C" },
        headerTintColor: "#fff",
      }}
    />
  );
}
