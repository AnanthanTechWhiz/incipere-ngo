# Deploying to GitHub Pages

This project is a Create React App (CRA) site and is fully compatible with GitHub Pages.
The routing uses **HashRouter** (URLs look like `…/#/about`) so deep-links and refreshes
work without any special server rewrites.

---

## 1. One-time setup

### a. Create a GitHub repo
Create a repo, e.g. `incipere-ngo`, and push the contents of the `incipere-ngo` folder
to it (the folder containing `package.json`).

```bash
cd incipere-ngo
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/incipere-ngo.git
git push -u origin main
```

### b. Update the `homepage` field
Open `package.json` and replace `YOUR_GITHUB_USERNAME` with your actual GitHub
username (and the repo name if you used something other than `incipere-ngo`):

```json
"homepage": "https://YOUR_GITHUB_USERNAME.github.io/incipere-ngo"
```

> **User/org site?** If your repo name is literally `<username>.github.io`, the
> homepage should be `https://<username>.github.io` (no extra path).

### c. Install dependencies
`gh-pages` is already declared in `devDependencies`. If you cloned fresh, just run:

```bash
npm install
```

---

## 2. Deploy

From the `incipere-ngo` folder:

```bash
npm run deploy
```

What this does:

1. `predeploy` runs `npm run build` and creates an optimised `build/` folder.
2. `deploy` pushes that `build/` folder to a `gh-pages` branch on your GitHub repo.

Wait ~30–60 seconds, then your site is live at the `homepage` URL above.

---

## 3. Enable Pages in GitHub (only the first time)

1. Go to your repo → **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Pick the **`gh-pages`** branch and the **`/ (root)`** folder.
4. Save. GitHub will give you the public URL (it matches your `homepage`).

---

## 4. Re-deploying after changes

Just commit your code to `main` and run again:

```bash
npm run deploy
```

That's it. The `gh-pages` branch is updated automatically — no manual build/upload
steps needed.

---

## Notes

- Because we use `HashRouter`, the URLs include `/#/` — that's intentional and the
  reason this works on GitHub Pages out of the box (no 404 on refresh / deep link).
- Static assets like images from `public/` and the inline SVG logo work without any
  extra config.
- The Tamil / English language preference is stored in the browser's
  `localStorage`, so switching languages persists across page reloads on the
  deployed site as well.
