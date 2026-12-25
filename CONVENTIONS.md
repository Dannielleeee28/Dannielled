# Where does each thing go?

| I want to...                    | Go to                              |
|---------------------------------|------------------------------------|
| Change a sentence, image, link  | `src/data/home.ts`                 |
| Change email, menu, social links| `src/data/site.ts`                 |
| Change a custom color           | `src/styles/tokens.css` (`@theme`) |
| Change one component's look     | Tailwind classes in that component |
| Change a shared heading         | `src/components/ui/Section.astro` |
| Change contact form wording     | `contactForm` in `src/data/home.ts` |
| Add or reorder sections         | `src/pages/index.astro`            |
| Change the animation            | `src/styles/animations.css`        |

## Rules
- Style with Tailwind classes. Breakpoints: `sm`, `md`, `lg`.
- Content goes in `src/data`, its shape in `src/types.ts`.
- JavaScript finds elements with `data-*` attributes, not styling classes.
- State classes added by JavaScript start with `is-`.
