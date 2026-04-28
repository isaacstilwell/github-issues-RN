interface GithubUser {
  login: string | null;
}

interface Issue {
  id: number | null;
  title: string | null;
  createdAt: string | null;
  body: string | null;
  state: string | null;
  user: GithubUser | null;
  htmlUrl: string | null;
}

interface GithubIssue {
  id: number | null;
  title: any;
  created_at: any;
  body: any;
  state: any;
  user: { login: any };
  html_url: any;
}

export { GithubIssue, Issue };
