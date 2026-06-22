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
## FEAT-003: Implement saving
### v1.0 — 2026-06-20

**Prompt:**
TASK: produce a save function for storing and in new page reaccessing saved prompts and also unsaving prompt
Deliverables: 
1. function to toggle save of prompt
2. new page view to see all stored saved prompts
3. button to toggle save prompt generated (justified center and placed below prompt output)

Accepted Criteria: 
- button should have a icon change from unsaved vs saved
- new saved page view should be accessible even if empty 
- saved page if empty should display a message addressing no saved prompts. Save a generated prompt to see it populate here (improve copy)
- function should be able to toggle in / out of storage
- stored saved prompt should utilise localstorage first prior to selection of database
- saved prompts should have the industry belongs to, the prompt, the datetime generated, boolean state if drawn/created
- inclusion of tests

 Tests should validate:
 - storage of saved and structure captured
 - removal from storage of saved on retrigger function

**Output quality:** 8/10
**Correctness:** Did what was asked. Had to modify agent.md for storage. 
**Next iteraton**Focus on saving prompts liked and also providing feedback to each combination element to improve future prompts. Also locking aspects and on regenerate only changes aspect e.g. pirate but regenerates situation and environment
**Constraint adherence:** 
**Pattern consistency:** N/A (first feature)
**Edit effort:** ~0% ()
**Action:** Accepted

**Delta from previous:** N/A — first version

------
## FEAT-004: Impelment locking of attributes provided
### v1.0 — 2026-06-20

**Prompt:**
TASK: produce a function that locks/unlocks lib/seed-data where applied in prompt outputs for each area applied. Also prevents generation if formula of combination outputted in basic / advanced is locked for all fields

Deliverables: 
1. function to toggle lock/unlock on selected prompt
2. modifications to prompt generate to feed in locked lib/seed-data elements in sequence so regenerate only occurs on any unlocked fields and grammar connecting together in output
3. buttons placed top right corner of  lib/seed-data where applied in each placement in prompt

Accepted Criteria: 
- lock icon placed at each instance of lib/seed-data in produced output prompt
- lock aspect can be toggled from locked to unlocked
- lock icon changes on state
- locking works in advanced and basic version

 Tests should validate:
 - lock aspect then generate function produces output with locked element and changed unlocked element
 - lock aspect can be toggled from locked to unlocked
 - new test for generate function if all aspects locked e.g. in basic version then regenerate should be blocked from trigger and error message should return saying unlock must occur on 1 field to occur

**Output quality:** 8/10
**Correctness:** Did what was asked. Used a large capacity of tokens due to rewrites on previous logic and structuring surrounding output. 
**Next iteraton**Refinement to each combination element to improve future prompts required. Also consideration for creating expansion to basic/advanced with custom where when industry is selected can go through and scope your prompt generator yourself and save a custom combination. e.g. if working through a poster series then need poster and need same output fields changing e.g. client, target audience, colour for series. Also need to consider variation generation e.g. graphic design -> poster generate 25/50/75/100 variants and lock them. Also want to add timer to draw. Also add filtering to saved by industry and quantity saved. 
**Constraint adherence:** 
**Pattern consistency:** N/A (first feature)
**Edit effort:** ~10% ()
**Action:** Had to correct all generate to lock in the industry so regenerate worked with the already provided field. Similarily that on navigating different industries you would not return with a field locked you already had passed a couple of itereations prior. 

prompt:
task: correct the handling logic surrounding locked fields so that locks better respect navigation of industries

Accepted Criteria: 
- when no industry is selected and a field is locked. Ensure the industry that field belongs to is locked e.g. UI-> mobile app locked then can't switch to branding. However if lock client/target then allow changes in industry and preservation of the locked client
- when industry is changed locked fields should be cleared e.g. UI -> graphic design with mobile app locked. On return to UI should not be locked
- icon should respect these logic updates for the current state in locked/unlocked of the element from lib/seed-data

**Delta from previous:** N/A — first version

---
## FEAT-005: Inclusion of timer study
### v1.0 — 2026-06-20

**Prompt:**
TASK: Implement a countdown timer to allow user to implement a speed draw period

Deliverables: 
1. Function that takes time duration and performs countdown
2. function to pause timer
3. function to reset timer
3. function to restart timer
4. modal view on click on timer that contains the prompt text and sets the time duration in minutes and seconds. It should also contain alert on/off toggle icon to control sound alert on completion. Also close modal button
5. secondary modal view following timer start that contains the prompt text, time remaining, pause/start button, reset time. Also close modal button
6. function on timer end to change the view to pulse flash lightly to show completion and also if alert on play light alarm sound

