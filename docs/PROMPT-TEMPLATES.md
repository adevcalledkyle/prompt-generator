## FEAT-001: Seed Data Layer
### v1.0 — 2026-05-27

**Prompt:**
I am building a creative prompt generator for visual designers. Read the project brief at /docs/BRIEF-MVP.md and the stack constraints at /docs/STACK.md before doing anything

TASK: Build the seed data layer and core Typescript types only. No UI, No API routes, No components. 

Deliverables:
1./lib/types.ts - define the following types that will help inform scope:
-Industry (enum: Conceptual (Environmental/Character/Props/Vehicle/Creature/Architectural) / Branding , Graphic , Editorial, UI , Motion, Animation, Illustration)
- Service (enum per industry — e.g. Branding has Logo, 
    Identity, Guidelines)
- Deliverables / Sub-service (enum per service - e.g. Logo has wordmark, UI->App has navBar etc )

2. /lib/seed-data/client.ts - define the following types that help inform client / business requesting:
- Business Industry (enum per Business Industry - e.g. Hospitality, Real Estate, Medical )
- Business Type (enum per Business Type - e.g. Hospitality->Cafe/Coffee/Resturant/Bar)
- Country/Origin (enum per Country/Origin - e.g. Brazil )
- City (enum per City - top 3 biggest cities per country)
- Business Name (enum per Business Name - limit 30 to start & ensure generic)
- personality/ethos (enum per personality/ethos)
- emotion/mood/pathos (enum per emotion/mood/pathos)
- target audience (enum per target audience)

Constraints:
- TypeScript strict — all types explicit, no any
- No default exports
- No UI, no components, no API routes
- Seed lists as exported const arrays, not JSON files
- All field names must match the field keys defined 
  in GeneratedPrompt.fields exactly

Acceptance criteria:
- All types compile with zero errors
- Every seed list has the specified minimum item count
- Barrel export resolves all named exports cleanly
- No files created outside /lib/types.ts and /lib/seed-data/

**Output quality:** 10/10
**Correctness:** Did what was asked
**Constraint adherence:** 
**Pattern consistency:** N/A (first feature)
**Edit effort:** ~0% ()
**Action:** Accepted

**Delta from previous:** N/A — first version

---