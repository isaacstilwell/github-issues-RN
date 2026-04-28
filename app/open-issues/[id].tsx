import { IssueDetail } from "@/components/issue-detail";
import { useLocalSearchParams } from "expo-router";

export default function OpenIssueDetail() {
  const { title, login, createdAt, body, htmlUrl, status } =
    useLocalSearchParams<{
      id: string;
      title: string;
      login: string;
      createdAt: string;
      body: string;
      htmlUrl: string;
      status: string;
    }>();

  return (
    <IssueDetail
      title={title ?? ""}
      login={login ?? ""}
      createdAt={createdAt ?? ""}
      body={body ?? ""}
      htmlUrl={htmlUrl ?? ""}
      status={status}
    />
  );
}
