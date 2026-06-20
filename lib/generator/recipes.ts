import { Industry } from '../types';
import {
  businessTypes,
  businessNames,
  cities,
  countries,
  targetAudienceOptions,
  colours,
  visualStyles,
  brandingDeliverables,
  brandingApplicationClauses,
  graphicDeliverables,
  graphicVisualMotifs,
  editorialDeliverables,
  editorialFocusClauses,
  uiDeliverables,
  uiPurposeClauses,
  motionDeliverables,
  motionIssues,
  motionDataClauses,
  animationDimensions,
  animationSubjects,
  animationColourTraits,
  animationActions,
  animationSettings,
  illustrationDeliverables,
  illustrationThemes,
  illustrationBehaviourClauses,
  conceptualDeliverables,
  conceptualArchetypes,
  conceptualBuildTraits,
  conceptualHairTraits,
} from '../seed-data';
import { article, capitalize, resolveDistinctPair, resolveField, type RandomFn } from './random';
import { field, text } from './segments';
import type { FieldLocks, PromptSegment, RecipeResult } from './types';

function cityCountryLabel(citySeedIndex: number): string {
  const city = cities[citySeedIndex];
  const country = countries.find((candidate) => candidate.value === city.parent);
  return country ? country.label : '';
}

function buildBrandingPrompt(rand: RandomFn, locks: FieldLocks): RecipeResult {
  const deliverable = resolveField('deliverable', brandingDeliverables, rand, locks);
  const businessType = resolveField('businessType', businessTypes, rand, locks);
  const audience = resolveField('audience', targetAudienceOptions, rand, locks);
  const style = resolveField('style', visualStyles, rand, locks);
  const city = resolveField('city', cities, rand, locks);
  const businessName = resolveField('businessName', businessNames, rand, locks);
  const applicationClause = resolveField('applicationClause', brandingApplicationClauses, rand, locks);
  const colour = resolveField('colour', colours, rand, locks);

  const deliverableLabel = deliverable.item.label;
  const businessTypeLabel = businessType.item.label.toLowerCase();
  const businessNameLabel = businessName.item.label.toLowerCase();

  const basicSegments: PromptSegment[] = [
    text(`${capitalize('design')} ${article(deliverableLabel)} `),
    field('deliverable', deliverableLabel, deliverable.index),
    text(` for ${article(businessTypeLabel)} `),
    field('businessType', businessTypeLabel, businessType.index),
    text('.'),
  ];

  const advancedSegments: PromptSegment[] = [
    text(`${capitalize('design')} ${article(style.item.label)} `),
    field('style', style.item.label, style.index),
    text(' '),
    field('deliverable', deliverableLabel, deliverable.index),
    text(` for ${article(businessTypeLabel)} `),
    field('businessType', businessTypeLabel, businessType.index),
    text(' from '),
    field('city', city.item.label, city.index),
    text(`, ${cityCountryLabel(city.index)}, called `),
    field('businessName', businessNameLabel, businessName.index),
    text(`. The ${deliverableLabel} will be `),
    field('applicationClause', applicationClause.item.label, applicationClause.index),
    text(' coloured '),
    field('colour', colour.item.label, colour.index),
    text(', for an audience of '),
    field('audience', audience.item.label, audience.index),
    text('.'),
  ];

  return {
    deliverable: deliverableLabel,
    basicSegments,
    advancedSegments,
    comboKey: `${deliverable.index}-${businessType.index}-${audience.index}`,
    comboSpaceSize: brandingDeliverables.length * businessTypes.length * targetAudienceOptions.length,
  };
}

function buildGraphicPrompt(rand: RandomFn, locks: FieldLocks): RecipeResult {
  const deliverable = resolveField('deliverable', graphicDeliverables, rand, locks);
  const businessType = resolveField('businessType', businessTypes, rand, locks);
  const audience = resolveField('audience', targetAudienceOptions, rand, locks);
  const style = resolveField('style', visualStyles, rand, locks);
  const colour = resolveField('colour', colours, rand, locks);
  const motif = resolveField('motif', graphicVisualMotifs, rand, locks);

  const deliverableLabel = deliverable.item.label;
  const businessTypeLabel = businessType.item.label.toLowerCase();

  const basicSegments: PromptSegment[] = [
    text(`${capitalize('design')} ${article(deliverableLabel)} `),
    field('deliverable', deliverableLabel, deliverable.index),
    text(` for ${article(businessTypeLabel)} `),
    field('businessType', businessTypeLabel, businessType.index),
    text('.'),
  ];

  const advancedSegments: PromptSegment[] = [
    text(`${capitalize('design')} ${article(style.item.label)} `),
    field('style', style.item.label, style.index),
    text(' '),
    field('deliverable', deliverableLabel, deliverable.index),
    text(` for ${article(businessTypeLabel)} `),
    field('businessType', businessTypeLabel, businessType.index),
    text('. The design must include the colour '),
    field('colour', colour.item.label, colour.index),
    text(` and feature ${article('image')} image inspired by `),
    field('motif', motif.item.label, motif.index),
    text(', aimed at '),
    field('audience', audience.item.label, audience.index),
    text('.'),
  ];

  return {
    deliverable: deliverableLabel,
    basicSegments,
    advancedSegments,
    comboKey: `${deliverable.index}-${businessType.index}-${audience.index}`,
    comboSpaceSize: graphicDeliverables.length * businessTypes.length * targetAudienceOptions.length,
  };
}

