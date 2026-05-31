# Personal Portfolio — Next.js

Ultra-minimalist creative portfolio built with **Next.js**, **Tailwind CSS v4**, and vanilla JavaScript (client components for navigation & scroll reveal).

## Preview locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
├── app/
│   ├── globals.css      # Brand tokens & animations
│   ├── layout.tsx       # Fonts & metadata
│   └── page.tsx         # Homepage composition
├── components/
│   ├── Header.tsx       # Nav + mobile overlay menu
│   ├── Hero.tsx
│   ├── ProjectShowcase.tsx
│   ├── ProjectCard.tsx
│   ├── PersonalCreation.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   └── ScrollReveal.tsx # Intersection Observer fade-in
└── lib/
    └── data.ts          # Nav, projects, social links
```

## Customize

- **Name & copy**: Edit `src/lib/site.ts` (name, bio, email, role)
- **Projects & images**: Edit `src/lib/data.ts`
- **Colors**: Update CSS variables in `src/app/globals.css`
- **Email & social**: Update `Contact.tsx` and `socialLinks` in `data.ts`

## Design tokens

| Token        | Value     |
|-------------|-----------|
| Background  | `#FBFBFA` |
| Foreground  | `#1A1A1A` |
| Accent      | `#0042FF` |
| Muted text  | `#6B6B6B` |
