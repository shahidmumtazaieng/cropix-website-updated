<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/6e5a47c6-6d8a-4f77-a2e7-7a86c9413a07

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
"# cropix-website-updated" 

## Deploy to Hostinger

Configure the Node.js application to use Node.js 22, run `bun install` (or
`npm install`) to install dependencies, and use `bun run build` (or
`npm run build`) as the build command. Set the entry file to `server.js` and
the start command to `bun run start` (or `npm start`). The server serves the
Vite production build from `dist` and listens on Hostinger's `PORT`.