function buildEditorialPrompt(rand: RandomFn, locks: FieldLocks): RecipeResult {
  const deliverable = resolveField('deliverable', editorialDeliverables, rand, locks);
  const businessType = resolveField('businessType', businessTypes, rand, locks);
  const focus = resolveField('focus', editorialFocusClauses, rand, locks);
  const businessName = resolveField('businessName', businessNames, rand, locks);

  const deliverableLabel = deliverable.item.label;
  const businessTypeLabel = businessType.item.label.toLowerCase();
  const businessNameLabel = businessName.item.label.toLowerCase();

  const basicSegments: PromptSegment[] = [
    text(`${capitalize('create')} ${article(deliverableLabel)} `),
    field('deliverable', deliverableLabel, deliverable.index),
    text(` for ${article(businessTypeLabel)} `),
    field('businessType', businessTypeLabel, businessType.index),
    text('.'),
  ];

  const advancedSegments: PromptSegment[] = [
    text(`${capitalize('create')} ${article(deliverableLabel)} `),
    field('deliverable', deliverableLabel, deliverable.index),
    text(` for ${article(businessTypeLabel)} `),
    field('businessType', businessTypeLabel, businessType.index),
    text(' called '),
    field('businessName', businessNameLabel, businessName.index),
    text(', for a target audience focused on '),
    field('focus', focus.item.label, focus.index),
    text('.'),
  ];

  return {
    deliverable: deliverableLabel,
    basicSegments,
    advancedSegments,
    comboKey: `${deliverable.index}-${businessType.index}-${focus.index}`,
    comboSpaceSize: editorialDeliverables.length * businessTypes.length * editorialFocusClauses.length,
  };
}

function buildUIPrompt(rand: RandomFn, locks: FieldLocks): RecipeResult {
  const deliverable = resolveField('deliverable', uiDeliverables, rand, locks);
  const businessType = resolveField('businessType', businessTypes, rand, locks);
  const purpose = resolveField('purpose', uiPurposeClauses, rand, locks);
  const style = resolveField('style', visualStyles, rand, locks);

  const deliverableLabel = deliverable.item.label;
  const businessTypeLabel = businessType.item.label.toLowerCase();

  const basicSegments: PromptSegment[] = [
    text(`${capitalize('design')} ${article(deliverableLabel)} `),
    field('deliverable', deliverableLabel, deliverable.index),
    text(` for ${article(businessTypeLabel)} `),
    field('businessType', businessTypeLabel, businessType.index),
    text('.'),
  ];

  const advancedSegments: PromptSegment[] = [
    text(`${capitalize('design')} ${article(style.item.label)} `),
    field('style', style.item.label, style.index),
    text(' '),
    field('deliverable', deliverableLabel, deliverable.index),
    text(` for ${article(businessTypeLabel)} `),
    field('businessType', businessTypeLabel, businessType.index),
    text(' for '),
    field('purpose', purpose.item.label, purpose.index),
    text('.'),
  ];

  return {
    deliverable: deliverableLabel,
    basicSegments,
    advancedSegments,
    comboKey: `${deliverable.index}-${businessType.index}-${purpose.index}`,
    comboSpaceSize: uiDeliverables.length * businessTypes.length * uiPurposeClauses.length,
  };
}

