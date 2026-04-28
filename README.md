# GitHub Issues Viewer

A sample React Native app built with Expo that displays open and closed GitHub issues for the [zen-browser/desktop](https://github.com/zen-browser/desktop) repository.

## Getting started

```bash
npm install
npx expo start
```

Then open in an iOS simulator, Android emulator, or on device via Expo Go.

## What it does

- **Open Issues tab** — fetches and lists all open issues with a red header
- **Closed Issues tab** — fetches and lists all closed issues with a green header
- **Issue detail** — tap any issue to see the full title, author, date, and body; a Safari button in the top-right header opens the issue on GitHub
- **Pull to refresh** — drag down on either list to re-fetch

## Project structure

```
app/
  _layout.tsx              # Root tab navigator (Open Issues / Closed Issues)
  index.tsx                # Redirects / → /open-issues
  open-issues/
    _layout.tsx            # Stack navigator with red header
    index.tsx              # Open issues list
    [id].tsx               # Issue detail screen (dynamic route)
  closed-issues/
    _layout.tsx            # Stack navigator with green header
    index.tsx              # Closed issues list
    [id].tsx               # Issue detail screen (dynamic route)

components/
  issue-detail.tsx         # Shared detail layout used by both [id] screens
  ui/
    icon-symbol.tsx        # Cross-platform icon wrapper (SF Symbols on iOS, MaterialIcons elsewhere)

contexts/
  issues.tsx               # Issue and GithubIssue TypeScript interfaces

constants/
  theme.ts                 # Color theme
```

## Routing

This app uses [Expo Router](https://expo.github.io/router/) for file-based routing. Each tab owns its own Stack navigator so navigating into an issue detail preserves the tab bar and gives a native back button. The `[id]` filename syntax marks a dynamic route segment — the issue's internal GitHub ID is passed as a URL param along with the other fields needed to render the detail view without a second API call.

## Changing the repository

The GitHub API URL is hardcoded in `app/open-issues/index.tsx` and `app/closed-issues/index.tsx`. Swap `zen-browser/desktop` in both fetch calls to point at any public repository.
