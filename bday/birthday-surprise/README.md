# 💗 Bujuk Bujuk's Birthday Surprise

A cute, pastel-pink, animated birthday surprise website — built with React, Vite, Tailwind CSS, and Framer Motion.

## What's inside

- **Page 1** — "Wanted a Surprise?" Yes/No question with an animated cat (angry on No, happy on Yes)
- **Page 2** — A tiny heart seed you plant, which grows into a heart-leaved tree with butterflies, sparkles, and fading side messages
- **Page 3** — Two teddies run in and hug, then one gets sad and misses you
- **Page 4** — A 1–10 star rating shown right back to her on-screen (no accounts or API keys needed), with a confetti celebration on a 10
- **Final screen** — A closing birthday message with floating hearts

Everything is one continuous, smoothly-animated flow — no page reloads.

## Project structure

```
birthday-surprise/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── music/
│       └── (put romantic-instrumental.mp3 here — see below)
└── src/
    ├── main.jsx
    ├── App.jsx                 # page flow / transitions
    ├── index.css                # global styles & animations
    ├── components/
    │   ├── FloatingHearts.jsx   # ambient background hearts/sparkles
    │   ├── MusicToggle.jsx      # background music + mute button
    │   ├── GlowButton.jsx
    │   ├── Cat.jsx               # SVG cat (happy/angry)
    │   └── Teddy.jsx             # SVG teddy (normal/sad/dancing)
    └── pages/
        ├── Page1Question.jsx
        ├── Page2Tree.jsx
        ├── Page3Teddy.jsx
        ├── Page4Feedback.jsx
        └── FinalScreen.jsx
```

## 1. Install & run locally

You'll need [Node.js](https://nodejs.org) (v18 or newer) installed on your computer.

```bash
cd birthday-surprise
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`) in your browser.

## 2. Add background music (optional but recommended)

Download any royalty-free soft romantic instrumental MP3 (Pixabay Music, YouTube Audio Library, or Free Music Archive are good free sources) and save it as:

```
public/music/romantic-instrumental.mp3
```

The site will loop it automatically. Note: most mobile browsers block autoplay with sound until the visitor taps the screen — this is normal, and the site handles it by starting the music on her first tap, plus she can always use the 🔊/🔇 button top-right.

## 3. Feedback page

The star-rating page needs no setup at all — no API keys, no accounts, no backend. It simply shows a warm thank-you (or a confetti celebration on 10 stars) directly on screen after she rates it.

## 4. Deploy for free (permanent public link) — no coding required

The simplest path is GitHub (web upload, no git commands) → Netlify or Vercel (one click, auto-builds for you):

1. Go to https://github.com/new → create a free account if needed → name the repo `birthday-surprise` → **Create repository**.
2. On the new repo page click **"uploading an existing file"** and drag in the *contents* of this unzipped folder (not the zip itself) → **Commit changes**.
3. Go to https://app.netlify.com (or https://vercel.com) → sign up free with your GitHub account → **Add new site / Add New Project → Import from GitHub** → pick `birthday-surprise`.
4. It auto-detects Vite (build command `npm run build`, publish/output directory `dist` — already configured via `netlify.toml` / `vercel.json` in this project). Click **Deploy**.
5. In 1–2 minutes you'll get a permanent `https://...` link.

That's it — everything installs and builds on Netlify/Vercel's own servers, nothing runs on your computer.

## (Old) Deploy for free on Vercel — CLI alternative, if you prefer a terminal

This gives you a public `https://...vercel.app` link that works on any phone or computer, anywhere (including Madurai!), and stays live indefinitely with no expiry, until you delete it.

**Option A — no coding tools needed (web upload):**

1. Go to **https://vercel.com** and sign up (free) with GitHub, GitLab, or email.
2. Click **Add New → Project**.
3. If you have the project on GitHub: push this folder to a new GitHub repo, then import it in Vercel and click **Deploy** — Vercel auto-detects Vite and configures the build for you.
4. If you don't want to use GitHub: install the Vercel CLI instead (Option B) — it's the fastest path from a local folder.

**Option B — command line (fastest):**

```bash
npm install -g vercel
cd birthday-surprise
vercel login
vercel --prod
```

Follow the prompts (accept the defaults — Vercel detects Vite automatically). When it finishes, it prints your live URL, e.g. `https://bujuk-birthday-surprise.vercel.app`. That's the link you send her.

**Notes:**

- The site stays online for free, forever, until you remove the project from your Vercel dashboard — there's no time limit.
- Any time you want to update the site, just push new changes to GitHub — Netlify/Vercel redeploy automatically.

## Customizing

- **Colors**: edit the palette in `tailwind.config.js` under `theme.extend.colors`.
- **Messages/copy**: each page's text lives directly in its file under `src/pages/`.
- **Music volume**: adjust `audioRef.current.volume` in `src/components/MusicToggle.jsx` (0 to 1).

Made with 🩵 for Bujuk Bujuk.
