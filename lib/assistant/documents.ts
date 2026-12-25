import { projectStories } from '../portfolio';

export const documents = projectStories.map(story => ({
  id: story.id,
  name: story.name,
  sections: [
    ['Overview', story.summary],
    ['Problem', story.challenge],
    ['Implementation', story.scope],
    ['Design decision', story.decision],
    ['Technology', story.stack.join(', ')],
    ...story.layers.map((layer, i) => [layer, story.details[i]]),
  ],
}));

const common = new Set('the a an of to in at and on by as it or i he his my is are was were can you how what do does did has have for this that their which with about from where when why used use'.split(' '));
const synonyms: Record<string, string> = {
  tools: 'technology', technologies: 'technology', stack: 'technology', tech: 'technology',
  challenge: 'problem', challenges: 'problem', approach: 'decision', decisions: 'decision',
  contribution: 'implementation', implement: 'implementation', build: 'implementation',
  built: 'implementation', database: 'postgresql', store: 'storage', stored: 'storage',
};

export function words(text: string) {
  return (text.toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter(term => term.length > 1 && !common.has(term))
    .map(term => Object.hasOwn(synonyms, term) ? synonyms[term] : term.replace(/(?<!s)s$/, ''));
}

export function findSection(id: string, question: string) {
  const doc = documents.find(item => item.id === id);
  if (!doc) return;
  const terms = new Set(words(question));
  const ranked = doc.sections.map(([title, text], index) => {
    const label = new Set(words(title));
    const body = new Set(words(text));
    let score = 0;
    for (const term of terms) {
      if (label.has(term)) score += 3;
      if (body.has(term)) score++;
    }
    return { title, text, score, index };
  }).sort((a, b) => b.score - a.score);
  return ranked[0]?.score ? ranked[0] : undefined;
}
