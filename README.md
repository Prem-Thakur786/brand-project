# PremAutoX — Personal Portfolio Website

> **Full-Stack Developer | Web Apps & Automation Solutions**

A modern, dark-themed personal portfolio website built with React, Vite, and Tailwind CSS. Features smooth navigation, a fully responsive layout, and a professional developer brand identity.

---

## 🌐 Live Pages

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero, Services, Skills, Projects, CTA |
| `/about` | About | Story, Values, Timeline |
| `/contact` | Contact | Contact form + social links |
| `/github` | GitHub | Live GitHub profile via API |
| `/user/:userid` | User | Dynamic user profile page |
| `*` | 404 | Not Found page |

---

## 🚀 Tech Stack

- **React 18** — UI library
- **React Router v6** — Client-side routing with loaders
- **Vite** — Lightning-fast dev server & build tool
- **Tailwind CSS** — Utility-first styling
- **Google Fonts (Inter)** — Typography
- **GitHub REST API** — Live profile data on `/github`

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Header/        # Sticky nav with mobile hamburger menu
│   ├── Footer/        # Brand, nav links, social icons
│   ├── Home/          # Hero · Services · Skills · Projects · CTA
│   ├── About/         # Story · Values · Timeline
│   ├── Contact/       # Contact form + info panel
│   ├── Github/        # GitHub profile card (API loader)
│   ├── User/          # Dynamic user profile (/user/:userid)
│   └── NotFound/      # 404 page
├── Layout.jsx         # Shared Header + Outlet + Footer wrapper
├── main.jsx           # Router config & route definitions
├── index.css          # Tailwind + custom utilities (glass, glow, gradient-text)
└── App.jsx
public/
└── favicon.svg        # Custom PremAutoX branded favicon
index.html             # Meta tags, title, favicon
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `slate-950` |
| Surface | `white/5` (glass morphism) |
| Primary | `blue-600` / `blue-400` |
| Accent | `cyan-400` |
| Text | `white` / `slate-300` / `slate-400` |
| Font | Inter (Google Fonts) |

**Custom CSS utilities** (defined in `index.css`):
- `.glass` — frosted glass card effect
- `.glow` — blue ambient glow shadow
- `.gradient-text` — blue→cyan gradient text

---

## 🔗 Social Media

| Platform | Link |
|---|---|
| 🌐 Facebook | [facebook.com/PremAutoX](https://www.facebook.com/PremAutoX/) |
| 💻 GitHub | [github.com/PremAutoX](https://github.com/PremAutoX) |
| 💼 LinkedIn | [linkedin.com/in/PremAutoX](https://www.linkedin.com/in/PremAutoX) |
| 🐦 Twitter / X | [twitter.com/PremAutoX](https://twitter.com/PremAutoX) |
| 📸 Instagram | [instagram.com/PremAutoX](https://www.instagram.com/PremAutoX) |

---

## ⚙️ Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# Clone the repo
git clone https://github.com/PremAutoX/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder — ready to deploy on Vercel, Netlify, or any static host.

### Preview Production Build

```bash
npm run preview
```

---

## 📦 Key Features

- ✅ Fully responsive — mobile, tablet, desktop
- ✅ Dark theme with glass morphism UI
- ✅ Sticky header with scroll blur effect
- ✅ Mobile hamburger menu
- ✅ Active nav link indicator
- ✅ Contact form with success state
- ✅ Live GitHub profile data via API loader
- ✅ Dynamic user routes (`/user/:userid`)
- ✅ Custom SVG favicon
- ✅ SEO meta tags
- ✅ Smooth scrolling & custom scrollbar
- ✅ 404 Not Found page

---

## 📄 License

MIT © 2024 [PremAutoX](https://www.facebook.com/PremAutoX/)
