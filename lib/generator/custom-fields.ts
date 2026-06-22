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
import type { FieldOption } from '../types';
import { article, pick, type RandomFn } from './random';
import { field, text } from './segments';
import type { PromptSegment } from './types';

export interface CustomFieldResolution {
  /** Plain resolved value — used by the anchor field to pick "a"/"an" */
  readonly label: string;
  /** Ready-to-concatenate segments for this field's clause, including its own connector text */
  readonly segments: readonly PromptSegment[];
}

export interface CustomFieldDef {
  readonly key: string;
  /** Friendly name shown in the formula-builder picker and saved-formula chips */
  readonly displayLabel: string;
  /** The noun the sentence is built around — every other selected field renders as a trailing clause on it */
  readonly isAnchor: boolean;
  resolve(rand: RandomFn): CustomFieldResolution;
}

function anchorField(key: string, displayLabel: string, options: readonly FieldOption[]): CustomFieldDef {
  return {
    key,
    displayLabel,
    isAnchor: true,
    resolve: (rand) => {
      const picked = pick(options, rand);
      return { label: picked.item.label, segments: [field(key, picked.item.label, picked.index)] };
    },
  };
}

function modifierField(
  key: string,
  displayLabel: string,
  options: readonly FieldOption[],
  clause: (value: string, index: number) => readonly PromptSegment[]
): CustomFieldDef {
  return {
    key,
    displayLabel,
    isAnchor: false,
    resolve: (rand) => {
      const picked = pick(options, rand);
      return { label: picked.item.label, segments: clause(picked.item.label, picked.index) };
    },
  };
}

function cityCountryLabel(citySeedIndex: number): string {
  const city = cities[citySeedIndex];
  const country = countries.find((candidate) => candidate.value === city.parent);
  return country ? country.label : '';
}

/** Verb each industry's anchor sentence opens with, mirroring the existing recipes' basic segments */
export const customVerbByIndustry: Readonly<Record<Industry, string>> = {
  [Industry.Branding]: 'design',
  [Industry.Graphic]: 'design',
  [Industry.Editorial]: 'create',
  [Industry.UI]: 'design',
  [Industry.Motion]: 'animate',
  [Industry.Animation]: 'animate',
  [Industry.Illustration]: 'create',
  [Industry.Conceptual]: 'design',
};

/**
 * Per-industry custom field registry, in canonical (grammar) order. The user can select any
 * subset in any order via the formula builder — generation always walks this fixed order so
 * output stays grammatical regardless of selection order.
 */
