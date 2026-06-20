# Catalyst

A creative brief generator for visual designers. Catalyst assembles natural-language
prompts from structured fields — randomised or filtered by industry — so you can skip
blank-canvas paralysis and get straight into a 5–20 minute practice draw.

## Features

- **Generate a prompt** — produces a natural-language creative brief (e.g. "Design a
  logo for a sports team") from randomised field combinations.
- **Basic & advanced modes** — basic outputs a short verb + deliverable + business
  brief; advanced adds style, location, business name, colour, audience and more.
- **Filter by industry** — narrow generation to one of 8 design disciplines, or leave
  it on "All" to roll across every industry.
- **Lock fields** — lock any individual field in the output (deliverable, business
  type, colour, audience, etc.) so regenerating only reshuffles the unlocked fields.
  Locking a field scopes the industry too, so you can't accidentally switch
  industries out from under a locked field.
- **No-repeat history** — won't resurface a combination you've already seen within an
  industry until the combination space for that industry is exhausted.
- **Save prompts** — bookmark a generated prompt (industry, prompt text, generated
  datetime) to localStorage; view them on a dedicated Saved page; unsave any time.
- **Speed-draw timer** — start a countdown (default 15 min, minimum 15 sec) on any
  prompt with a visual progress bar and optional completion sound. Pause, restart,
  reset, or jump straight to the next prompt with a 3-2-1 countdown.
- **Draw history** — every timer session completed successfully is logged with its
  datetime, industry, prompt and duration, grouped by date on the History page.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router) — React framework
- [React](https://react.dev) 19
- TypeScript (strict mode)
- [Tailwind CSS](https://tailwindcss.com) v4
- [Vitest](https://vitest.dev) + [Testing Library](https://testing-library.com) — unit/component tests
- ESLint

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the generator.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # lint
npm test        # run tests once
npm run test:watch
```

## Industries / Professions

- Branding
- Graphic
- Editorial
- UI
- Motion
- Animation
- Illustration
- Conceptual

## Example Prompts

### Basic

| Industry | Prompt |
|---|---|
| Branding | Design a logo for a sports team |
| Graphic | Design a poster for a technology event called exposure |
| Editorial | Create a magazine for a photography company |
| UI | Design a dashboard for a finance company |
| Motion | Animate an explainer about Brazil |
| Animation | Animate a 2D cat running from a dog |
| Illustration | Create a children's book about elephants |
| Conceptual | Design a prop for a pirate |

### Advanced

| Industry | Prompt |
|---|---|
| Branding | Design a logo for a hockey team from London called the Badgers. The logo will be applied on sportswear, coloured black. |
| Graphic | Design a minimalist poster for a technology event called exposure. The design must include the colour red and feature an image inspired by robotics. |
| Editorial | Create a magazine for a photography company called Bixby, for a target audience focused on portrait photography elegance. |
| UI | Design a dark dashboard for a finance company for internal use, to help gain insight into the volume of requests handled by each team member and the claim types held. |
| Motion | Animate an explainer about Brazil's problem with narcotics, referencing key parties known to be involved and the data figures made public that highlight the increase in the issue. |
| Animation | Animate a 2D ginger cat running from a beagle on a farm. |
| Illustration | Create a children's book about elephants attempting to be quiet and step carefully in a china shop. |
| Conceptual | Design a sword for a fat pirate that is tall of build and has blonde hair. |
