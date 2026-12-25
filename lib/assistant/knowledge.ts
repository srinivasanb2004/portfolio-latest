import { certifications, experience, projects, projectStories, skillGroups } from '../portfolio';

export type Passage = {
  id: string;
  label: string;
  href: string;
  keywords: string;
  text: string;
};

const resume = '/Srinivasan_Resume.pdf';
const current = experience[0];

const projectNotes: Passage[] = projects.map(project => {
  const story = projectStories.find(item => item.id === project.id);
  const notes = story ? [story.challenge, story.decision, story.flow.join(' → ') + '.', ...story.details] : [];
  return {
    id: project.id,
    label: story?.name ?? project.title,
    href: story ? '/#study-' + story.id : '/#project-' + project.id,
    keywords: [project.id, project.title, ...project.tech, ...(story?.layers ?? [])].join(' '),
    text: [project.description, 'Built with ' + project.tech.join(', ') + '.', ...notes].join(' '),
  };
});

export const passages: Passage[] = [
  ...projectNotes,
  {
    id: 'lab', label: 'AI Lab', href: '/#ai-lab',
    keywords: 'playground demos',
    text: 'Try document search, receipt recognition, text summarization or project matching in the AI Lab.',
  },
  {
    id: 'profile', label: 'About Srinivasan', href: '/#about',
    keywords: 'who is srinivasan introduce yourself bio background about profile',
    text: 'Srinivasan B is a full stack and AI developer in Coimbatore, India. He works on DigiGold storefronts and admin tools at Twenty4 and built Wallet IQ to extract and categorize expenses from receipts.',
  },
  {
    id: 'hiring', label: 'Professional experience', href: '/#experience',
    keywords: 'hire hiring recruit recruiter candidate fit strengths',
    text: 'Srinivasan works as a ' + current.role + ' at ' + current.org + '. His work spans UI design, API development and database architecture. He has also built applications for teachers, online shoppers and expense tracking.',
  },
  {
    id: 'career', label: 'Experience', href: '/#experience',
    keywords: 'experience career company employment work history current job role employer internship',
    text: experience.map(item => item.role + ' at ' + item.org + ' (' + item.period + '). ' + item.description).join('\n\n'),
  },
  {
    id: 'skills', label: 'Tech stack', href: '/#skills',
    keywords: 'skill technology stack tool toolkit frontend backend database devops infrastructure',
    text: skillGroups.map(group => group.title + ' — ' + group.skills.join(', ')).join('\n'),
  },
  {
    id: 'projects', label: 'Featured projects', href: '/#projects',
    keywords: 'project portfolio application built build work examples',
    text: projects.map(project => '• ' + project.title).join('\n'),
  },
  {
    id: 'education', label: 'Education · Résumé', href: resume,
    keywords: 'degree education university college study graduation graduated percentage qualification',
    text: 'Srinivasan earned a B.Sc. in Information Technology at Sri Krishna Adithya College of Arts and Science, affiliated with Bharathiar University, in 2024. His résumé lists 85.8%.',
  },
  {
    id: 'certifications', label: 'Certifications', href: '/#experience',
    keywords: 'certificate certification course credentials nptel',
    text: certifications.map(item => item.title + ' — ' + item.issuer + ' (' + item.year + ')').join('\n'),
  },
  {
    id: 'contact', label: 'Contact', href: '/#contact',
    keywords: 'email phone mobile contact reach connect linkedin github location located based city live',
    text: 'Srinivasan is based in Coimbatore, Tamil Nadu, India. You can reach him at bsrinivasan2004@gmail.com or +91 6381296152. His contact section includes LinkedIn and GitHub.',
  },
  {
    id: 'interests', label: 'Interests', href: '/#about',
    keywords: 'hobby hobbies interest spare free basketball',
    text: 'Srinivasan enjoys reading, watching documentaries, playing basketball and learning new technologies. His interests include UI design, web development and open source.',
  },
  {
    id: 'resume', label: 'Open résumé', href: resume,
    keywords: 'resume cv download pdf',
    text: 'Open Srinivasan’s résumé below for his technical skills, projects, education and earlier experience.',
  },
  {
    id: 'awards', label: 'Achievements · Résumé', href: resume,
    keywords: 'award achievement outgoing research conference paper chatgpt',
    text: 'Srinivasan received the Best Outgoing Student award at Sri Krishna Adithya College of Arts and Science. He also presented a research paper on ChatGPT at an international conference in Mumbai.',
  },
  {
    id: 'languages', label: 'Languages · Résumé', href: resume,
    keywords: 'speak language tamil english',
    text: 'Srinivasan reads, writes and speaks English and Tamil.',
  },
  {
    id: 'internships', label: 'Earlier roles · Résumé', href: resume,
    keywords: 'knowillence hrh swiggy support earlier',
    text: 'His résumé lists a front-end internship at Knowillence Pvt. Ltd. in 2024–2025 and a customer support internship with HRH NEXT on the Swiggy backend team in 2022.',
  },
  {
    id: 'mail', label: 'Bulk mail · Résumé', href: resume,
    keywords: 'bulk mail mailer',
    text: 'His résumé describes a bulk email application built with Node.js, Express.js and MongoDB. It uses REST APIs to send email to multiple recipients.',
  },
];

const aliases: Record<string, string> = {
  projects: 'project', skills: 'skill', technologies: 'technology', tools: 'tool',
  certificates: 'certificate', certifications: 'certification', awards: 'award',
  achievements: 'achievement', languages: 'language', expenses: 'expense',
  databases: 'database', postgres: 'postgresql', internships: 'internship',
  intern: 'internship', ecomm: 'commerce', ecommerce: 'commerce', tripadvisor: 'travel',
};

