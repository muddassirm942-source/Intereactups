export interface CircleDetail {
  id: string;
  slug: string;
  title: string;
  cadence: 'Weekly' | 'Monthly';
  summary: string;
  description: string;
  disciplines: string[];
  schedule: string;
}

export const DISCIPLINE_OPTIONS = [
  'Engineering',
  'Medical',
  'Law',
  'Management',
  'Commerce',
  'Arts & Sciences',
  'Working professionals',
  'Founders',
] as const;

export const CIRCLES_LIST: CircleDetail[] = [
  {
    id: 'weekly-speaking',
    slug: 'weekly-speaking',
    title: 'Weekly · Public Speaking',
    cadence: 'Weekly',
    summary: 'Live speaking prompts and peer feedback.',
    description:
      'A supportive weekly session where members practice impromptu topics, structured talks, and calm delivery with constructive peer feedback.',
    disciplines: [...DISCIPLINE_OPTIONS],
    // TODO: verify weekly public speaking schedule
    schedule: 'Schedule coming soon',
  },
  {
    id: 'stage-fear-lab',
    slug: 'stage-fear-lab',
    title: '100% Free · Stage Fear Lab',
    cadence: 'Weekly',
    summary: 'Supportive cohorts with zero fees.',
    description:
      'Small-group stage fear cohorts built to help first-time speakers overcome hesitation, pace their breathing, and speak clearly in front of peers.',
    disciplines: [...DISCIPLINE_OPTIONS],
    // TODO: verify stage fear lab cohort schedule
    schedule: 'Schedule coming soon',
  },
  {
    id: 'global-meets',
    slug: 'global-meets',
    title: 'Monthly · Global Meets',
    cadence: 'Monthly',
    summary: 'Connect with speakers across campuses.',
    description:
      'Monthly cross-campus and international sessions bringing students, working professionals, and founders together for open discussions and networking.',
    disciplines: [...DISCIPLINE_OPTIONS],
    // TODO: verify monthly global meets schedule
    schedule: 'Schedule coming soon',
  },
  {
    id: 'connect-circle',
    slug: 'connect-circle',
    title: 'Connect Circle',
    cadence: 'Weekly',
    summary: 'Curated wellness circles · 10–12 peers.',
    description:
      'Do you want to make friends? Connect with genuine, supportive student builders in curated wellness circles of 10–12 peers—100% free.',
    disciplines: [...DISCIPLINE_OPTIONS],
    // TODO: verify Connect Circle session schedule
    schedule: 'Schedule coming soon',
  },
];

export function getCircleBySlug(slug: string): CircleDetail | undefined {
  return CIRCLES_LIST.find((c) => c.slug === slug || c.id === slug);
}
