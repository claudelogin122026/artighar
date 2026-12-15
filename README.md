# ArtiGhar · आरती घर

Live aarti, darshan, stories and puja from India's temples.
Website built with **Astro**, with a no-code admin (**Decap CMS**) at `/admin`.

Your team adds temples, aarti timings, live streams, stories and pujas in the admin.
Each save is stored in this GitHub repository, and the site rebuilds automatically.

---

## 1. Put the code on GitHub

**Easiest, in the browser**
1. Go to github.com → **New repository** → name it `artighar` → Create.
2. Click **uploading an existing file**, drag in everything from this folder (not `node_modules`), and **Commit changes**.

**Or with git**
```bash
git remote add origin https://github.com/claudelogin122026/artighar.git
git push -u origin main
```

## 2. Put the site online (Netlify, free plan to start)
1. netlify.com → **Add new site → Import an existing project → GitHub** → pick `artighar`.
2. The build settings come from `netlify.toml`, so click **Deploy**.
3. **Domain management** → add `artighar.com` and follow Netlify's DNS steps.

## 3. Sign in to the admin
The admin is **Sveltia CMS** (works with the same settings as Decap CMS).

1. On GitHub: **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   - Repository access: **Only select repositories → artighar**
   - Permissions: **Contents → Read and write**
   - Expiry: your choice (e.g. 1 year). Copy the token.
2. Open `https://artighar.com/admin/`, choose **Sign in with Token**, and paste it.
   The token stays in that browser only. Each editor makes their own token.

## 4. Using the admin
| Section | What you do there |
| --- | --- |
| Temples | Add a temple, its YouTube live stream, aarti timings (24-hour, India time), festivals, photos |
| Stories & Katha | Write temple stories, vrat kathas and festival stories in English and Hindi |
| Pujas | Add pujas with price; bookings go to WhatsApp for now |
| Homepage & settings | Story of the day, mantra, featured puja, WhatsApp number |
| Info pages | About, Contact, Privacy, Refund policy |

Saving an entry commits it to GitHub, and Netlify rebuilds the site in about a minute.

**Live streams:** use only official temple channels, and confirm the temple allows embedding.
For a 24x7 channel, paste its **channel ID** (starts with `UC`). For a single live video, paste the **video ID**.

## 5. Before launch: replace the placeholders
- Aarti timings in the sample temples are **examples**. Confirm each with the temple.
- `[PRICE]` on pujas, contact details, and the Privacy and Refund policy pages.
- Add the WhatsApp number in **Homepage & settings**.
- Add temple photos (use your own or licensed photos).

## Working on your computer (for a developer)
```bash
npm install
npm run dev          # site at http://localhost:4321
npm run build        # production build into dist/
```

## Where things are
```
src/content/temples/   one file per temple (also editable in the admin)
src/content/stories/   stories and kathas
src/content/pujas/     pujas
src/content/pages/     about, contact, privacy, refund policy
src/data/home.json     homepage settings
src/pages/             page templates
src/styles/global.css  colours and styles (Ganga Prabhat palette)
public/admin/          the admin panel
public/scripts/        live / upcoming aarti status (India time)
```
