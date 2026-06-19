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
import { article, capitalize, fillTemplate, pick, pickDistinctPair, type RandomFn } from './random';
import type { RecipeResult } from './types';

function cityCountryLabel(citySeedIndex: number): string {
  const city = cities[citySeedIndex];
  const country = countries.find((candidate) => candidate.value === city.parent);
  return country ? country.label : '';
}

function buildBrandingPrompt(rand: RandomFn): RecipeResult {
  const deliverable = pick(brandingDeliverables, rand);
  const businessType = pick(businessTypes, rand);
  const audience = pick(targetAudienceOptions, rand);
  const style = pick(visualStyles, rand);
  const city = pick(cities, rand);
  const businessName = pick(businessNames, rand);
  const applicationClause = pick(brandingApplicationClauses, rand);
  const colour = pick(colours, rand);

  const businessTypeLabel = businessType.item.label.toLowerCase();
  const deliverableLabel = deliverable.item.label;

  const basic = `${capitalize('design')} ${article(deliverableLabel)} ${deliverableLabel} for ${article(businessTypeLabel)} ${businessTypeLabel}.`;

  const sentenceOne = `${capitalize('design')} ${article(style.item.label)} ${style.item.label} ${deliverableLabel} for ${article(businessTypeLabel)} ${businessTypeLabel} from ${city.item.label}, ${cityCountryLabel(city.index)}, called ${businessName.item.label.toLowerCase()}.`;
  const sentenceTwo = `The ${deliverableLabel} will be ${fillTemplate(applicationClause.item.label, { colour: colour.item.label })}, for an audience of ${audience.item.label}.`;
  const advanced = `${sentenceOne} ${sentenceTwo}`;

  return {
    deliverable: deliverableLabel,
    basic,
    advanced,
    comboKey: `${deliverable.index}-${businessType.index}-${audience.index}`,
    comboSpaceSize: brandingDeliverables.length * businessTypes.length * targetAudienceOptions.length,
  };
}

function buildGraphicPrompt(rand: RandomFn): RecipeResult {
  const deliverable = pick(graphicDeliverables, rand);
  const businessType = pick(businessTypes, rand);
  const audience = pick(targetAudienceOptions, rand);
  const style = pick(visualStyles, rand);
  const colour = pick(colours, rand);
  const motif = pick(graphicVisualMotifs, rand);

  const businessTypeLabel = businessType.item.label.toLowerCase();
  const deliverableLabel = deliverable.item.label;

  const basic = `${capitalize('design')} ${article(deliverableLabel)} ${deliverableLabel} for ${article(businessTypeLabel)} ${businessTypeLabel}.`;

  const sentenceOne = `${capitalize('design')} ${article(style.item.label)} ${style.item.label} ${deliverableLabel} for ${article(businessTypeLabel)} ${businessTypeLabel}.`;
  const sentenceTwo = `The design must include the colour ${colour.item.label} and feature ${article('image')} image inspired by ${motif.item.label}, aimed at ${audience.item.label}.`;
  const advanced = `${sentenceOne} ${sentenceTwo}`;

  return {
    deliverable: deliverableLabel,
    basic,
    advanced,
    comboKey: `${deliverable.index}-${businessType.index}-${audience.index}`,
    comboSpaceSize: graphicDeliverables.length * businessTypes.length * targetAudienceOptions.length,
  };
}

function buildEditorialPrompt(rand: RandomFn): RecipeResult {
  const deliverable = pick(editorialDeliverables, rand);
  const businessType = pick(businessTypes, rand);
  const focus = pick(editorialFocusClauses, rand);
  const businessName = pick(businessNames, rand);

  const businessTypeLabel = businessType.item.label.toLowerCase();
  const deliverableLabel = deliverable.item.label;

  const basic = `${capitalize('create')} ${article(deliverableLabel)} ${deliverableLabel} for ${article(businessTypeLabel)} ${businessTypeLabel}.`;
  const advanced = `${capitalize('create')} ${article(deliverableLabel)} ${deliverableLabel} for ${article(businessTypeLabel)} ${businessTypeLabel} called ${businessName.item.label.toLowerCase()}, for a target audience focused on ${focus.item.label}.`;

  return {
    deliverable: deliverableLabel,
    basic,
    advanced,
    comboKey: `${deliverable.index}-${businessType.index}-${focus.index}`,
    comboSpaceSize: editorialDeliverables.length * businessTypes.length * editorialFocusClauses.length,
  };
}

function buildUIPrompt(rand: RandomFn): RecipeResult {
  const deliverable = pick(uiDeliverables, rand);
  const businessType = pick(businessTypes, rand);
  const purpose = pick(uiPurposeClauses, rand);
  const style = pick(visualStyles, rand);

  const businessTypeLabel = businessType.item.label.toLowerCase();
  const deliverableLabel = deliverable.item.label;

  const basic = `${capitalize('design')} ${article(deliverableLabel)} ${deliverableLabel} for ${article(businessTypeLabel)} ${businessTypeLabel}.`;
  const advanced = `${capitalize('design')} ${article(style.item.label)} ${style.item.label} ${deliverableLabel} for ${article(businessTypeLabel)} ${businessTypeLabel} for ${purpose.item.label}.`;

  return {
    deliverable: deliverableLabel,
    basic,
    advanced,
    comboKey: `${deliverable.index}-${businessType.index}-${purpose.index}`,
    comboSpaceSize: uiDeliverables.length * businessTypes.length * uiPurposeClauses.length,
  };
}

