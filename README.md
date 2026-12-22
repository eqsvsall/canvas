# Canvas Toolkit — Browser Edition

Four generators have browser-native implementations in `index.html`: WhatsApp Quote, Instagram Story, iPhone Chat Dark, and TikTok Chat. They use the built-in HTML Canvas API, local image uploads, and browser downloads. No Node.js, npm install, server, or backend is required for these four browser versions.

The original Node.js source files are preserved in `tools-source/` for reference. They are not imported by the browser page because their Node-only dependencies (`@napi-rs/canvas`, `node:fs`, `node:https`, etc.) cannot run directly in a normal browser.

Open `index.html` in a modern browser. For best compatibility, serve the folder with any static web host (for example Vercel) or a local static server. Images are selected from the device and processed locally in the browser.
