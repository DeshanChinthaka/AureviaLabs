# Aurevia Labs website

Dark navy and gold showcase site for Aurevia Labs, built with Next.js (App Router), TypeScript and Tailwind CSS, with GSAP, Lenis and Motion for animation. Deploys free on Vercel.

## Run it on a Mac

1. Install Homebrew (skip if `brew --version` already works):
   `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`
2. Install Node.js 22 and Git: `brew install node@22 git`, then follow the "echo ... >> ~/.zshrc" line Homebrew prints so `node` is on your PATH. Check with `node -v` (should print v22 or newer).
3. Unzip the project somewhere sensible, for example `~/Projects/aurevia-site`, then `cd ~/Projects/aurevia-site`.
4. Install packages: `npm install`
5. Copy the environment file: `cp .env.example .env.local`
6. Start the dev server: `npm run dev`, then open http://localhost:3000

Without a Web3Forms key the contact form pretends to send in development (check the browser console), so you can test the flow straight away.

## Connect the contact form

1. Go to https://web3forms.com, enter the inbox that should receive enquiries and copy the access key from the email.
2. Paste it into `.env.local` as `NEXT_PUBLIC_WEB3FORMS_KEY=...` and restart `npm run dev`.
3. Add the same variable in Vercel under Project, Settings, Environment Variables.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Production build (run before every push) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run format` | Prettier, with Tailwind class sorting |
| `npm run test:e2e` | Playwright smoke tests (run `npx playwright install` once first) |

## Change the content

All text lives in `src/data`, so components never need editing:

* `site.ts`: company name, tagline, emails, WhatsApp, socials, hero copy, process steps
* `projects.ts`: the four projects, their colour worlds, features and screenshot paths
* `services.ts`: the six services and the details shown in their panel
* `team.ts`: founders, bios, photos and links

Colours live as CSS variables in `src/app/globals.css` (dark and light themes).

## Add your real assets

* **Screenshots:** put `desktop-1.png`, `desktop-2.png`, `desktop-3.png` (1440 × 900) and `mobile-1.png` (390 × 844) in `public/projects/<slug>/`, then list them in that project's `screenshots` in `projects.ts`. Until then a styled placeholder screen is shown.
* **Team photos:** 800 × 800 JPGs in `public/team/`, then set `photo: "/team/deshan.jpg"` in `team.ts`. Until then a gold monogram avatar is shown.
* **Hero frames:** the hero currently draws its own Design, Build, Test animation on a canvas. To use an AI video instead, run `brew install ffmpeg`, then `./scripts/extract-hero-frames.sh ~/Downloads/hero.mp4` and set `hero.frames.count` in `site.ts` to the number it prints. Phones automatically use every second frame.
* **Logo:** swap `public/brand/logo.svg`, `public/brand/logo-mark.svg`, `src/app/icon.svg` and `src/app/favicon.ico`, plus the `LogoMark` drawing in `src/components/ui/Logo.tsx`.

## Deploy

1. Create an empty repository on GitHub, then in the project folder:
   `git init && git add . && git commit -m "Initial site" && git branch -M main`
   `git remote add origin https://github.com/<you>/aurevia-site.git && git push -u origin main`
2. Sign in to https://vercel.com with GitHub, choose Add New, Project, import the repository and press Deploy. No settings are needed.
3. Add `NEXT_PUBLIC_WEB3FORMS_KEY` (and later `NEXT_PUBLIC_SITE_URL`) under Settings, Environment Variables, then redeploy.
4. Turn on Analytics in the Vercel project. Every push to `main` now deploys, and every pull request gets a preview link.

Remember the Hobby plan is for non commercial use: move to Pro or another host before the site brings in paid client work.
