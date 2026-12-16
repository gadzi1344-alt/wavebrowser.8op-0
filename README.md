# WAVE Browser 🌊

A desktop browser starter with a custom rounded interface, top tabs, centered address bar and a calm dark home screen.

## Requirements

- Node.js 20+
- npm

## Run locally

```bash
npm install
npm start
```

## Build direction

WAVE currently is an early interface prototype built with Electron (Chromium). The first version includes:

- Custom dark browser chrome
- Address/search bar
- Back, forward and reload controls
- Start page with quick links
- Persistent web session partition

## Roadmap

- [ ] Real multi-tab management
- [ ] Bookmarks manager and history
- [ ] Downloads panel
- [ ] Light theme
- [ ] Keyboard shortcuts
- [ ] Performance and memory profiling
- [ ] Packaging for Windows, macOS and Linux

## Note

This is an early prototype, not yet a production-ready browser. Before distributing it, review Electron's current security guidance, add navigation and permission controls, and test the webview behavior against the Electron version being used.
