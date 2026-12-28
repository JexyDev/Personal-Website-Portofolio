# Jeremy Darrell Andreas (`JexyDev`) — Engineering Portfolio (`JerPorto v2`)

Live bilingual (`ID / EN`) personal engineering portfolio built with **React 18**, **TypeScript (strict)**, **Vite 6**, **React Router 7**, **Tailwind CSS v4**, **Motion**, and **Zod**.

- **Live (Indonesian):** https://personal-website-portofolio-two.vercel.app
- **Live (English):** https://personal-website-portofolio-two.vercel.app/?lang=en
- **LinkedIn:** https://www.linkedin.com/in/jereexy/
- **GitHub:** https://github.com/JexyDev

## Key Features

- **Bilingual (`ID / EN`) Single Source of Truth:** Switch language from the navbar or `Ctrl+K` command palette, or link directly via `?lang=en`. Both printable CVs switch automatically (`/cv-jeremy.html` and `/cv-jeremy-en.html`).
- **Command Palette (`⌘K` / `Ctrl+K`):** Keyboard-navigable quick jump across pages, project case studies, CV, email copy, language, and theme.
- **Interactive Project Drawers & Certificates:** Inspect problem framing, personal vs. team contribution, verified metrics, tech stack, and certificate previews.
- **Verified Experience & Open-Source Work:**
  - **AgentGate** (`PUBLIC MIT` — `github.com/JexyDev/agentgate`)
  - **BERSEKA (`berseka.id`)** — team internship project (`1,374 / 2,437` non-merge commits on `HEAD`, `83` Prisma models, `662` route definitions across `54` files; private repo)
  - **Bitanic** — team Laravel 12 platform (`35 / 458` non-merge commits on `HEAD`, PHP 8.4 + SQLite & PostgreSQL 17 CI; private repo)
  - **Bogor Tolo**, **JerrTech**, and **JexyDev 3D Studio**
- **Validation & Security Headers:** Zod contact form validation, defensive HTTP headers in `vercel.json`, TypeScript strict mode, and native Node.js tests (`6/6` passing).

## Local Development

```bash
npm ci
npm run dev
```

## Verification

```bash
npm run typecheck
npm test
npm run build
```

## License

MIT License — see [LICENSE](LICENSE).