function buildMotionPrompt(rand: RandomFn, locks: FieldLocks): RecipeResult {
  const deliverable = resolveField('deliverable', motionDeliverables, rand, locks);
  const country = resolveField('country', countries, rand, locks);
  const issue = resolveField('issue', motionIssues, rand, locks);
  const dataClause = resolveField('dataClause', motionDataClauses, rand, locks);

  const deliverableLabel = deliverable.item.label;
  const countryLabel = country.item.label.toLowerCase();

  const basicSegments: PromptSegment[] = [
    text(`${capitalize('animate')} ${article(deliverableLabel)} `),
    field('deliverable', deliverableLabel, deliverable.index),
    text(' about '),
    field('country', countryLabel, country.index),
    text('.'),
  ];

  const advancedSegments: PromptSegment[] = [
    text(`${capitalize('animate')} ${article(deliverableLabel)} `),
    field('deliverable', deliverableLabel, deliverable.index),
    text(' about '),
    field('country', countryLabel, country.index),
    text("'s "),
    field('issue', issue.item.label, issue.index),
    text(', '),
    field('dataClause', dataClause.item.label, dataClause.index),
    text('.'),
  ];

  return {
    deliverable: deliverableLabel,
    basicSegments,
    advancedSegments,
    comboKey: `${deliverable.index}-${country.index}-${issue.index}`,
    comboSpaceSize: motionDeliverables.length * countries.length * motionIssues.length,
  };
}

function buildAnimationPrompt(rand: RandomFn, locks: FieldLocks): RecipeResult {
  const dimension = resolveField('dimension', animationDimensions, rand, locks);
  const colourTrait = resolveField('colourTrait', animationColourTraits, rand, locks);
  const animal = resolveField('animal', animationSubjects, rand, locks);
  const action = resolveField('action', animationActions, rand, locks);
  const [, targetAnimal] = resolveDistinctPair(['animal', 'targetAnimal'], animationSubjects, rand, {
    ...locks,
    animal: animal.index,
  });
  const setting = resolveField('setting', animationSettings, rand, locks);

  const deliverableLabel = `${dimension.item.label} ${colourTrait.item.label} ${animal.item.label}`;
  const targetArticle = article(targetAnimal.item.label);

  const basicSegments: PromptSegment[] = [
    text(`${capitalize('animate')} ${article(deliverableLabel)} `),
    field('dimension', dimension.item.label, dimension.index),
    text(' '),
    field('colourTrait', colourTrait.item.label, colourTrait.index),
    text(' '),
    field('animal', animal.item.label, animal.index),
    text(' '),
    field('action', action.item.label, action.index),
    text(` ${targetArticle} `),
    field('targetAnimal', targetAnimal.item.label, targetAnimal.index),
    text('.'),
  ];

  const advancedSegments: PromptSegment[] = [
    ...basicSegments.slice(0, -1),
    text(' '),
    field('setting', setting.item.label, setting.index),
    text('.'),
  ];

  return {
    deliverable: deliverableLabel,
    basicSegments,
    advancedSegments,
    comboKey: `${dimension.index}-${colourTrait.index}-${animal.index}-${action.index}-${targetAnimal.index}`,
    comboSpaceSize:
      animationDimensions.length *
      animationColourTraits.length *
      animationSubjects.length *
      animationActions.length *
      (animationSubjects.length - 1),
  };
}

function buildIllustrationPrompt(rand: RandomFn, locks: FieldLocks): RecipeResult {
  const deliverable = resolveField('deliverable', illustrationDeliverables, rand, locks);
  const theme = resolveField('theme', illustrationThemes, rand, locks);
  const behaviour = resolveField('behaviour', illustrationBehaviourClauses, rand, locks);

  const deliverableLabel = deliverable.item.label;
  const themeLabel = theme.item.label;

  const basicSegments: PromptSegment[] = [
    text(`${capitalize('create')} ${article(deliverableLabel)} `),
    field('deliverable', deliverableLabel, deliverable.index),
    text(' about '),
    field('theme', themeLabel, theme.index),
    text('.'),
  ];

  const advancedSegments: PromptSegment[] = [
    text(`${capitalize('create')} ${article(deliverableLabel)} `),
    field('deliverable', deliverableLabel, deliverable.index),
    text(' about '),
    field('theme', themeLabel, theme.index),
    text(' '),
    field('behaviour', behaviour.item.label, behaviour.index),
    text('.'),
  ];

  return {
    deliverable: deliverableLabel,
    basicSegments,
    advancedSegments,
    comboKey: `${deliverable.index}-${theme.index}-${behaviour.index}`,
    comboSpaceSize: illustrationDeliverables.length * illustrationThemes.length * illustrationBehaviourClauses.length,
  };
}

