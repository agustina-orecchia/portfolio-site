# Tina Orecchia · Portfolio site

Personal portfolio built with React and Vite.

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

## Edit the content

All the text lives in `src/content.js`, in English (`en`) and Spanish (`es`): headline, projects, workflows, experience and contact. Change a text in both languages. Images and links are shared, at the top of the file. The site opens in Spanish for visitors whose browser is in Spanish, English for everyone else, and remembers the visitor's choice from the EN/ES switch.

- **Portrait:** `public/images/portrait.png` (transparent PNG). Replace the file to change it.
- **CV:** save it as `public/Tina-Orecchia-CV.pdf` and set `cvFile: '/Tina-Orecchia-CV.pdf'`. The Download CV button stays hidden until you do.
- **Project images:** put them in `public/images/` and point the project's `image` field at them.

## Publish

1. Push this folder to a new GitHub repository.
2. Sign in to [vercel.com](https://vercel.com) with GitHub, choose **Add New → Project**, and import the repository. Vercel detects Vite automatically.
3. Every push to `main` updates the live site.
