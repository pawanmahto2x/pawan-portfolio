
# Pawan Mahto Portfolio — Setup Guide

---

## What You Need First

Install these three things before anything else.

---

### 1. Node.js

Download from → https://nodejs.org

Pick the **LTS version** (the left button — "Recommended for most users").

Install it normally. It includes npm automatically.

**Check it worked** — open terminal, type:
```
node --version
```
You should see something like `v20.x.x`

```
npm --version
```
You should see something like `10.x.x`

---

### 2. VS Code

Download from → https://code.visualstudio.com

Install normally. This is your code editor.

---

### 3. Git (optional but recommended)

Download from → https://git-scm.com

Install normally. Needed only if you want to push to GitHub.

---

## Step 1 — Get the Project Folder

Download the `pawan-portfolio-react` folder from the workspace onto your computer.

Put it somewhere easy to find, like your Desktop.

Your folder should look exactly like this:

```
pawan-portfolio-react/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles/
│   │   └── globals.css
│   ├── data/
│   │   └── projects.js
│   ├── hooks/
│   │   ├── useLenis.js
│   │   └── useCursor.js
│   └── components/
│       ├── Loader.jsx
│       ├── Cursor.jsx
│       ├── WebGLBackground.jsx
│       ├── ScrollProgress.jsx
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── Marquee.jsx
│       ├── About.jsx
│       ├── Projects.jsx
│       ├── ProjectCard.jsx
│       ├── Modal.jsx
│       ├── Toolkit.jsx
│       ├── Experience.jsx
│       ├── Contact.jsx
│       └── Footer.jsx
```

---

## Step 2 — Open the Project in VS Code

**Option A — Drag & drop**
Drag the `pawan-portfolio-react` folder directly onto the VS Code icon.

**Option B — From terminal**
```bash
cd Desktop/pawan-portfolio-react
code .
```

VS Code opens. You'll see all your files in the left sidebar.

---

## Step 3 — Open the Terminal Inside VS Code

Press:
```
Ctrl + `    (Windows/Linux)
Cmd  + `    (Mac)
```

A terminal panel opens at the bottom.
Make sure it shows the path ending in `pawan-portfolio-react`.

If not, navigate there:
```bash
cd Desktop/pawan-portfolio-react
```

---

## Step 4 — Install All Packages

Run this command:

```bash
npm install
```

This reads `package.json` and downloads everything automatically:

| Package | What it does |
|---|---|
| `react` + `react-dom` | The UI framework |
| `gsap` | All animations, scroll triggers, text reveals |
| `lenis` | Smooth scrolling |
| `three` | WebGL 3D particle background |
| `@fontsource/playfair-display` | Serif font (installed locally, no Google Fonts) |
| `react-icons` | All SVG icons |
| `tailwindcss` | Utility CSS classes |
| `vite` | Dev server + build tool |

Wait about 20–40 seconds.
When it finishes you'll see something like:

```
added 143 packages in 24s
found 0 vulnerabilities
```

A `node_modules` folder will appear — that's all the packages. Never edit or delete it.

---

## Step 5 — Start the Dev Server

Run:

```bash
npm run dev
```

You'll see:

```
  VITE v8.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open your browser and go to:

```
http://localhost:5173
```

**Your portfolio is now running live.**

Every time you save a file, the browser updates instantly.

---

## Step 6 — Check Everything is Working

Open the browser **DevTools** — press `F12`.

Go to the **Console** tab.

You should see **zero red errors**.

If you see any, paste them here and I'll fix them.

---

## Understanding the Project Structure

```
src/
├── main.jsx              Entry point — mounts React
├── App.jsx               Root component — assembles everything
│
├── styles/
│   └── globals.css       Global CSS, Tailwind setup, keyframes
│
├── data/
│   └── projects.js       All your projects, skills, timeline data
│                         ← EDIT THIS FILE to update your content
│
├── hooks/
│   ├── useLenis.js       Lenis smooth scroll hook
│   └── useCursor.js      Custom cursor hook
│
└── components/
    ├── Loader.jsx         Loading screen
    ├── Cursor.jsx         Custom cursor + mouse glow
    ├── WebGLBackground.jsx Three.js WebGL particle canvas
    ├── ScrollProgress.jsx  Gold progress bar at top
    ├── Navbar.jsx          Fixed top navbar
    ├── Hero.jsx            Hero section
    ├── Marquee.jsx         Scrolling text strip
    ├── About.jsx           About + stats
    ├── Projects.jsx        Projects section
    ├── ProjectCard.jsx     Individual project card + mockup
    ├── Modal.jsx           Project detail modal
    ├── Toolkit.jsx         Skills grid
    ├── Experience.jsx      Timeline section
    ├── Contact.jsx         Contact section
    └── Footer.jsx          Footer
