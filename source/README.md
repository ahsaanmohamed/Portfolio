# Ahsaan's portfolio

A responsive developer portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Update the content

- Edit `src/data.ts` for the biography settings, availability, verified statistics, social links, skills, projects, education, credentials and learning goals.
- Put a profile image, project screenshots, certificate images or CV in `public/`. Set their published paths in `src/data.ts`, for example `/cv.pdf`. The CV and external link buttons appear once configured.
- To add a project, copy one object in the projects array. Edit its category, status, stack and features. Set `preview: 'custom'` and supply an image, repository and demo if available.
- The contact form opens a Gmail or Outlook compose draft with the entered details. Visitors review and send the message from their email app; the site does not send email directly.

## Deploy

GitHub Pages is deployed by `.github/workflows/static.yml`. Push to `main` and the workflow installs dependencies in `source/`, builds the app, and publishes `source/dist/`.

On Vercel or Netlify, import the Git repository, choose Vite, and set the build command to `npm run build` and output directory to `dist`. Update the Open Graph URL in `index.html` and the origin in `public/sitemap.xml` and `public/robots.txt` to match the deployed domain. The private Sites deployment blocks crawler indexing via `robots.txt`. Permit indexing there only when the site is intended to be public.
