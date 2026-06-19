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
## FEAT-002: Produce Operation Prompt recommendation
### v1.0 — 2026-06-20

**Prompt:**
Context: Having produced the seed layer data, I next want to build my first generated prompt to use to guide users creation focus.
TASK: produce the generate function to guide users creation
Deliverables: 
1. Selector of Industy to narrow deliverables/services/topics recommend
2. Function that upon trigger references the active selector and generates a output string of accurate grammar for a deliverable and topic used to narrow and focus users creativity
3. Test validating with test driven development operation of:
  - selector and generation 
  - selector unselected generation sequence able to see inclusion of different industry types 

Accepted Criteria: 
- All functions compile with zero errors
- generates a viewable ui with the inclusion of selector filtering industry, btn triggering generate, text showcasing output 
- string generated via function set to basic should be comparable to [Sharpen.desi](https://sharpen.design/) with a structure of:
    verb + deliverable + topic/business + client/audience

    An example for each selectable Industry would be:
      Branding: Design a Logo for a sports team
      Graphic: Design a poster for a technology event called exposure
      Editorial: Create a Magazine for a photography company
      UI: Design a dashboard for a finance company
      Motion: Animate a explainer about brazil
      Animation: Animate a 2d cat running from a dog
      Illustration: Create a Childrens Book about elephants
      Conceptual: Design a prop for a pirate

Function Advanced version should further provide details: 

  prior examples for each selectable Industry changed to advance would be:
      Branding: Design a Logo for a hockey team from London called the badgers. The logo will be applied on sportswear coloured black. 
      Graphic: Design a minamlist poster for a technology event called exposure. The design must include the colour red and feature a image inspired by robotics. 
      Editorial: Create a Magazine for a photography company called bixby for target audience focused on portrait photography elegance
      UI: Design a dark dashboard for a finance company internal use to help gain insight into volume of requests handled by each team member and the claim types held
      Motion: Animate a explainer about brazil's problem with narcotics referencing key parties known to be involved and the data figures made public that highlights increase in issue
      Animation: Animate a 2d ginger cat running from a beagle on a farm
      Illustration: Create a Childrens Book about elephants attempting to be quite and step carefully in a china shop
      Conceptual: Design a sword for a fat pirate that is tall of build and has blonde hair

Function: 
- Has a history state created so in 100 iterations of the generate button no prior combination is regenerated to the user if already seen unless the possible combination within that industry with its deliverable + subject + audeince is less than 100
- Has a basic & advanced version which changes the output quantity of provided details to further narrow output through specifics. 


- Tests should validate:
  - selector of each industry selected by function generates a deliverable from its group
  - selector set as all history shows a change of prompt industry with the correct deliverable underneath for function generation in basic
  - function generation set to advanced increases the field quantity of output
  - function generation set to advanced obeys english grammatical rules and rewords types should situation applied demand grammitic modification

**Output quality:** 8/10
**Correctness:** Did what was asked. Amount of permissions requested for npm, bash, curl and others left some doubts surrounding execution direction. Combination output need some refining as prompts they do not have strong appeal. 
**Next iteraton**Focus on saving prompts liked and also providing feedback to each combination element to improve future prompts. Also locking aspects and on regenerate only changes aspect e.g. pirate but regenerates situation and environment
**Constraint adherence:** 
**Pattern consistency:** N/A (first feature)
**Edit effort:** ~0% ()
**Action:** Accepted

**Delta from previous:** N/A — first version

---