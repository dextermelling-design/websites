# websites

Collection of website projects, auto-deployed with **Netlify** from GitHub.

## How the pipeline works

```
You + Grok edit files
        ↓
  git commit + git push  →  GitHub (dextermelling-design/websites)
        ↓
  Netlify detects the push
        ↓
  Live site updates (usually under a minute)
```

## Local files

| File | Role |
|------|------|
| `index.html` | Page structure |
| `styles.css` | Layout and theme |
| `script.js` | Click + clock demo |
| `netlify.toml` | Netlify publish settings |

## Preview on your PC

Double-click `index.html`, or:

```powershell
start C:\Users\dexte\websites\index.html
```

## Connect Netlify (one-time setup)

1. Open [https://app.netlify.com](https://app.netlify.com) and sign up / log in (**Sign up with GitHub** is easiest).
2. Click **Add new site** → **Import an existing project**.
3. Choose **GitHub** and authorize Netlify if asked.
4. Select the repo **`dextermelling-design/websites`**.
5. Build settings (should match `netlify.toml`):
   - **Branch:** `main`
   - **Build command:** *(leave empty)*
   - **Publish directory:** `.` (or leave as repo root)
6. Click **Deploy site**.

Netlify gives you a URL like `https://random-name-123.netlify.app`.  
You can rename it under **Site configuration → Domain management**.

After that: every `git push` to `main` redeploys automatically.

## Day-to-day workflow

```powershell
cd C:\Users\dexte\websites
# edit files...
git add .
git commit -m "Describe your change"
git push
```

Then open your Netlify URL — the site should update shortly.

## Repo

https://github.com/dextermelling-design/websites
