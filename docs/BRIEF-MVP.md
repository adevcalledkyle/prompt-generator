<!-- BEGIN:brief -->
## Product Definition
The generator assembles a creative brief by populating a 
set of structured fields, either randomly or within 
user-defined filters, and outputs a natural-language prompt 
that reads like a real client brief.

**Example generated prompt:**
"Design a Brand Identity for a coffee company located in Southbank, business name is `bella coffee`, client name is `anitimo` originates from italy, no pre-existing colours/assets"

"Hey!
My name's Leif. I need an illustrator as soon as possible, for a project I'm working on. I would like an acrylic illustration of a girl with glasses on. Would you be able to take this on?"

**Strategy Fields (Branding / Graphic / UI etc):** 
Industry / Profession | Service | Assets existing | deliverables | criteria | client | business name | location | values/ethos | origin | intent | personality | mood | colours(primary/secondary/accent) | fonts (primary/secondary) | target audience

**Visual Fields (Conceptual / Illustration / Motion etc):** 
Subject (person / creature / animal / vehicle / prop / enviroment / location)
person -> profession | hair | eyes | face shape | height | body shape | aesthetic | default mood | emotions | action performing | location

## Fields details
| Field | Required | Source | Depends On |
|---|---|---|---|
| Industry | Yes | Select list → `lib/seed-data/industries.ts` | — |
| App category | Yes | Select list → `lib/seed-data/ui-app-categories.ts` | Industry = UI |
| Visual style | No | Select list → `lib/seed-data/shared-fields.ts` | — |
| Colours | No | Random → `lib/seed-data/palettes.ts` | — |
| Business name | No | LLM sourced (stored in data after initial generation) | — |

## Creative Industry/Fields designed for
Conceptual (Environmental/Character/Props/Vehicle/Creature/Architectural) / Branding / Graphic / UI / Motion & Illustration designers

## Target Audience
**Primary**: Mid-level visual creatives doing daily practice 
or warming up before client work
**Secondary**: Students building portfolio range and speed
**Context of use**: Solo, low-pressure, 5–20 minute sessions

## Problems Solve
- Visual creatives face blank-canvas paralysis at the start 
  of a brief, wasting time before productive work begins
- Designers default to familiar styles and subjects, limiting 
  portfolio range over time
- Junior creatives lack structured practice frameworks for 
  building speed under deadline pressure

## MVP Sitemap
- Home (generator)
- Saved (flat list of localStorage-saved prompts — no collections yet)

## MVP Features
**1. Generate a prompt**
Given a user clicks Generate, a natural-language creative 
brief is assembled from randomised field values and 
displayed on screen.

**2. Filter by industry/field**
Given a user selects an industry (e.g. Branding), all 
generated prompts use only fields relevant to that industry.

**3. Filter by subservice**
Given a user selects a subservice (e.g. Branding → Logo), 
the generated prompt includes only fields scoped to that 
subservice, and excludes irrelevant fields.

**4. Save a prompt**
Given a user clicks Save below a generated prompt, the prompt
(industry, text, generated datetime) is stored in localStorage
and the button reflects the saved state. Clicking it again
removes the prompt from storage. Saved prompts are viewable as
a flat list on a dedicated page.

## MVP Constraints
- No auth in v1 — all state is session-only
- No backing database in v1 — saved prompts persist to localStorage only
- No canvas in v1 — text output only
- Mobile-first & desktop responsive
- Prompts generated client-side where possible — 
  API calls only for natural language assembly
  - Field values sourced from static TypeScript seed files 
  in /lib/seed-data/ — LLM API called only to assemble 
  the final natural-language output string

## Future Sitemap (Out of current prompting scope)
- Home (prompt generator -> advanced hidden behind click to view to decrease complexity to start)
- Sign In
- Join (email / google / facebook)
- Profile
- Saved (Collections)
- Logged Activity
- projects

## Future Feature Scope (Out of current prompting scope)
- generate a prompt to create 
- lock fields of prompt like from generated prior to regenerating new prompt
- filter prompt fields used to generate with
- save prompt to new/existing collection
- create/view/update/delete collection
- create/view/update/delete saved prompts
- set count down timer session to draw prompts
- log in
- save prompts into projects of ideas
- generate combinations of prompts against fields provide (limited at 100, 1000 at a time)
    - can save select prompts like from generated
- canvas sketch prompts 
- reload sketched in canvas prompts 
- export sketched in canvas prompts
<!-- END:brief -->