function buildMotionPrompt(rand: RandomFn): RecipeResult {
  const deliverable = pick(motionDeliverables, rand);
  const country = pick(countries, rand);
  const issue = pick(motionIssues, rand);
  const dataClause = pick(motionDataClauses, rand);

  const countryLabel = country.item.label.toLowerCase();
  const deliverableLabel = deliverable.item.label;

  const basic = `${capitalize('animate')} ${article(deliverableLabel)} ${deliverableLabel} about ${countryLabel}.`;
  const advanced = `${capitalize('animate')} ${article(deliverableLabel)} ${deliverableLabel} about ${countryLabel}'s ${issue.item.label}, ${dataClause.item.label}.`;

  return {
    deliverable: deliverableLabel,
    basic,
    advanced,
    comboKey: `${deliverable.index}-${country.index}-${issue.index}`,
    comboSpaceSize: motionDeliverables.length * countries.length * motionIssues.length,
  };
}

function buildAnimationPrompt(rand: RandomFn): RecipeResult {
  const dimension = pick(animationDimensions, rand);
  const colourTrait = pick(animationColourTraits, rand);
  const [animal, targetAnimal] = pickDistinctPair(animationSubjects, rand);
  const action = pick(animationActions, rand);
  const setting = pick(animationSettings, rand);

  const deliverableLabel = `${dimension.item.label} ${colourTrait.item.label} ${animal.item.label}`;
  const actionPhrase = fillTemplate(action.item.label, {
    article: article(targetAnimal.item.label),
    target: targetAnimal.item.label,
  });

  const basic = `${capitalize('animate')} ${article(deliverableLabel)} ${deliverableLabel} ${actionPhrase}.`;
  const advanced = `${capitalize('animate')} ${article(deliverableLabel)} ${deliverableLabel} ${actionPhrase} ${setting.item.label}.`;

  return {
    deliverable: deliverableLabel,
    basic,
    advanced,
    comboKey: `${dimension.index}-${colourTrait.index}-${animal.index}-${action.index}-${targetAnimal.index}`,
    comboSpaceSize:
      animationDimensions.length *
      animationColourTraits.length *
      animationSubjects.length *
      animationActions.length *
      (animationSubjects.length - 1),
  };
}

function buildIllustrationPrompt(rand: RandomFn): RecipeResult {
  const deliverable = pick(illustrationDeliverables, rand);
  const theme = pick(illustrationThemes, rand);
  const behaviour = pick(illustrationBehaviourClauses, rand);

  const deliverableLabel = deliverable.item.label;
  const themeLabel = theme.item.label;

  const basic = `${capitalize('create')} ${article(deliverableLabel)} ${deliverableLabel} about ${themeLabel}.`;
  const advanced = `${capitalize('create')} ${article(deliverableLabel)} ${deliverableLabel} about ${themeLabel} ${behaviour.item.label}.`;

  return {
    deliverable: deliverableLabel,
    basic,
    advanced,
    comboKey: `${deliverable.index}-${theme.index}-${behaviour.index}`,
    comboSpaceSize: illustrationDeliverables.length * illustrationThemes.length * illustrationBehaviourClauses.length,
  };
}

function buildConceptualPrompt(rand: RandomFn): RecipeResult {
  const deliverable = pick(conceptualDeliverables, rand);
  const archetype = pick(conceptualArchetypes, rand);
  const [buildTraitForArchetype, buildTraitForSentence] = pickDistinctPair(conceptualBuildTraits, rand);
  const hairTrait = pick(conceptualHairTraits, rand);

  const deliverableLabel = deliverable.item.label;
  const archetypeLabel = archetype.item.label;

  const basic = `${capitalize('design')} ${article(deliverableLabel)} ${deliverableLabel} for ${article(archetypeLabel)} ${archetypeLabel}.`;
  const advanced = `${capitalize('design')} ${article(deliverableLabel)} ${deliverableLabel} for ${article(buildTraitForArchetype.item.label)} ${buildTraitForArchetype.item.label} ${archetypeLabel} that is ${buildTraitForSentence.item.label} of build and has ${hairTrait.item.label}.`;

  return {
    deliverable: deliverableLabel,
    basic,
    advanced,
    comboKey: `${deliverable.index}-${archetype.index}-${hairTrait.index}`,
    comboSpaceSize: conceptualDeliverables.length * conceptualArchetypes.length * conceptualHairTraits.length,
  };
}

export const recipes: Readonly<Record<Industry, (rand: RandomFn) => RecipeResult>> = {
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