```

---

## Editing Your Personal Info

### Change your name, email, links, social URLs:

Search globally in VS Code — press `Ctrl + Shift + F` (or `Cmd + Shift + F` on Mac).

Search for these and replace with your own:

| Find | Replace with |
|---|---|
| `Pawan Mahto` | Your name |
| `pawanmahto0206@gmail.com` | Your email |
| `github.com/pawanmahto2x` | Your GitHub |
| `stopitpavan` | Your Instagram handle |
| `Full Stack Developer — India` | Your title + location |

---

### Change your project details:

Open **`src/data/projects.js`**

The `PROJECTS` array controls everything about your projects:

```js
{
  id:       0,
  title:    'SalesPulse',          // ← Project name
  category: 'Analytics Platform',  // ← Small label above title
  num:      '01',                  // ← Number badge
  desc:     '...',                 // ← Short card description
  longDesc: '...',                 // ← Full modal description
  features: ['Feature 1', ...],   // ← 4 feature bullets in modal
  stack:    ['React', ...],        // ← Tech stack tags in modal
  tags:     ['React', ...],        // ← Tags shown on card
}
```

Same file — edit `SKILLS`, `TIMELINE` arrays for the Skills and Journey sections.

---

## Useful Commands

```bash
npm run dev      # Start dev server at localhost:5173
npm run build    # Build for production → creates /dist folder
npm run preview  # Preview the production build locally
```

---

## Deploy to Netlify (Free)

### Option A — Drag & Drop (fastest, no GitHub needed)

1. Run:
```bash
npm run build
```

2. A `dist/` folder appears inside your project.

3. Go to → https://app.netlify.com/drop

4. Drag the `dist/` folder onto the page.

5. Wait 10 seconds → you get a live URL like:
```
https://random-name-123.netlify.com
```

6. In Netlify dashboard → Site Settings → Change site name → rename it to something like `pawan-mahto`

Done. Your portfolio is live.

---

### Option B — GitHub + Auto Deploy (recommended)

Every time you push code to GitHub, Netlify automatically rebuilds and deploys.

**Step A — Push to GitHub:**

```bash
# Inside your project folder
git init
git add .
git commit -m "first commit"
```

Create a new repo on → https://github.com/new (name it `portfolio`, keep it public or private, your choice)

Then run (replace YOUR_USERNAME):
```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

**Step B — Connect to Netlify:**

1. Go to → https://app.netlify.com
2. Click **"Add new site"** → **"Import an existing project"**
3. Click **GitHub** → authorize → select your `portfolio` repo
4. Settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**

Done. Every future `git push` auto-deploys.

---

### Option C — Vercel (also free, also great)

1. Go to → https://vercel.com
2. Sign up with GitHub
3. Click **"New Project"** → import your portfolio repo
4. Vercel auto-detects Vite — no config needed
5. Click **Deploy**

---

## Custom Domain (Optional)

Once deployed on Netlify:

1. Buy a domain from → https://namecheap.com (usually $10–15/year)
2. In Netlify → Your site → **Domain settings** → **Add custom domain**
3. Follow the DNS setup instructions
4. Netlify gives you free HTTPS automatically

---

## Troubleshooting

**`npm install` fails:**
Make sure Node.js is properly installed. Run `node --version` — if it shows nothing, reinstall Node.js.

**Port already in use:**
```bash
npm run dev -- --port 3000
```
Then open `http://localhost:3000`

**Styles look broken:**
Hard refresh your browser:
- Windows: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`

**WebGL particles not showing:**
Normal — they're automatically disabled on mobile and low-end devices. Test on desktop.

**`node_modules` missing / npm install errors:**
Delete the `node_modules` folder and `package-lock.json`, then run `npm install` again.

**Changes not reflecting:**
Make sure `npm run dev` is still running in your terminal. If you closed it, run it again.

---

## Quick Reference Card

```
INSTALL ONCE
─────────────────────────────────────
npm install

RUN LOCALLY
─────────────────────────────────────
npm run dev
→ open http://localhost:5173

BUILD FOR DEPLOYMENT
─────────────────────────────────────
npm run build
→ drag dist/ folder to netlify.com/drop

UPDATE CONTENT
─────────────────────────────────────
→ Edit src/data/projects.js
→ Find/replace your name, email, links

PUSH TO GITHUB
─────────────────────────────────────
git add .
git commit -m "your message"
git push
```

---

*Once you've reviewed the site, send feedback and I'll improve it.*
