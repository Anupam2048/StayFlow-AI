# 🏨 StayFlow AI — Hotel Operations Management System

**StayFlow AI** is a modern, role-based hotel operations platform built to streamline day-to-day hotel management — from front-desk reception to admin oversight and owner analytics.

---

## ✨ Features

| Role | Capabilities |
|---|---|
| **Reception** | Check-in/out management, room status, guest requests |
| **Admin** | Staff management, complaint resolution, system settings |
| **Owner** | Performance analytics, hotel-wide overview |
| **All Roles** | Task management, shift checklists, complaints tracking, performance cards |

### Core Modules
- 🏠 **Reception Dashboard** — Live room status, guest management
- ✅ **Task Management** — Assign, track, and complete operational tasks
- 📋 **Shift Checklists** — Modal-driven shift start/end checklists
- 📢 **Complaints** — Submit and resolve guest complaints
- 📊 **Performance** — Staff and hotel-level performance cards
- 👤 **Profile** — User profile management
- ⚙️ **Admin Settings** — System-wide configuration
- 🔁 **Hotel Switcher** — Manage multiple hotel properties

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 14](https://nextjs.org/) (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS + Radix UI |
| **Database** | [Supabase](https://supabase.com/) (PostgreSQL) |
| **Auth** | Supabase Auth (JWT + SSR cookies) |
| **State** | Zustand |
| **Icons** | Lucide React |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com/) project

### 1. Clone the repository
```bash
git clone https://github.com/Anupam2048/StayFlow-AI.git
cd StayFlow-AI
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Set up the database

Run the SQL schema in your Supabase SQL editor:
```bash
# Find the schema at:
supabase/schema.sql
```

### 5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
StayFlow-AI/
├── app/
│   ├── admin/          # Admin dashboard & settings
│   ├── complaints/     # Complaints management
│   ├── login/          # Authentication
│   ├── owner/          # Owner analytics
│   ├── performance/    # Performance metrics
│   ├── profile/        # User profile
│   ├── reception/      # Reception dashboard
│   └── tasks/          # Task management
├── components/
│   ├── ui/             # Base UI components (Radix)
│   ├── app-shell.tsx   # Main layout shell
│   ├── task-card.tsx   # Task display component
│   ├── room-card.tsx   # Room status card
│   ├── performance-card.tsx
│   ├── shift-checklist-modal.tsx
│   └── status-badge.tsx
├── lib/
│   └── supabase/       # Supabase client (browser + server)
├── supabase/
│   └── schema.sql      # Database schema
├── types/              # TypeScript types
└── middleware.ts       # Auth route protection
```

---

## 🔐 Authentication & Authorization

All routes are protected by `middleware.ts` using Supabase SSR authentication:
- Unauthenticated users are redirected to `/login`
- After login, users are directed to `/reception` by default
- Role-based access is enforced per dashboard segment

---

## 🏗️ Build for Production

```bash
npm run build
npm run start
```

---

## 📄 License

This project is private and proprietary.

---

> Built with ❤️ using Next.js 14 and Supabase
