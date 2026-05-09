# RMS+

1. Start dev mode (leave this running)
   In a terminal:

cd /Users/calebrulebase/Desktop/kentHackathon/rms-plus
npm run dev
Keep this process running. CRXJS prints something like “Load dist as unpacked extension” — that’s the hint.

2. Open Chrome’s extension page
   Address bar: chrome://extensions
   Turn Developer mode ON (top-right).
3. Load the extension
   Click Load unpacked.
   Choose this folder (not a single file):
   /Users/calebrulebase/Desktop/kentHackathon/rms-plus/dist

That’s the dist directory inside rms-plus. Chrome needs the folder that contains manifest.json.

4. Use it
   Pin RMS+ from the puzzle icon if you want.
   Click the toolbar icon to open the side panel.
   Important details

Folder: always rms-plus/dist for this CRXJS + Vite setup (dev and “watch” both target that output).
Don’t pick src/, sidepanel.html at the repo root, or package.json — only dist with a valid manifest.json inside.
First time: run npm run dev once so dist exists before Load unpacked.
After manifest or background changes, use Reload on the extension card on chrome://extensions if hot reload doesn’t pick it up.
If npm run dev isn’t running, dist may be stale or missing — start dev again, then reload the extension.
