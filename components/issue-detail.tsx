import { IconSymbol } from "@/components/ui/icon-symbol";
import { Stack } from "expo-router";
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface IssueDetailProps {
  title: string;
  login: string;
  createdAt: string;
  body: string;
  htmlUrl: string;
  status: string;
}

export function IssueDetail({
  title,
  login,
  createdAt,
  body,
  htmlUrl,
  status,
}: IssueDetailProps) {
  const date = createdAt
    ? new Date(createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  console.log(status);

  return (
    <>
      <Stack.Screen
        options={{
          title: "",
          headerRight: () => (
            <Pressable onPress={() => Linking.openURL(htmlUrl)}>
              <IconSymbol name="safari" size={24} color="#fff" />
            </Pressable>
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaLeft}>
            <Text style={styles.metaLine}>
              <Text style={styles.metaLabel}>Author:{"  "}</Text>
              <Text>@{login}</Text>
            </Text>
            <Text style={styles.metaLine}>
              <Text style={styles.metaLabel}>Date:{"    "}</Text>
              <Text>{date}</Text>
            </Text>
          </View>
          {status === "open" ? (
            <IconSymbol
              size={48}
              name="smallcircle.filled.circle"
              color="red"
            />
          ) : (
            <IconSymbol size={48} name="checkmark.circle" color="green" />
          )}
        </View>
        <Text style={styles.body}>{body}</Text>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  metaLeft: {
    gap: 6,
  },
  metaLine: {
    fontSize: 16,
  },
  metaLabel: {
    fontWeight: "700",
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: "#333",
  },
});
