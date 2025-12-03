# SnipVault: Local Code Snippet Manager

A lightning-fast, keyboard-centric library for your code snippets, configuration files, and useful commands.

## Features

- **Syntax Highlighting**: Support for 100+ languages
- **Instant Search**: Fuzzy search (Cmd+K) to find snippets instantly
- **Sync**: Optional sync via GitHub Gists or iCloud
- **Copy-Paste**: One-click copy to clipboard

## Tech Stack

- **Frontend**: Next.js, Prism.js or Shiki (highlighting)
- **Desktop Wrapper**: Electron or Tauri (for global hotkeys)
- **Database**: LowDB (JSON file)
- **Design**: Dark mode, monospaced fonts, "Hacker" aesthetic

## Setup

```bash
npm install
npm run dev
```

## Desktop Setup (Optional)

To add desktop wrapper for global hotkeys:

**Tauri:**
```bash
npm install --save-dev @tauri-apps/cli
npx tauri init
```

**Electron:**
```bash
npm install --save-dev electron electron-builder
```

## Development

```bash
npm run dev
```
