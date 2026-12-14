export const projects = [

  {
    id: 'school',
    title: 'Full Stack School Management Application',
    description:
      'A full-stack school management application for teachers to manage attendance, students, marks, fees, reports, and academic records with a paper-register inspired interface.',
    tech: ['Next.js 15', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'JWT Auth', 'Vercel'],
    icon: 'FaDatabase',
    color: 'text-green-400',
    github: 'https://github.com/srinivasanb2004/smart-teacher-register.git',
    demo: 'https://smart-teacher-register-pej4.vercel.app/',
  },

  {
    id: 'nostra',
    title: 'NOSTRA-Mens Clothing E-Comm App',
    description:
      'A responsive e-commerce clothing app for browsing, searching, and shopping fashion products online.',
    tech: ['React', 'Next.js', 'TypeScript', 'Auth.js', 'Prisma'],
    icon: 'FaCode',
    color: 'text-yellow-400',
    github: 'https://github.com/srinivasanb2004/NOSTRA-ECOMMERCE-NEXT-JS.git',
    demo: 'https://nostra-mens-clothing.vercel.app/',
  },

  {
    id: 'expenses',
    title: 'AI-Powered Expense Tracker',
    description:
      'A smart expense tracking application powered by AI for automated categorization and insights.',
    tech: ['Next.js', 'Tailwind CSS','PostgreSQL', 'Supabase', 'Prisma','OCR', 'OpenAI API'],
    icon: 'FaCode',
    color: 'text-pink-400',
    github: 'https://github.com/srinivasanb2004/ai-expense-tracker.git',
    demo: 'https://ai-expense-tracker-sage-seven.vercel.app/',
  },

  {
    id: 'weather',
    title: 'Weather Forecast App',
    description:
      'Responsive weather application with live API data, search, humidity, and forecast details.',
    tech: ['React', 'Weather API', 'CSS', 'Javascript'],
    icon: 'FaCode',
    color: 'text-[#c9b38c]',
    github: 'https://github.com/srinivasanb2004/Weather-App.git',
    demo: 'https://weather-app-two-pi-85.vercel.app/',
  },

  {
    id: 'travel',
    title: 'TRIP ADVISOR CLONE',
    description:
      'A responsive travel discovery web app inspired by TripAdvisor.',
    tech: ['React', 'Next.js', 'Tailwind CSS', 'MySQL'],
    icon: 'FaDatabase',
    color: 'text-[#c9b38c]',
    github: 'https://github.com/srinivasanb2004/TRIPADVISOR-CLONE.git',
    demo: 'https://srinivasanb2004.github.io/TRIPADVISOR-CLONE/',
  },

  {
    id: 'greenden',
    title: 'GreenDen Plant your Dream!',
    description:
      'Plants which turns your home as garden.',
    tech: ['Node.js', 'Express', 'Nodemailer'],
    icon: 'FaServer',
    color: 'text-[#c9b38c]',
    github: 'https://github.com/srinivasanb2004/Greenden-Tailwind.git',
    demo: 'https://srinivasanb2004.github.io/Greenden-Tailwind/',
  },

] as const;

export const experience = [
  {
    role: 'Junior Full Stack Developer',
    org: 'Twenty4 Jewellery Pvt Ltd',
    period: 'Present',
    description:
      'Built and maintained full stack web applications using React, Next.js, Node.js, Express, and MongoDB — handling everything from UI design to API development and database architecture.',
  },

  {
    role: 'Full stack developer intern',
    org: 'Error Makes Clever Academy',
    period: 'October 2024- December 2024',
    description:
      'Developed and styled interactive web interfaces with React, Next.js, and Tailwind CSS — implementing animations, responsive layouts, and pixel-perfect UI from design mockups.',
  },
];


export const certifications = [
  {
    title: 'Full Stack MERN Development',
    issuer: 'Error Makes Clever Academy',
    year: '2024',
  },

  {
    title: 'Relational Database Management System',
    issuer: 'NPTEL',
    year: '2024',
  },

  {
    title: 'Prompt Engineering',
    issuer: 'Error Makes Clever Academy',
    year: '2026',
  },

];

type LayerList = [string, string, string];