export const customFieldDefs: Readonly<Record<Industry, readonly CustomFieldDef[]>> = {
  [Industry.Branding]: [
    anchorField('deliverable', 'Deliverable', brandingDeliverables),
    modifierField('style', 'Style', visualStyles, (v, i) => [text('in a '), field('style', v, i), text(' style')]),
    modifierField('businessType', 'Business type', businessTypes, (v, i) => [
      text(`for ${article(v)} `),
      field('businessType', v, i),
    ]),
    modifierField('city', 'City', cities, (v, i) => [
      text('from '),
      field('city', v, i),
      text(`, ${cityCountryLabel(i)}`),
    ]),
    modifierField('businessName', 'Business name', businessNames, (v, i) => [
      text('called '),
      field('businessName', v, i),
    ]),
    modifierField('applicationClause', 'Application', brandingApplicationClauses, (v, i) => [
      text('to be '),
      field('applicationClause', v, i),
    ]),
    modifierField('colour', 'Colour', colours, (v, i) => [text('coloured '), field('colour', v, i)]),
    modifierField('audience', 'Audience', targetAudienceOptions, (v, i) => [
      text('for an audience of '),
      field('audience', v, i),
    ]),
  ],
  [Industry.Graphic]: [
    anchorField('deliverable', 'Deliverable', graphicDeliverables),
    modifierField('style', 'Style', visualStyles, (v, i) => [text('in a '), field('style', v, i), text(' style')]),
    modifierField('businessType', 'Business type', businessTypes, (v, i) => [
      text(`for ${article(v)} `),
      field('businessType', v, i),
    ]),
    modifierField('colour', 'Colour', colours, (v, i) => [
      text('featuring the colour '),
      field('colour', v, i),
    ]),
    modifierField('motif', 'Motif', graphicVisualMotifs, (v, i) => [
      text('inspired by '),
      field('motif', v, i),
    ]),
    modifierField('audience', 'Audience', targetAudienceOptions, (v, i) => [
      text('for an audience of '),
      field('audience', v, i),
    ]),
  ],
  [Industry.Editorial]: [
    anchorField('deliverable', 'Deliverable', editorialDeliverables),
    modifierField('businessType', 'Business type', businessTypes, (v, i) => [
      text(`for ${article(v)} `),
      field('businessType', v, i),
    ]),
    modifierField('businessName', 'Business name', businessNames, (v, i) => [
      text('called '),
      field('businessName', v, i),
    ]),
    modifierField('focus', 'Focus', editorialFocusClauses, (v, i) => [
      text('focused on '),
      field('focus', v, i),
    ]),
  ],
  [Industry.UI]: [
    anchorField('deliverable', 'Deliverable', uiDeliverables),
    modifierField('style', 'Style', visualStyles, (v, i) => [text('in a '), field('style', v, i), text(' style')]),
    modifierField('businessType', 'Business type', businessTypes, (v, i) => [
      text(`for ${article(v)} `),
      field('businessType', v, i),
    ]),
    modifierField('purpose', 'Purpose', uiPurposeClauses, (v, i) => [text('for '), field('purpose', v, i)]),
  ],
  [Industry.Motion]: [
    anchorField('deliverable', 'Deliverable', motionDeliverables),
    modifierField('country', 'Country', countries, (v, i) => [text('about '), field('country', v, i)]),
    modifierField('issue', 'Issue', motionIssues, (v, i) => [
      text(`about ${article(v)} `),
      field('issue', v, i),
    ]),
    modifierField('dataClause', 'Data angle', motionDataClauses, (v, i) => [field('dataClause', v, i)]),
  ],
  [Industry.Animation]: [
    anchorField('animal', 'Animal', animationSubjects),
    modifierField('dimension', 'Dimension', animationDimensions, (v, i) => [
      text('rendered in '),
      field('dimension', v, i),
    ]),
    modifierField('colourTrait', 'Colour', animationColourTraits, (v, i) => [
      text('coloured '),
      field('colourTrait', v, i),
    ]),
    {
      key: 'interaction',
      displayLabel: 'Interaction',
      isAnchor: false,
      resolve: (rand) => {
        const action = pick(animationActions, rand);
        const target = pick(animationSubjects, rand);
        return {
          label: `${action.item.label} ${target.item.label}`,
          segments: [
            field('action', action.item.label, action.index),
            text(` ${article(target.item.label)} `),
            field('targetAnimal', target.item.label, target.index),
          ],
        };
      },
    },
    modifierField('setting', 'Setting', animationSettings, (v, i) => [field('setting', v, i)]),
  ],
  [Industry.Illustration]: [
    anchorField('deliverable', 'Deliverable', illustrationDeliverables),
    modifierField('theme', 'Theme', illustrationThemes, (v, i) => [text('about '), field('theme', v, i)]),
    modifierField('behaviour', 'Behaviour', illustrationBehaviourClauses, (v, i) => [
      field('behaviour', v, i),
    ]),
  ],
  [Industry.Conceptual]: [
    anchorField('deliverable', 'Deliverable', conceptualDeliverables),
    modifierField('archetype', 'Archetype', conceptualArchetypes, (v, i) => [
      text(`for ${article(v)} `),
      field('archetype', v, i),
    ]),
    modifierField('buildTrait', 'Build', conceptualBuildTraits, (v, i) => [
      text('that is '),
      field('buildTrait', v, i),
      text(' of build'),
    ]),
    modifierField('hairTrait', 'Hair colour', conceptualHairTraits, (v, i) => [
      text('that has '),
      field('hairTrait', v, i),
    ]),
  ],
};
