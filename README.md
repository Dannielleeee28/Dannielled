# Dannielled portfolio

Astro + Tailwind CSS. Run `npm install`, then `npm run dev` or `npm run build`.

## Before launch
- [ ] Set `SITE.url` in `src/data/site.ts`
- [ ] Give the "Dannielled" project card a real link
- [ ] Remove unused files in `public/` (including the personal photo)
- [ ] Send a test message through the contact form

## Folders: before and after
```
BEFORE                    AFTER
components/Home/          components/home/    (HomeHero, HomeAbout...)
components/Layout/        components/layout/  (Header, Footer)
                          components/ui/      (Section, SocialLinks, ContactForm)
  BaseLayout.astro        layouts/BaseLayout.astro
pages/                    pages/
styles/                   styles/             (+ tokens, animations)
                          data/ scripts/ types.ts
```
