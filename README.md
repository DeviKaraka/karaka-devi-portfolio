# Karaka Devi — Portfolio Website

A modern, responsive, ATS-friendly, dark-themed portfolio built with **Next.js 15, TypeScript, Tailwind CSS, and Framer Motion**. Content is generated entirely from `Karaka_Devi_-_Resume.pdf` and organized into a single-page, section-based layout with glassmorphism UI, smooth animations, and an EmailJS-powered contact form.

## ✨ What's inside

- **Hero** — name, role, typing effect, summary, resume download, social icons
- **About** — bio, career objective, education summary, interests, strengths
- **Skills** — 9 categorized skill groups with animated progress bars
- **Experience** — timeline of the Technical Hub Pvt. Ltd. internship
- **Projects** — ExamVault, Student Fee Tracker, Newsletter Distribution System (with search + tech filtering)
- **Certifications** — 6 certification cards (Microsoft, Google Cloud, Oracle, Cisco)
- **Achievements** — HackerRank / CodeChef / LeetCode milestones
- **Education** — B.Tech + Intermediate timeline
- **Coding Profiles** — GitHub, LeetCode, CodeChef, HackerRank cards
- **Resume** — embedded PDF viewer + download button
- **Contact** — EmailJS-integrated form (Name, Email, Subject, Message)
- **Footer** — quick links, socials, back-to-top

Extras: loading screen, scroll progress bar, cursor glow, animated gradient blobs/particles, dark/light toggle, sticky navbar with active-section highlighting, mobile nav drawer, SEO metadata + Open Graph tags + sitemap + robots.txt.

---

## 📁 Folder structure

```
portfolio/
├── public/
│   ├── Karaka_Devi_Resume.pdf     # resume file used by download buttons & PDF viewer
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx             # root layout, fonts, SEO metadata
│   │   ├── page.tsx                # assembles all sections
│   │   ├── globals.css             # design tokens, glassmorphism, animations
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/                 # one component per section + shared UI
│   ├── context/ThemeContext.tsx    # dark/light mode
│   ├── data/resumeData.ts          # ⭐ single source of truth — all resume content
│   └── lib/utils.ts
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

**To update any content** (skills, projects, experience, etc.), edit `src/data/resumeData.ts` — every section reads from it, so the whole site stays in sync automatically.

---

## 🚀 Local setup

1. **Install dependencies** (Node.js 18.18+ or 20+ recommended):
   ```bash
   npm install
   ```

2. **Configure the contact form (optional but recommended):**
   - Create a free account at [emailjs.com](https://www.emailjs.com)
   - Add an Email Service (e.g. Gmail) → copy the **Service ID**
   - Create an Email Template with variables `{{name}}`, `{{email}}`, `{{subject}}`, `{{message}}` → copy the **Template ID**
   - Go to Account → General → copy your **Public Key**
   - Copy `.env.local.example` to `.env.local` and fill in the three values:
     ```bash
     cp .env.local.example .env.local
     ```
   - Without this, the form will show a friendly error and point visitors to your email directly — the site still works fine.

3. **Run the dev server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```

---

## 🔧 Things to personalize before you publish

Search the codebase for these placeholders and swap in your real details:

| Item | Location | Placeholder |
|---|---|---|
| LeetCode / CodeChef / HackerRank URLs | `src/data/resumeData.ts` → `personal`, `codingProfiles` | Inferred from GitHub handle — confirm/replace |
| Project GitHub repo links | `src/data/resumeData.ts` → `projects[].github` | Points to profile root — link to the specific repo |
| Live demo links | `src/data/resumeData.ts` → `projects[].demo` | `null` — add a URL to show a "Live Demo" button |
| Certification verification links | `src/data/resumeData.ts` → `certifications[].link` | `null` — add Credly/Microsoft Learn links if available |
| Project screenshots | `src/components/Projects.tsx` | Gradient placeholder — swap in real screenshots via `next/image` |
| Open Graph image | `public/og-image.png` | Not included — add a 1200×630 image |
| Favicon | `public/favicon.svg` | Simple placeholder — replace with a branded icon/ico |
| Site URL | `src/app/layout.tsx`, `sitemap.ts`, `robots.ts` | Update `siteUrl` after you know your Vercel domain |

---

## ☁️ Deploying to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected).
4. Add the three EmailJS environment variables under **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
5. Click **Deploy**.
6. Once live, update `siteUrl` in `src/app/layout.tsx`, `src/app/sitemap.ts`, and `src/app/robots.ts` to your real Vercel/custom domain, then redeploy.

---

## ♿ Accessibility & performance notes

- Semantic landmarks (`header`, `main`, `nav`, `footer`), a skip-to-content link, and visible focus states are built in.
- `prefers-reduced-motion` is respected — animations shorten automatically for users who request it.
- All interactive elements have `aria-label`s where their purpose isn't obvious from text alone.
- Fonts are loaded via `next/font` (self-hosted, no layout shift). Images should use `next/image` once you add real screenshots, for automatic optimization and lazy loading.
- Run `npx lighthouse http://localhost:3000 --view` after `npm run build && npm run start` to audit locally.

---

## 🛠️ Tech stack

Next.js 15 (App Router) · React 18 · TypeScript · Tailwind CSS · Framer Motion · Lucide Icons · EmailJS · deployed on Vercel.