Accepted Criteria: 
- timer can not be accessed when no prompt is on screen e.g. first arrival
- timer default value prior to change is 15 minutes
- timers smallest measurement is 15 seconds 
- modal opens on timer icon click
- in saved prompts view page timer is accessible via new icon btn
- if accessed via saved prompts modal will appear on that page
- timer should have a accurate time updating as countdowns
- timer should have a visual progression shown for time remaining in a progress bar
- if sound on alert should play at end of timer
- if sound off alert should not play at end of timer

 Tests should validate:
 - 5 second timer works accurately
 - timer can be paused
 - timer can be restarted
 - timer can be reset
 - end of timer function triggers to change the view signalling completion
 - alert on sound function triggers end of timer if on

**Output quality:** 8/10
**Correctness:** Did what was asked. Had to correct button handling end flow
**Next iteraton**Refinement to each combination element to improve future prompts required. Also consideration for creating expansion to basic/advanced with custom where when industry is selected can go through and scope your prompt generator yourself and save a custom combination. e.g. if working through a poster series then need poster and need same output fields changing e.g. client, target audience, colour for series. Also need to consider variation generation e.g. graphic design -> poster generate 25/50/75/100 variants and lock them. Also add filtering to saved by industry and quantity saved. Also should add draw/timer history for practice.
**Constraint adherence:** 
**Pattern consistency:** N/A (first feature)
**Edit effort:** ~15% ()
**Action:** Had to correct button handling end flow. Also add next option for draw

task: correct timer modal functionality so that on timer first open reset button is not avaliable if timer function is not active and in state of pause. Also ensure that on end timer that button options read end task (triggers close and stop of alarm) and next which on trigger triggers a new prompt and starts timer after a 3,2,1 countdown to read. 


Deliverables: 
1. Addition of new function which triggers a new prompt generation from industry in if any filters are active, reset of timer, same alert settings set prior, reset visual progress, count timer updated to new timer duration, 3,2,1 countdown shown prior to 15 second timer beginning 

Accepted Criteria: 
- change in modal buttons avaliable to only be start button and alert on prior to timer function trigger
- change in modal buttons when timer function is triggered to only show pause button
- change in modal buttons when timer function is paused to show start where pause button used to be and reset timer button
- change in modal buttons following timer end to show end task or next prompt buttton 


**Action:** Had to correct close timer handling

task: correct timer modal functionality so that on modal close timer is reset back to initial and has to be retriggered again

Accepted Criteria: 
- close of timer modal should reset inputs back to first open prompt value requesting time and alert on/off

## FEAT-006: Adding draw history
### v1.0 — 2026-06-21

**Prompt:**
TASK: Introduce new page view containing creating logs from when timer was started & successfully completed

Deliverables:
- New page containing the logs of datetime for when timer was completed successfully with what prompt it was and what industry it belonged to
- New Navbar topHeading (should contain wordmark (Catalyst) on left of bar and on right should contain pages saved, history)

Accepted Criteria: 
- updation for start timer functionality to create a log of the datetime, industry, prompt, time duration and on end of timer trigger this date to be added into preserved history to be stored as a logged attempt
- Navbar should be position absolute top with z-index: 10
- navbar text menu items should have a blend mode so always visible if items scroll beneath
- navbar background colour should be same as page background but have a blur effect on it so items scrolling over get blurred
- new page for history view should contain logs order by datetime with most recent being at the top. 
- in new page for history view prior to logs occouring there should be the date occoured for logs occouring on that date as a h4 in the format of day+, + month + date/number + ending sound number e.g. 24th/1st/3rd
- in new page for history view logs should contain a div with outline and rounded corners. Inside it should contain on the left industry & the prompt. On the right it should contain the timer period e.g. 15min


**Output quality:** 8/10
**Correctness:** 
**Next iteraton**Refinement to each combination element to improve future prompts required. Also consideration for creating expansion to basic/advanced with custom where when industry is selected can go through and scope your prompt generator yourself and save a custom combination. e.g. if working through a poster series then need poster and need same output fields changing e.g. client, target audience, colour for series. Also need to consider variation generation e.g. graphic design -> poster generate 25/50/75/100 variants and lock them. Also add filtering to saved by industry and quantity saved. Also should add draw/timer history for practice.
**Constraint adherence:** 
**Pattern consistency:** N/A (first feature)
**Edit effort:** ~5% ()
**Action:** 
task: on page for history view logging the timer period if less than minute should show seconds 

