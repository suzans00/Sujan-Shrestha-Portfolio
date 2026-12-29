# Sujan Shrestha: portfolio

React, TypeScript, Vite, Tailwind CSS, Three.js with React Three Fiber, Framer Motion, GSAP, Lenis and Lucide.

## Run it

You need Node.js 20.19 or newer. Open this folder in VS Code, then in the terminal:

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # checks the types and writes the finished site to dist/
npm run preview    # opens the finished site locally
```

Open it through one of these commands, not by double-clicking `index.html`.

## Change the content

All text, links, projects, skills, services and certificates are in `src/data/portfolio.ts`.

- **LinkedIn:** add it to `socials`. It then appears in the hero, contact and footer. Give it an icon in `src/components/ui/Icon.tsx`.
- **GitHub buttons:** set a project's `repo` to its public link. With `null`, the site says "No public repository yet".
- **Pictures:** projects are in `src/assets/projects`, certificates in `src/assets/certificates`. Use the file name without the extension in `portfolio.ts`.
- **CCNA:** when you earn it, add the picture and set `image` and `date` on that entry.
- **Photos:** `src/assets/photos`. The hero uses two versions of one cut-out portrait, `portrait-dark` and `portrait-lit`, which must be the same size.

## Update the CV

Edit `scripts/cv.html`, open it in Chrome and print it to PDF (no headers, default margins). Save it as `public/Sujan-Shrestha-CV.pdf`. The picture in the CV section is `src/assets/cv-preview.webp`, so replace that too.

## Turn on the contact form

The form sends through [FormSubmit](https://formsubmit.co), which needs no account.

1. Put the site online.
2. Send yourself one message through the form. FormSubmit should email you a confirmation link. Open it once.
3. Send a second message and check that it arrives.

Until step 2 is done, the form says the message was not sent. To keep your address out of the form request, copy `.env.example` to `.env` and set `VITE_FORMSUBMIT_ID` to the alias FormSubmit gives you. To use Web3Forms instead, set `VITE_WEB3FORMS_KEY`.

## Put it online

**Netlify:** drag the `dist` folder onto https://app.netlify.com/drop.
**Vercel or Netlify from GitHub:** build command `npm run build`, output folder `dist`.
**GitHub Pages:** publish the `dist` folder. File paths are relative, so a project page works too.

## Where things are

```
src/
  data/portfolio.ts       all content
  components/sections/    one file per section
  components/three/       Terrain (hero lines) and Ribbon (curved projects)
  components/ui/          dialog, cursor, smooth scrolling, icons, car game
  hooks/                  scroll progress, media queries
  lib/                    form sending, picture lookup
```

3D scenes load when needed and stop when they are off screen. Without WebGL the site shows still pictures. With "reduce motion" switched on, the scrolling scenes become plain lists.
