import { IconSymbol } from "@/components/ui/icon-symbol";
import { GithubIssue, Issue } from "@/contexts/issues";
import { router, Stack } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

// issue row for a closed issue
function IssueRow({ issue }: { issue: Issue }) {
  return (
    <Pressable
      style={styles.row}
      onPress={() =>
        router.push({
          pathname: "/closed-issues/[id]",
          params: {
            id: String(issue.id),
            title: issue.title ?? "",
            login: issue.user?.login ?? "",
            createdAt: issue.createdAt ?? "",
            body: issue.body ?? "",
            htmlUrl: issue.htmlUrl ?? "",
            status: issue.state ?? "",
          },
        })
      }
    >
      <IconSymbol size={48} name="checkmark.circle" color="blue" />
      <View style={styles.textStack}>
        <Text style={styles.title}>{issue.title}</Text>
        <Text style={styles.username}>@{issue.user?.login}</Text>
      </View>
    </Pressable>
  );
}

export default function ClosedIssues() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchIssues = async () => {
    const result = await fetch(
      "https://api.github.com/repos/zen-browser/desktop/issues?state=closed",
    );
    if (!result.ok) return;
    const output = await result.json();
    const newIssues = output.map((i: GithubIssue) => ({
      id: i.id,
      title: i.title,
      createdAt: i.created_at,
      body: i.body,
      state: i.state,
      user: { login: i.user.login },
      htmlUrl: i.html_url,
    }));
    setIssues(newIssues);
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchIssues();
    setRefreshing(false);
  };

  return (
    <>
      <Stack.Screen options={{ title: "Closed Issues" }} />
      <FlatList
        data={issues}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <IssueRow issue={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  textStack: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 15,
    color: "#000",
  },
  username: {
    fontSize: 13,
    color: "#888",
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E0E0E0",
    marginLeft: 72,
  },
});
