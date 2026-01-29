# Frontend Setup

Frontend is built with React 18 + Vite.

Quick start (PowerShell):

```powershell
cd "c:\Users\user\Desktop\Abdulhafiz's project 2\frontend"
npm install
npm run dev
```

Then open http://localhost:3001 in your browser.

**Features included:**
- Onboarding (select subjects, level).
- Dashboard (gamification, study plan, progress).
- Video Player (play, pause, rewind 10s, speed control, audio-only mode for low bandwidth).
- API integration with backend.

**Demo flow:**
1. Enter a user ID and select subjects → onboarding saved to backend.
2. Dashboard shows today's plan, streak, XP, and analytics.
3. Click "Demo Video Player" to test the player (uses BigBuckBunny sample video).
4. Player supports speed (0.75x–2x), rewind 10s, and audio-only toggle.

**Next:**
- Add mini-quiz component after video completes.
- Add badge/achievement system.
- Integrate real video manifest (adaptive bitrate).