type Story = {
  id: (typeof projects)[number]['id'];
  name: string;
  title: string;
  summary: string;
  challenge: string;
  scope: string;
  decision: string;
  layers: LayerList;
  tools: LayerList;
  details: LayerList;
  flow: LayerList;
  model: LayerList;
};

const stories = [
  {
    id: 'school', name: 'School management', title: 'A digital home for the teacher’s register.',
    summary: 'Attendance, students, marks, fees, and reports in a paper-register inspired application.',
    challenge: 'Bring everyday academic records into one coherent interface without losing the familiarity of a teacher’s register.',
    scope: 'Full-stack application covering attendance, student records, marks, fees, and academic reports.',
    decision: 'A register-inspired interface keeps the workflow familiar. A relational data layer suits the connected nature of academic records.',
    layers: ['Teacher interface', 'Application & authentication', 'Academic records'],
    tools: ['Next.js / React', 'JWT / Prisma', 'PostgreSQL'],
    details: ['Teachers navigate attendance and student records through the register-inspired interface.', 'Authenticated application logic connects the interface to persistent records.', 'PostgreSQL stores the application’s relational data, accessed through Prisma.'],
    flow: ['Open attendance', 'Check access & process input', 'Read or save records'],
    model: ['Class → Students', 'Student → Attendance', 'Student → Marks & fees'],
  },
  {
    id: 'nostra', name: 'NOSTRA commerce', title: 'From discovery to a considered shopping experience.',
    summary: 'A responsive clothing storefront for browsing, searching, and shopping fashion products.',
    challenge: 'Make a clothing catalogue easy to explore across desktop and mobile screens.',
    scope: 'Responsive product browsing and search, supported by a Next.js application stack.',
    decision: 'Product discovery leads the experience. React components support consistent browsing patterns across screen sizes.',
    layers: ['Storefront', 'Application & identity', 'Product access'], tools: ['React / Next.js', 'Auth.js', 'Prisma'],
    details: ['Responsive views support browsing and searching clothing products.', 'The application layer coordinates the storefront and authentication.', 'Prisma provides a structured interface to application data.'],
    flow: ['Search the catalogue', 'Process the search', 'Return matching products'],
    model: ['Catalogue → Products', 'Product → Display details', 'Account → Identity'],
  },
  {
    id: 'expenses', name: 'AI expense tracker', title: 'Turn everyday expenses into clearer information.',
    summary: 'An expense tracking application with AI-assisted categorization and insights.',
    challenge: 'Reduce the friction of organizing expenses and making sense of spending information.',
    scope: 'Expense tracking with OCR and AI capabilities, backed by persistent financial records.',
    decision: 'OCR and AI support the input workflow, while PostgreSQL provides a structured foundation for expense records.',
    layers: ['Expense workspace', 'Recognition & categorization', 'Expense records'], tools: ['Next.js / Tailwind', 'OCR / OpenAI API', 'PostgreSQL / Prisma'],
    details: ['The workspace presents expense entry and spending information.', 'OCR and AI capabilities assist with extracting and categorizing expense information.', 'The PostgreSQL-backed data layer persists structured expense records.'],
    flow: ['Submit an expense', 'Extract & categorize', 'Save the expense record'],
    model: ['Input → Extracted fields', 'Expense → Category', 'Expense → Amount & date'],
  },
] satisfies Story[];

export const projectStories = stories.map(story => {
  const project = projects.find(item => item.id === story.id);
  if (!project) throw new Error('Missing project for case study ' + story.id);
  return { ...story, stack: project.tech, demo: project.demo, repo: project.github.replace(/\.git$/, '') };
});

export const skillGroups = [
  { title: 'Frontend', skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'] },
  { title: 'Backend', skills: ['Node.js', 'Express', 'REST APIs', 'Authentication'] },
  { title: 'Databases', skills: ['MongoDB', 'MySQL', 'Database Design'] },
  { title: 'Workflow', skills: ['Git', 'GitHub', 'Responsive Design', 'Deployment'] },
  { title: 'AI & LLMs', skills: ['Claude', 'GPT', 'Gemini', 'Prompt Engineering', 'LLM Integration', 'RAG'] },
  { title: 'DevOps & Infra', skills: ['Docker', 'CI/CD', 'GitHub', 'GitLab', 'Vercel', 'Render', 'Supabase', 'MongoDB Atlas'] },
] as const;
