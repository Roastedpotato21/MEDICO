# 🚑 MEDICO - AI-Powered Emergency Response Platform

[![React](https://img.shields.io/badge/React-18-blue?style=flat&logo=react)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?style=flat&logo=typescript)](https://typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5.4-green?style=flat&logo=vite)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-cyan?style=flat&logo=tailwind)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20+JS-orange?style=flat&logo=supabase)](https://supabase.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn--ui-0.9-slate?style=flat&logo=shadcn)](https://ui.shadcn.com)

**MEDICO** is a full-stack emergency medical response platform built for rapid deployment. Features **AI triage**, **real-time tracking**, **smart dispatch**, and **first-aid guidance**. Works in **demo mode** out-of-the-box, connects to **Supabase** for live data.

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🚨 **SOS Emergency** | One-tap SOS with AI severity classification & location |
| 🏥 **Hospitals** | Nearest hospitals by GPS with beds/phone/nav |
| 🚚 **Live Tracking** | Real-time ambulance positions & ETA on map |
| 👥 **Volunteers** | Register/see available first responders |
| 🩹 **First Aid** | Step-by-step guides |
| 👨‍💼 **Driver Panel** | Ambulance drivers accept/dispatch jobs |
| 📊 **Admin Dashboard** | Overview stats (future auth) |
| 🤖 **AI Triage** | Classifies urgency (High/Medium/Low) from symptoms |

## 🚀 Quick Start (2 min)

```bash
# Clone & Install
git clone <repo> medico
cd medico
npm install

# Dev Server (demo mode)
npm run dev
# http://localhost:8080 🚀
```

**Prod Build**:
```bash
npm run build  # dist/ folder
npm run preview
```

## 📱 Demo
- **Live**: http://localhost:8080 (open now!)
- **Hero**: Pulsing SOS button → AI form → mock dispatch.
- **Pages**: `/hospitals`, `/tracking`, `/volunteers`, `/first-aid`.

<details>
<summary>Screenshot (add your own)</summary>
![MEDICO Hero](hero.png)
</details>

## 🔧 Supabase Backend Setup

### 1. Create Project
- [supabase.com](https://supabase.com) → New Project.

### 2. Env Vars
Create `.env`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```
(Restart dev server after.)

### 3. Database Schema (SQL Editor)
Run **in exact order**:
```
supabase/01_extensions_and_types.sql
supabase/02_tables.sql  # profiles, ambulances, hospitals, emergency_requests, volunteers
supabase/03_indexes_and_functions.sql
supabase/04_triggers.sql
supabase/05_rls_policies.sql  # Public read/insert
supabase/06_seed_data.sql  # Demo ambulances/hospitals/volunteers
```

**Tables Overview**:
| Table | Purpose |
|-------|---------|
| `emergency_requests` | SOS calls w/ location/severity/status |
| `ambulances` | Live positions/drivers |
| `hospitals` | Beds/phone/address |
| `volunteers` | Nearby helpers |

### Demo Mode
No Supabase? App uses mock data automatically.

## 📂 Project Structure

```
medico/
├── src/
│   ├── pages/     # Index, Hospitals, Tracking, Volunteers...
│   ├── components/ui/  # shadcn Button/Card/Dialog...
│   ├── hooks/     # use-medico-data.ts (Tanstack Query)
│   └── lib/       # supabase.ts, utils.ts
├── supabase/      # Postgres schema + seeds
├── public/        # favicon, robots.txt
├── .gitignore     # Freshly added
├── TODO.md        # Tasks
└── package.json   # React Query v5, Supabase JS v2, Lucide, Sonner
```

## 🧪 Testing

```bash
npm test     # Vitest
npm run test:watch
```

## 🎨 UI & Performance
- **shadcn/ui** + **Tailwind v3** + **class-variance-authority**.
- **Vite SWC**: 700ms hot reload.
- **Optimized**: Tanstack Query caching, geolocation hooks.

## 🚀 Deployment

1. **Frontend**:
   - Netlify/Vercel: `npm run build` → `dist/`.
   - Set env vars.

2. **Backend**: Supabase hosted.

## 📈 Roadmap
- [ ] Auth (drivers/admins)
- [ ] Push notifications
- [ ] Mobile PWA
- [ ] Voice AI triage
- [ ] ML ambulance ETA

## 🤝 Contributing
1. Fork & PR.
2. `npm run lint`.
3. Update tests.

## 📄 License
MIT

---

⭐ **Star if useful!** Questions? Open issue.
">
</xai:function_call > 

<xai:function_call name="read_file">
<parameter name="path">c:/Users/sindh/OneDrive/Desktop/MEDICO/TODO.md
