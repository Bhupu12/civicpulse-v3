# 🏙️ CivicPulse — Hyper-Local Democracy App

> A Progressive Web App (PWA) that connects residents directly to their local council. Report issues, vote as a community, and automatically trigger formal council reports at 50 votes.

## 🌐 Live Demo
👉 **[Open the App](https://YOUR-USERNAME.github.io/civicpulse)**

---

## 📱 Install on your device
| Device | Instructions |
|--------|-------------|
| **Android** | Open in Chrome → install banner appears automatically |
| **iPhone/iPad** | Open in Safari → Share button → Add to Home Screen |
| **Desktop** | Open in Chrome/Edge → click ⊕ icon in address bar |

---

## ✨ Features

- **📸 Report issues** — Snap a photo, geotag it, categorise with AI
- **🗳️ Community voting** — Vote up issues you care about
- **🏛️ Auto council reports** — Reaches 50 votes → formal email sent automatically
- **🗺️ Live map** — All issues plotted on a real interactive dark map (Leaflet + OpenStreetMap)
- **📊 Council dashboard** — Track reports sent and resolved
- **🔐 Auth system** — Sign in / create account / browse as guest
- **📲 Installable PWA** — Works on mobile, desktop, offline
- **🌙 Dark theme** — Space Grotesk font, orange accent design

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Maps | Leaflet.js + CartoDB Dark Matter tiles (free, no API key) |
| Database | Supabase (PostgreSQL + Realtime) |
| Auth | Supabase Auth |
| File Storage | Supabase Storage |
| Email | SendGrid (auto council reports) |
| Hosting | GitHub Pages / Netlify |
| PWA | Web App Manifest + Service Worker |
| Fonts | Space Grotesk + Space Mono (Google Fonts) |

---

## 🚀 Run Locally

### Option 1 — Python (no install needed)
```bash
cd civicpulse-v3
python3 -m http.server 8080
```
Open: http://localhost:8080

### Option 2 — VS Code
Install the **Live Server** extension → right-click `index.html` → Open with Live Server

### Option 3 — Node.js
```bash
npx serve civicpulse-v3
```

---

## ⚙️ Configuration (Optional — for real backend)

Open `config.js` and add your API keys:

```javascript
const CONFIG = {
  SUPABASE_URL:      "https://YOUR_PROJECT.supabase.co",
  SUPABASE_ANON_KEY: "your-anon-key",
  GOOGLE_MAPS_KEY:   "your-maps-key",   // optional
  VOTE_THRESHOLD:    50,
  DEFAULT_CITY:      "Your City",
};
```

Without keys, the app runs with demo data automatically — no setup needed.

---

## 📁 Project Structure

```
civicpulse-v3/
├── index.html      ← Landing page (login / signup / guest)
├── app.html        ← Main app (feed, map, report, council)
├── config.js       ← API keys configuration
├── manifest.json   ← PWA manifest (makes it installable)
├── sw.js           ← Service worker (offline support)
├── offline.html    ← Offline fallback page
├── start.html      ← Phone access & install guide
└── icons/          ← App icons (all sizes for all devices)
```

---

## 🏗️ How the 50-vote system works

```
User snaps photo → Submits report → Appears in community feed
         ↓
Other residents vote → Vote count climbs
         ↓
Reaches 50 votes → Supabase Edge Function triggers
         ↓
SendGrid sends formal HTML email to council automatically
         ↓
Issue marked "Sent to Council" in the app
```

---

## 📊 Database Schema (Supabase)

- **issues** — title, category, lat/lng, photo_url, vote_count, status
- **votes** — issue_id + user_id (unique constraint = one vote per user)
- **profiles** — user display names
- **council_notifications** — log of all emails sent

Full SQL schema in `sql/schema.sql`

---

## 👨‍💻 Author

Built as part of a web development assignment demonstrating PWA architecture, real-time databases, geolocation, and community-driven civic technology.

---

## 📄 Licence

MIT — free to use, modify, and distribute.