function buildConceptualPrompt(rand: RandomFn, locks: FieldLocks): RecipeResult {
  const deliverable = resolveField('deliverable', conceptualDeliverables, rand, locks);
  const archetype = resolveField('archetype', conceptualArchetypes, rand, locks);
  const [buildTraitForArchetype, buildTraitForSentence] = resolveDistinctPair(
    ['buildTraitForArchetype', 'buildTraitForSentence'],
    conceptualBuildTraits,
    rand,
    locks
  );
  const hairTrait = resolveField('hairTrait', conceptualHairTraits, rand, locks);

  const deliverableLabel = deliverable.item.label;
  const archetypeLabel = archetype.item.label;

  const basicSegments: PromptSegment[] = [
    text(`${capitalize('design')} ${article(deliverableLabel)} `),
    field('deliverable', deliverableLabel, deliverable.index),
    text(` for ${article(archetypeLabel)} `),
    field('archetype', archetypeLabel, archetype.index),
    text('.'),
  ];

  const advancedSegments: PromptSegment[] = [
    text(`${capitalize('design')} ${article(deliverableLabel)} `),
    field('deliverable', deliverableLabel, deliverable.index),
    text(` for ${article(buildTraitForArchetype.item.label)} `),
    field('buildTraitForArchetype', buildTraitForArchetype.item.label, buildTraitForArchetype.index),
    text(' '),
    field('archetype', archetypeLabel, archetype.index),
    text(' that is '),
    field('buildTraitForSentence', buildTraitForSentence.item.label, buildTraitForSentence.index),
    text(' of build and has '),
    field('hairTrait', hairTrait.item.label, hairTrait.index),
    text('.'),
  ];

  return {
    deliverable: deliverableLabel,
    basicSegments,
    advancedSegments,
    comboKey: `${deliverable.index}-${archetype.index}-${hairTrait.index}`,
    comboSpaceSize: conceptualDeliverables.length * conceptualArchetypes.length * conceptualHairTraits.length,
  };
}

export const recipes: Readonly<Record<Industry, (rand: RandomFn, locks: FieldLocks) => RecipeResult>> = {
  [Industry.Branding]: buildBrandingPrompt,
  [Industry.Graphic]: buildGraphicPrompt,
  [Industry.Editorial]: buildEditorialPrompt,
  [Industry.UI]: buildUIPrompt,
  [Industry.Motion]: buildMotionPrompt,
  [Industry.Animation]: buildAnimationPrompt,
  [Industry.Illustration]: buildIllustrationPrompt,
  [Industry.Conceptual]: buildConceptualPrompt,
};

export const deliverableLabelsByIndustry: Readonly<Record<Industry, readonly string[]>> = {
  [Industry.Branding]: brandingDeliverables.map((option) => option.label),
  [Industry.Graphic]: graphicDeliverables.map((option) => option.label),
  [Industry.Editorial]: editorialDeliverables.map((option) => option.label),
  [Industry.UI]: uiDeliverables.map((option) => option.label),
  [Industry.Motion]: motionDeliverables.map((option) => option.label),
  [Industry.Animation]: [],
  [Industry.Illustration]: illustrationDeliverables.map((option) => option.label),
  [Industry.Conceptual]: conceptualDeliverables.map((option) => option.label),
};

/** The lockable field keys each industry's recipe exposes, per mode — must mirror the field() calls above */
export const lockableFieldKeysByMode: Readonly<Record<Industry, { basic: readonly string[]; advanced: readonly string[] }>> = {
  [Industry.Branding]: {
    basic: ['deliverable', 'businessType'],
    advanced: ['style', 'deliverable', 'businessType', 'city', 'businessName', 'applicationClause', 'colour', 'audience'],
  },
  [Industry.Graphic]: {
    basic: ['deliverable', 'businessType'],
    advanced: ['style', 'deliverable', 'businessType', 'colour', 'motif', 'audience'],
  },
  [Industry.Editorial]: {
    basic: ['deliverable', 'businessType'],
    advanced: ['deliverable', 'businessType', 'businessName', 'focus'],
  },
  [Industry.UI]: {
    basic: ['deliverable', 'businessType'],
    advanced: ['style', 'deliverable', 'businessType', 'purpose'],
  },
  [Industry.Motion]: {
    basic: ['deliverable', 'country'],
    advanced: ['deliverable', 'country', 'issue', 'dataClause'],
  },
  [Industry.Animation]: {
    basic: ['dimension', 'colourTrait', 'animal', 'action', 'targetAnimal'],
    advanced: ['dimension', 'colourTrait', 'animal', 'action', 'targetAnimal', 'setting'],
  },
  [Industry.Illustration]: {
    basic: ['deliverable', 'theme'],
    advanced: ['deliverable', 'theme', 'behaviour'],
  },
  [Industry.Conceptual]: {
    basic: ['deliverable', 'archetype'],
    advanced: ['deliverable', 'buildTraitForArchetype', 'archetype', 'buildTraitForSentence', 'hairTrait'],
  },
};
