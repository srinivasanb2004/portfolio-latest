# 🚀 Srinivasan B | Full Stack Developer Portfolio

A modern, responsive, and tech-inspired developer portfolio built with **Next.js** and **Tailwind CSS**. This portfolio showcases my skills, projects, education, and contact information with a clean UI and smooth user experience.

## 🌐 Live Demo

🔗 **Portfolio:** https://srinivasanb.vercel.app/

## ✨ Features

* ⚡ Built with **Next.js App Router**
* 🎨 Modern **Tailwind CSS** UI
* 🌙 Dark tech-themed design
* 📱 Fully responsive for mobile, tablet, and desktop
* 🧭 Smooth scrolling single-page navigation
* 🖼️ Optimized images using `next/image`
* 💼 Projects showcase section
* 🛠️ Skills section with technology icons
* 📄 Downloadable resume (CV)
* 📬 Contact form with API route
* 🔗 GitHub, LinkedIn, and WhatsApp social links
* 🦶 Professional footer section

---

## 🛠️ Tech Stack

### Frontend

* **Next.js 15**
* **React**
* **Tailwind CSS**
* **JavaScript**

### Backend / API

* **Next.js API Routes**

### Tools

* **Git**
* **GitHub**
* **Vercel**

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── api/
│   │   └── contact/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── SkillCard.js
│   └── sections/
│       ├── HeroSection.js
│       ├── AboutSection.js
│       ├── SkillsSection.js
│       ├── ProjectsSection.js
│       └── ContactSection.js
│
public/
├── profile.jpg
└── Srinivasan_B_Resume.pdf
```

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/srinivasanb2004/portfolio-latest.git
```

### 2️⃣ Navigate to the project folder

```bash
cd portfolio-latest
```

### 3️⃣ Install dependencies

```bash
npm install
```

### 4️⃣ Start the development server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## 🌍 Deployment

Run `npm ci` on a fresh checkout and `npm run verify` before release. This runs ESLint, builds the app and starts a temporary production server on loopback. To repeat the checks on an existing build, run `npm run test:production`. Neither command applies migrations or sends email.

The checks cover the homepage, recruiter view, local links, résumé, metadata, share card, 404 recovery and invalid contact requests. They count gzip-compressed JavaScript and CSS referenced in each page's initial HTML. Review the budgets in `scripts/check-production.mjs` when the UI changes. For real device performance, check Speed Insights after release.

1. Keep environment files private. Set `DATABASE_URL` and `PORTFOLIO_OWNER_KEY` (64 hexadecimal characters) in Vercel Production. Confirm the target database and review pending migrations. The production build command in `vercel.json` automatically runs Prisma migrate deploy after building. Preview builds skip this step.
2. For contact delivery, set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (a verified sender) and `CONTACT_TO_EMAIL` (your inbox). Without a sender override the app uses the Resend test sender. Test delivery to your inbox before sharing the link.
3. Check the canonical domain in `lib/site.ts`. On a preview, check the mobile menu, theme, project links, résumé, keyboard navigation and SB.AI. See below for optional AI settings.

---

## 📌 Featured Projects

* **TripAdvisor Clone** – Travel discovery app with hotel search and reviews.
* **Nostro E-Commerce Clothing App** – Responsive online clothing store.
* **Udemy Clone** – Online learning platform UI.
* **Student Management System** – CRUD application with authentication.
* **Weather Forecast App** – Live weather information using API.

---

## 👨‍💻 About Me

I am **Srinivasan B**, a passionate **Full Stack Developer** interested in building modern web applications using **React, Next.js, Node.js, Express.js, and MongoDB**.

* 🎓 B.Sc. Information Technology (2024)
* 💻 MERN Stack Developer
* 🌱 Currently learning advanced Next.js and TypeScript

---

## ⭐ Support

If you like this project, please consider giving it a **⭐ star** on GitHub.

### Made with ❤️ using Next.js & Tailwind CSS

## Portfolio 3.0 development

Open `/v3-preview` to run a simulated request through a featured project. The gallery, architecture studies and career sections share their records in `lib/portfolio.ts`.

The SB intro plays once per tab. Press Escape or choose Skip intro to dismiss it. A direct link to a section or a reduced-motion preference bypasses the intro. Drag the core or focus it and use the arrow keys to rotate it. Home resets the view. The layer buttons also update the request flow. Without WebGL 2, the layer controls remain available alongside a static diagram.

The preview loads Geist and Geist Mono locally from the pinned Next.js package. When upgrading Next.js, check the font paths in `app/v3-preview/layout.tsx` and run a production build.

The single-owner workspace is at `/workspace`, with a read-only content inventory at `/admin`. Sign in using the 64-character hexadecimal key configured as `PORTFOLIO_OWNER_KEY` in the local ignored `.env.local` file. For another environment, generate a fresh 32-byte random key with a password manager and set it in the host’s server-side environment settings. Restart the server after changing the key. Sessions expire after one hour. Rotating the key invalidates existing sessions.

### SB.AI

Use the SB.AI button on the home page or any preview page. The default search runs against public portfolio records in `lib/portfolio.ts` and curated passages in `lib/assistant/knowledge.ts`. Review the résumé passages when replacing the public PDF. A follow-up can carry one source ID. The server receives the current question and that optional ID.

To enable generated answers, configure `OPENAI_API_KEY` and `SB_AI_MODEL` on the server with a model compatible with the Responses API. This sends questions and retrieved public passages to OpenAI. The app limits generation to 20 requests per minute per running instance and falls back to local search when the provider is unavailable.

For optional semantic retrieval, configure `DATABASE_URL` for PostgreSQL with pgvector and apply `prisma/assistant.sql` once. Set `SB_AI_PGVECTOR=true` with the provider settings, restart, then use **Rebuild search index** in `/admin`. Rebuild after changing public content. The search ignores embeddings from earlier catalog revisions. The database stores source IDs, content revisions and embeddings.

## Draft revisions on Vercel

The owner editor at `/admin/school` uses PostgreSQL on Vercel. Configure `DATABASE_URL` and the existing 64-character hexadecimal `PORTFOLIO_OWNER_KEY` in the intended Vercel environment. Use separate databases for Preview and Production if their drafts should be independent. Apply the checked-in migration with `npx prisma migrate deploy` against that environment before releasing the app. This adds the SchoolDraftRevision table. The standard npm build regenerates Prisma Client.

Local development defaults to private revision files. Set `PORTFOLIO_DRAFT_STORAGE=postgres` to exercise the database backend locally. Existing local files stay on the development machine. Restoring any revision appends a private draft. The public case study is still sourced from the portfolio catalog.
