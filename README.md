# OnlyFounders PWA

A premium hackathon management Progressive Web App built with Next.js 16. Features a luxurious dark theme with gold accents, role-based access control, and comprehensive management tools for students, admins, and super admins.

![OnlyFounders](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?style=flat-square&logo=tailwind-css)

## ✨ Features

### 🎓 Student Portal
- **Dashboard** - Premium membership card, live countdown, alerts, schedule, and tasks
- **Team Management** - Create or join teams with access codes
- **Submission** - Submit pitch decks with Google Drive link validation
- **Real-time Alerts** - Notifications with read/unread tracking

### 👔 Admin Portal
- **Dashboard** - College overview with smoke background effects
- **Submissions** - Review team submissions with status management
- **Settings** - Deadline configuration with toggle controls

### 🏛️ Super Admin Portal
- **Dashboard** - Platform-wide statistics and quick actions
- **College Management** - Add, edit, and manage participating colleges
- **Admin Management** - Assign and manage college admins
- **Onboarding** - Create new colleges with initial admin setup

## 🎨 Design System

### Colors
- **Primary**: `#FFD700` (Gold)
- **Background**: `#0A0A0A` (Jet Black)
- **Surface**: `#121212` (Dark Surface)
- **Border**: `#262626` (Subtle Border)

### Typography
- **Display**: Playfair Display (Serif)
- **Body**: Inter (Sans-serif)

### Effects
- Smoke background textures
- Glass panel components
- Gold gradient accents
- Hover animations and glow effects

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/mithilgirish/onlyfounders-pwa.git
cd onlyfounders-pwa

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
app/
├── page.tsx              # Landing page
├── auth/
│   ├── login/           # Login page
│   └── register/        # Registration page
├── dashboard/           # Student dashboard
├── team/               # Create/Join team
├── submission/         # Pitch submission
├── admin/
│   ├── dashboard/      # Admin dashboard
│   ├── submissions/    # Review submissions
│   └── settings/       # Deadline settings
├── super-admin/
│   ├── dashboard/      # Super admin dashboard
│   ├── colleges/       # College management
│   └── colleges/create/# Onboard new colleges
└── components/
    ├── StudentBottomNav.tsx
    ├── AdminBottomNav.tsx
    └── SuperAdminBottomNav.tsx
```

## 🔐 Role-Based Access

| Role | Access |
|------|--------|
| Student | Dashboard, Team, Submission |
| Admin | Admin Dashboard, Submissions, Settings |
| Super Admin | All colleges, Platform management |

## 📱 Bottom Navigation

Each role has a dedicated bottom navigation:

- **Student**: Home → Team → Submit
- **Admin**: Dashboard → Submissions → Settings
- **Super Admin**: Dashboard → Colleges → Onboard → Access

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, Inter)
