# Dylan Lorrenzo — Portfolio

A personal portfolio built with React, TypeScript, React Router, and Vite. Styling uses plain CSS.

## Local development

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite (port 8080 by default).

## Checks and production build

```sh
npm run check
```

This runs ESLint, TypeScript, Knip's unused-code audit, and the production build. Output goes to `dist/`. Use `npm run preview` to preview that build.

## Content

- `src/data/projects.ts`: project metadata, home summaries, resource links, and original case-study notes.
- `src/data/projectArticles.ts`: the editorial project stories. Projects without an article fall back to their original notes.
- `public/project-images/`: project images.
- `public/newResume.pdf`: downloadable CV.
- `src/components/Footer.tsx`: home-page contact and social links.
- `src/index.css`: shared layout and styling.

The home page is `/`. Project stories use `/project/:projectId`; `/work/:projectId` remains available for older links.

`npm run compress-images` recompresses project images in place. It is a manual maintenance command, not part of the build.

The original [Lovable project](https://lovable.dev/projects/89922ba6-09e2-4be6-be7c-e5e5faf4fab0) remains available.
