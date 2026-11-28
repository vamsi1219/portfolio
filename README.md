# Vamsi Koduri — Full Stack Developer Portfolio

A modern, responsive, frontend-only developer portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Technology Stack

- **Framework:** React.js 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Routing:** React Router DOM
- **Icons:** Lucide React & React Icons
- **SEO:** React Helmet Async, semantic HTML5, `robots.txt`, and `sitemap.xml`

## Installation & Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Project Structure

```text
src/
  components/
    About/
    Contact/
    Experience/
    Footer/
    GitHub/
    Hero/
    Navbar/
    Projects/
    Skills/
    common/
  data/
    experience.ts
    github.ts
    profile.ts
    projects.ts
    skills.ts
  hooks/
    useActiveSection.ts
    useScrollProgress.ts
  pages/
    Home/
    ProjectDetails/
  services/
    github.ts
  types/
    index.ts
```

## Customization Guide

### 1. Update Personal Information, Email, GitHub & LinkedIn

Edit `src/data/profile.ts`:

- Update `contact.email` and set `contact.isEmailConfigured: true`
- Update `contact.githubUrl` and `contact.githubUsername` (setting `githubUsername` also enables live public repository loading in the GitHub Showcase)
- Update `contact.linkedinUrl`
- Update `seo.siteUrl` with your deployed domain (and update `public/sitemap.xml` and `public/robots.txt`)

### 2. Add Your Resume PDF

1. Place your PDF file at `public/resume/Vamsi_Koduri_Resume.pdf`
2. Open `src/data/profile.ts` and set `resume.isConfigured: true`

### 3. Update Experience Details

Edit `src/data/experience.ts` to replace the editable company name, dates, location, and technical achievements with your actual employment details, and set `isPlaceholder: false`.

### 4. Add Project Screenshots & Links

Edit `src/data/projects.ts`:

- Place screenshot images inside `public/images/` (or import from `src/assets/images/`)
- Set `imageUrl` on any screenshot object in `projectsData`
- Fill in `githubUrl` and `liveDemoUrl` for each project
- Customize the **Homider** project entry with your overview, problem statement, solution, features, and tech stack

## Deployment

This is a static frontend application (`dist/` after `npm run build`). You can deploy it to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**:

1. Run `npm run build`
2. Deploy the generated `dist/` directory
3. Configure SPA fallback routing (redirect unknown paths to `index.html`) so `/projects/:slug` routes work on direct page refresh
# portfoili
# portfoili
# portfolio
# portfolio
# portfolio
