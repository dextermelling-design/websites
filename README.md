# websites

One independent website (Option A: **one folder + one GitHub repo + one Netlify site**).

**Live:** https://merry-quokka-ce22aa.netlify.app/

Other websites will be separate folders/repos/Netlify sites — not subfolders of this project.

## Pipeline

```
Edit files here
        ↓
  git commit + git push  →  GitHub (dextermelling-design/websites)
        ↓
  Netlify auto-deploys
        ↓
  https://merry-quokka-ce22aa.netlify.app/
```

## Local files

| File | Role |
|------|------|
| `index.html` | Page structure |
| `styles.css` | Layout and theme |
| `script.js` | Click + clock demo |
| `netlify.toml` | Netlify publish settings |

## Preview on your PC

```powershell
start C:\Users\dexte\websites\index.html
```

## Day-to-day

```powershell
cd C:\Users\dexte\websites
# edit files...
git add .
git commit -m "Describe your change"
git push
```

## Starting a *new* website (Option A checklist)

1. New folder under `C:\Users\dexte\` (e.g. `bakery-site`)
2. Build the site files there
3. New GitHub repo + push
4. Netlify → **Add new site** → import that repo
5. Build command empty, publish directory `.`
6. New live URL — only that site updates on its pushes

## Repo

https://github.com/dextermelling-design/websites