function tokens(input: string) {
  const text = input.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/\b(next|node|react|express)\.?js\b/g, '$1')
    .replace(/\b(front|back)[ -]end\b/g, '$1end');
  return new Set((text.match(/[a-z0-9]+/g) ?? []).map(token => aliases[token] ?? token));
}

const skills = new Set(skillGroups.flatMap(group => group.skills.flatMap(skill => [...tokens(skill)])));
const technologies = projects.map(project => new Set(project.tech.flatMap(tech => [...tokens(tech)])));
const index = passages.map(passage => ({
  passage,
  keywords: tokens(passage.keywords),
  content: tokens(passage.text),
}));
const ignore = new Set('a about an and are as at be by can do does for from has have he her him his how i in is it its me of on or s that the their them there these this to us was we what when where which who why will with would you your full stack developer app application using use uses'.split(' '));

export function retrieve(question: string, previous?: string) {
  const query = tokens(question);
  const has = (...words: string[]) => words.some(word => query.has(word));
  const matches = (id: string) => passages.filter(item => item.id === id);
  const named = projectNotes.filter(project => {
    const names = tokens(project.label + ' ' + project.id);
    return [...names].some(name => !['ai', 'app', 'your', 'clone', 'management'].includes(name) && query.has(name));
  });
  if (named.length) return named;
  if (has('ocr', 'openai', 'receipt', 'receipts') || (has('ai') && has('project'))) return matches('expenses');
  if (has('playground') || (has('ai') && has('lab'))) return matches('lab');
  if (has('bulk')) return matches('mail');
  if (has('knowillence', 'swiggy', 'hrh')) return matches('internships');
  if (has('resume', 'cv') && !has('education', 'project', 'award', 'language', 'experience')) return matches('resume');

  if (previous && has('it', 'its', 'that', 'this', 'more') && projectNotes.some(p => p.id === previous)) {
    return matches(previous);
  }
  const technical = [...query].filter(token => token.length > 2 && technologies.some(group => group.has(token)));
  if (technical.length && has('project', 'built', 'which', 'apps')) {
    return projectNotes.filter((_, i) => technical.every(term => technologies[i].has(term)));
  }
  if (has('project', 'apps') && has('mongodb', 'mern')) return matches('mail');
  if (has('project', 'apps') && /\b(use|using|uses|with|written in)\s+\w/i.test(question)) return [];
  if (has('hire', 'hiring', 'recruiter', 'fit')) return matches('hiring');
  if (has('experience', 'career', 'employer', 'company', 'job', 'internship', 'role', 'current', 'twenty4', 'jewellery') ||
      /work(s|ing)? (for|at)|where .*work/i.test(question)) return matches('career');
  if (has('certificate','certification','course')) return matches('certifications');
  if (has('github','email','location','contact','reach','linkedin','phone')) return matches('contact');
  if (has('language') && !has('programming', 'coding')) return matches('languages');
  if (has('project', 'built', 'build', 'portfolio')) return matches('projects');
  if (has('skill', 'technology', 'stack', 'frontend', 'backend', 'devops', 'tool', 'programming') ||
      [...query].some(token => skills.has(token) && !['design','deployment','ai','git'].includes(token))) return matches('skills');
  if (technical.length) return projectNotes.filter((_, i) => technical.every(term => technologies[i].has(term)));
  if (has('yourself', 'introduce') || /^(who (is|are) (srinivasan|you|he)|tell me about (srinivasan|him|yourself)|what (does he|do you) do)/i.test(question)) return matches('profile');
  const terms = [...query].filter(term => !ignore.has(term) && term !== 'srinivasan');
  const ranked = index.map(({ passage, keywords, content }) => ({
    passage,
    score: terms.reduce((sum, term) => sum + (keywords.has(term) ? 4 : content.has(term) ? 1 : 0), 0),
  })).sort((a, b) => b.score - a.score);
  if (ranked[0].score >= 4) return [ranked[0].passage];
  if (has('work') && has('his','your','srinivasan')) return matches('career');
  if (/^(hi|hello|hey|srinivasan|about srinivasan)[ !?.]*$/i.test(question)) return matches('profile');
  return [];
}

export function localAnswer(sources: Passage[], question: string) {
  if (!sources.length) return 'I couldn’t find that in Srinivasan’s portfolio. Try a project name, a technology, or a question about his experience.';
  if (sources.length > 1) {
    return sources.map(source => {
      const project = projects.find(item => item.id === source.id);
      return source.label + ' — ' + project?.tech.join(', ');
    }).join('\n\n');
  }
  const [source] = sources;
  const project = projects.find(item => item.id === source.id);
  if (!project) return source.text;
  const story = projectStories.find(item => item.id === source.id);
  if (/stack|technolog|tools|built with/i.test(question)) return project.title + ' uses ' + project.tech.join(', ') + '.';
  if (story && /contribution|did he|did you|responsibilit/i.test(question)) return story.scope;
  if (story && /flow|process|request|architecture|how|more|work/i.test(question)) {
    return story.flow.join(' → ') + '\n\n' + story.details.join(' ');
  }
  if (story && /why|decision|challenge/i.test(question)) return story.challenge + ' ' + story.decision;
  return project.description + ' Built with ' + project.tech.join(', ') + '.';
}
