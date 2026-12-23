# Project Context — JerPorto v2

- **Owner:** Jeremy Darrell Andreas (`JexyDev`)
- **Purpose:** Interactive personal engineering portfolio reflecting post-PKL industry experience (`PT. Makerindo Prima Solusi`, 21 Jul – 4 Des 2026).
- **Design Language:** Refined JerrTech Linear Precision — Dark default (`#08090a` / `#0f1011` / `#5e6ad2` / `#10b981`) with crisp Light mode toggle (`#f8fafc` / `#ffffff` / `#4f46e5`).
- **Stack:** React 18, TypeScript Strict, Vite 6, React Router 7, Tailwind CSS v4, Motion, Zod, Lucide Icons, Sonner.
- **Single Source of Truth:** All profile, project, experience, certificate, and skill records live in `src/data/*.ts`.
- **Canonical Contacts (isolated in `src/data/profile.ts`):**
  - Email: `jeremyddarell@gmail.com` (verified from global git config & `Pilah-Sampah-Cerdas` author)
  - WhatsApp: `+62 817-6695-922` (verified across CV Profesional & prior portfolio)
  - LinkedIn: `https://www.linkedin.com/in/jereexy/` (verified from local `LinkedIn.jpg` screenshot)
  - GitHub: `https://github.com/JexyDev`
- **Verification Commands:**
  - `npm run typecheck` (`tsc --noEmit`)
  - `npm test` (Node 22 native test runner with `--experimental-strip-types`)
  - `npm run build` (`vite build`)
- **Security & Privacy Policy:**
  - Supervisor personal phone numbers/emails are intentionally omitted from public UI and CV.
  - Only Jeremy's official PKL certificate (`cert-pkl-makerindo.jpg`, derived from `1.png`) is included.
  - `vercel.json` enforces SPA rewrite fallback and defensive HTTP headers.
