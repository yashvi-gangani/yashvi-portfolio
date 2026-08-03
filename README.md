# Portfolio — Yashvi Gangani

A dark-blue, animated portfolio site with 3D tilt effects on project cards,
built with React, TypeScript, and Framer Motion.

## Before you deploy this — a few things to add yourself

I filled in everything you gave me, but there are a handful of things only
you can add:

1. **Your real photo** — replace `public/profile.svg` with an actual photo
   file (e.g. `profile.jpg`), then update `photoSrc` in
   `src/data/content.ts` to match the filename. Right now it's showing a
   placeholder avatar with your initials so the site still looks complete.

2. **Your resume PDF** — drop a file at `public/resume.pdf`. The "Download
   Resume" button already points there, it just needs the actual file.

3. **GitHub links for your last 3 projects** — Visitor Pass Management
   System, ShopEase, and the Blogging Platform don't have repo links yet in
   `src/data/content.ts`. Add `github: "https://github.com/..."` (and
   `live: "..."` if you deployed them) to each project object once you have
   the links handy.

4. **Internship descriptions for Axlero and Infotact** — I left these as
   placeholders since I don't know what you're actually working on there.
   Fill in `points: [...]` for both in `src/data/content.ts`.

5. **Double-check the internship/certificate dates** — I used what you gave
   me, but worth a quick proofread before this goes live.

Everything else (bio, education, skills, tech stacks, project
descriptions) is ready to go as-is.

## Project structure

```
portfolio/
├── src/
│   ├── data/content.ts       # ALL editable content lives here — one file
│   ├── components/
│   │   ├── Hero.tsx           # photo, name, bio, offer badges
│   │   ├── About.tsx          # quick stat cards
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx       # uses TiltCard for the 3D hover effect
│   │   ├── TiltCard.tsx       # the mouse-tracking 3D tilt component
│   │   ├── Timeline.tsx       # education + internships
│   │   ├── Certificates.tsx
│   │   ├── Contact.tsx
│   │   ├── Nav.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   └── styles.css             # the whole dark-blue theme lives here
└── public/
    ├── profile.svg             # placeholder avatar — replace with your photo
    └── resume.pdf              # add this yourself
```

## Running it locally

```bash
cd portfolio
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5178`).

## Building for production

```bash
npm run build
```

Output goes to `dist/`.

## Deploying

Easiest option is Vercel:

1. Push this folder to a GitHub repo
2. Go to vercel.com, import the repo
3. Framework preset: Vite. Build command: `npm run build`. Output: `dist`
4. Deploy

Netlify works the same way, just set the publish directory to `dist`.

## Editing content later

Everything text-based — your bio, skills, project descriptions, education,
internships, certificates — lives in one file: `src/data/content.ts`. You
don't need to touch any component file to update your info; just edit the
data there and the site updates everywhere it's used.
