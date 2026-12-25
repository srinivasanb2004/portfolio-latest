import { projectStories, projects, experience, skillGroups } from './portfolio';

const aliases: Record<string, string> = { about: 'whoami', skills: 'stack', cls: 'clear' };
const commands = {
  whoami: { text: 'Srinivasan B · Full Stack & AI Developer\nCoimbatore, India · Available for opportunities', href: '#about', label: 'About me' },
  building: { text: 'I build DigiGold storefronts and admin tools. I also work on receipt recognition and AI expense categorization.', href: '#projects', label: 'Explore my work' },
  stack: { text: skillGroups.map(group => group.title + ' — ' + group.skills.join(', ')).join('\n'), href: '#skills', label: 'Explore skills' },
  experience: { text: experience.map(item => item.role + '\n' + item.org + ' · ' + item.period).join('\n\n'), href: '#experience', label: 'Experience and certifications' },
  location: { text: 'Coimbatore, Tamil Nadu, India' },
  projects: { text: projects.map(p => 'open ' + p.id + '  →  ' + p.title).join('\n'), href: '#projects', label: 'Browse projects' },
  architecture: { text: 'Follow a request from the interface to the database.', href: '#engineering', label: 'Architecture explorer' },
  contact: { text: 'bsrinivasan2004@gmail.com', href: '#contact', label: 'Contact me' },
  resume: { text: 'Srinivasan B · Resume (PDF)', href: '/Srinivasan_Resume.pdf', label: 'Download resume', download: true },
  github: { text: 'Srinivasanb2004', href: 'https://github.com/Srinivasanb2004', label: 'Open GitHub' },
  linkedin: { text: 'Srinivasan B', href: 'https://www.linkedin.com/in/srinivasan2004/', label: 'Open LinkedIn' },
  recruiter: { text: 'Review my experience, skills and projects in one compact view.', href: '/recruiter', label: 'Open recruiter mode' },
  ai: { text: 'Ask SB.AI about my skills, projects or experience.', chat: true },
  lab: { text: 'Try document search, receipt OCR, summaries and project matching.', href: '#ai-lab', label: 'Visit AI Lab' },
  help: { text: 'Profile    about · location · building · skills · experience\nWork       projects · open <project> · architecture\nConnect    contact · github · linkedin · resume · recruiter\nExplore    ai · lab · whoami · stack\nSession    help · clear\n\nTry open wallet iq or open digigold.' },
};

export type Result = {
  text: string;
  href?: string;
  label?: string;
  download?: boolean;
  chat?: boolean;
  project?: string;
};

export const options = [...Object.keys(commands), ...Object.keys(aliases), ...projects.map(p => 'open ' + p.id)];

export function answer(raw: string): Result {
  const command = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  const key = Object.hasOwn(aliases, command) ? aliases[command] : command;
  if (Object.hasOwn(commands, key)) return commands[key as keyof typeof commands];
  if (key === 'open' || key.startsWith('open ')) {
    const name = key.slice(5);
    const project = projects.find(p => p.id === name || p.title.toLowerCase() === name);
    if (!project) return { text: 'Choose a project with open followed by its name.\n' + commands.projects.text };
    const story = projectStories.find(item => item.id === project.id);
    return {
      text: project.title + '\n' + project.description + '\n\n' + project.tech.join(' · '),
      href: story ? '#architecture-' + project.id : '#project-' + project.id,
      label: story ? 'Explore architecture' : 'View project',
      project: story?.id,
    };
  }
  return { text: 'Unknown command “' + command + '”. Type help to see available commands.' };
}
