import type { projectStories } from './portfolio';

export type Draft = Pick<(typeof projectStories)[number], 'summary' | 'layers' | 'flow' | 'tools' | 'details'>;
const groups = [
  ['layers', 'Layer name', 80], ['flow', 'Request step', 120],
  ['tools', 'Technology stack', 120], ['details', 'Description', 600],
] as const;

export function fields(draft: Draft) {
  return [
    { name: 'summary', label: 'Case study summary', value: draft.summary, limit: 800, layer: 0 },
    ...draft.layers.flatMap((_, index) => groups.map(([group, label, limit]) => ({
      name: group + index, label, value: draft[group][index], limit, layer: index + 1,
    }))),
  ];
}
