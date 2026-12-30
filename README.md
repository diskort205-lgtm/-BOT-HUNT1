# BOT HUNT — Android prototype 0.1.0

This is an early playable prototype, not a finished production game. It contains an Android WebView shell, a Three.js training arena, touch controls, and a Socket.IO server starter.

## Build Android APK
1. Upload this folder to a GitHub repository.
2. Open **Actions** → **Build BOT HUNT APK** → **Run workflow**.
3. Download the `BOT-HUNT-debug-apk` artifact from the completed workflow.

## Run multiplayer server
In `server/`, run `npm install` then `npm start`. Deploy it to a public Node.js host with WebSocket support. Enter its public HTTPS URL in the game's online connection prompt.

## Current limitations
- Training arena is playable; online connection/server presence is a networking foundation, not yet a complete synchronized match.
- Remote player rendering, authoritative hunter role, matchmaking, anti-cheat, persistence, audio, polished art assets, and production optimization remain to be implemented.
- Three.js and Socket.IO browser libraries are loaded from CDNs; internet access is required for the 3D runtime.