Accepted Criteria: 
- 15 second timer should be should 15 sec in history view page 

## FEAT-007: Creating github readme
### v1.0 — 2026-06-21

**Prompt:**
TASK: Update the readme for github

Accepted Criteria: 
- include the features
- include the techstack
- provide a list of the industry/profession
- provide an example list of basic prompts belonging to each industry/profession
- provide an example list of advanced prompts belonging to each industry/profession

## FEAT-008: Correct meta data
### v1.0 — 2026-06-21

**Prompt:**
TASK: Update the meta data to be unique to catalyst e.g. title

Accepted Criteria: 
- generate a favicon
- ensure on home page meta title reads as catalyst
- ensure on saved page meta title reads as saved prompts | catalyst
- ensure on saved page meta title reads as prompt history | catalyst

---
## FEAT-003: Implement saving
### v1.0 — 2026-06-20

**Prompt:**
TASK: Introduce functionality beside basic/advanced for custom where user has control to create custom prompt formula locking down data types that new generation will draw from when selected e.g. Conceptual + Creature design + Habitat + key feature (wings) + colour + size + texture

Deliverables: 
1. new button with icon (gear) on right of advanced with title 'custom' that outputs a new view allowing combination building of prompt formula by user for data selections belonging to that industry set
2. new view allowing combination building of prompt formula by user for data selections belonging to that industry set
3. save button accessible for prompt formula once has 2 or more selections included 
4. reset prompt formula button that clears selections
5. reset prompt formula function that clears selections of prompt formula under custom 
6. in 'saved page' creation of new nav for changing view between 'saved prompts' and 'saved formula' views
7. in 'saveed page' addition of new output view for saved prompt formulas viewable when newly created page nav has 'saved formulas' selected

Accepted Criteria: 
- 'custom' prompt formula creation on home page allows user to refine selectable data types e.g. hair colour
- 'custom' prompt formula selection regardless of selection order in formula viewable prior to generate should be in order outputted
- 'custom' prompt formula selection of data type used to generate should have a 'x' close icon on top right that removes from the formula
- 'custom' prompt formula function has adjustable parameter data for inclusion/removal data types prior to trigger
- 'custom' prompt formula is savable when 2 data types or selections have been made
- saved page 'custom prompt formula' rendered is able to be retriggered from saved page which opens home page 'custom' with selected data types of formula viewable + generated output
- saved page 'custom prompt formula' rendered is able to be deleted from saved page 
- in saved page when 'custom prompt formula' selection is made and saved is visible should have a message addressing empty state which contains a link that on click opens home page with 'custom' for prompt formula creation view selected 
- in saved page when 'custom prompt formula' selection is made and saved is visible 'saved prompts formulas' should be outputted in groups under date created like 'saved prompts' sorted by most recent first
- in saved page when 'custom prompt formula' selection is made and saved is visible 'saved prompts formulas' should be outputted for each formula saved with the industry (top left), prompt formula (left) with each data type contained in the formula having a border surrounding with rounded edges and 3px padding, action buttons (right centered) containing regenerate btn (first) & delete btn (second)
- 'custom' prompt formula selection regardless of selection order made should obey grammar correct output when generated
- on selection of basic / advanced after prompt formula created in 'custom' it should remain unless reset

 Tests should validate:
 - on selection of basic / advanced after prompt formula created in custom it should remain unless reset
 - 'custom' prompt formula generates output without being saved is able to be executed consecutively (3 times) and same formula will be saved
 - saved prompt formula is able to be reloaded
 - saved prompt formula is able to be deleted
 - saved prompt formula is able to edited and resaved

**Output quality:** 8/10
**Correctness:** Did what was asked. Had to modify agent.md for storage. 
**Next iteraton**Refinement to each combination element to improve future prompts required. Also need to consider variation generation e.g. graphic design -> poster generate 25/50/75/100 variants and lock them. Also add filtering to saved by industry and quantity saved. 
**Constraint adherence:** 
**Pattern consistency:** N/A (first feature)
**Edit effort:** ~0% ()
**Action:** Works on selection of industry however need to consider allowing selection and locking of field e.g. deliverable-> business card and expansion of fields present under industry as currently the scope generate with is limited and unpolished