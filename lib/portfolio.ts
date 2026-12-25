export const projects = [
  {
    id: 'digigold',
    title: 'Twenty4 DigiGold',
    description: 'I build storefronts and admin tools for jewellers, connecting live rates, purchases and transaction history across multiple brands.',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Knex.js', 'Redis', 'Docker'],
    github: null,
    demo: 'https://digigold.twenty4.in/',
  },

  {
    id: 'school',
    title: 'Smart Teacher Register',
    description:
      'Teachers can take attendance, record marks and track fees in a layout inspired by a paper class register.',
    tech: ['Next.js 15', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'JWT Auth', 'Vercel'],
    github: 'https://github.com/srinivasanb2004/smart-teacher-register.git',
    demo: 'https://smart-teacher-register-pej4.vercel.app/',
  },

  {
    id: 'nostra',
    title: 'NOSTRA',
    description:
      'A responsive e-commerce clothing app for browsing, searching, and shopping fashion products online.',
    tech: ['React', 'Next.js', 'TypeScript', 'Auth.js', 'Prisma'],
    github: 'https://github.com/srinivasanb2004/NOSTRA-ECOMMERCE-NEXT-JS.git',
    demo: 'https://nostra-mens-clothing.vercel.app/',
  },

  {
    id: 'expenses',
    title: 'Wallet IQ',
    description:
      'Wallet IQ reads receipts with OCR, suggests expense categories and shows where the money went.',
    tech: ['Next.js', 'Tailwind CSS','PostgreSQL', 'Supabase', 'Prisma','OCR', 'OpenAI API'],
    github: 'https://github.com/srinivasanb2004/ai-expense-tracker.git',
    demo: 'https://ai-expense-tracker-sage-seven.vercel.app/',
  },

  {
    id: 'weather',
    title: 'Weather Forecast App',
    description:
      'Responsive weather application with live API data, search, humidity, and forecast details.',
    tech: ['React', 'Weather API', 'CSS', 'JavaScript'],
    github: 'https://github.com/srinivasanb2004/Weather-App.git',
    demo: 'https://weather-app-two-pi-85.vercel.app/',
  },

  {
    id: 'travel',
    title: 'Travel discovery',
    description:
      'A responsive travel discovery web app inspired by TripAdvisor.',
    tech: ['React', 'Next.js', 'Tailwind CSS', 'MySQL'],
    github: 'https://github.com/srinivasanb2004/TRIPADVISOR-CLONE.git',
    demo: 'https://srinivasanb2004.github.io/TRIPADVISOR-CLONE/',
  },

  {
    id: 'greenden',
    title: 'GreenDen',
    description:
      'A plant catalogue with a Node.js backend and email support.',
    tech: ['Node.js', 'Express', 'Nodemailer'],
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
      'I build DigiGold storefronts and admin tools for jewellery retailers. I work on live gold rates, purchase flows and transaction history, from the Next.js screens to Node.js APIs and PostgreSQL migrations.',
  },

  {
    role: 'Full Stack Developer Intern',
    org: 'Error Makes Clever Academy',
    period: 'Oct – Dec 2024',
    description:
      'I turned design mockups into responsive React and Next.js pages, using Tailwind CSS for layouts and adding animations to interactive elements.',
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
    id: 'digigold', name: 'DigiGold', title: 'Finding a redemption in transaction history',
    summary: 'Customers can check live metal prices, buy digital gold and review their transactions.',
    challenge: 'Jewellers offer different purchase and redemption options. Customers need to see which actions are available and how each transaction affects their holdings.',
    scope: 'I work on the storefront, admin screens and APIs. For example, one requirement is to filter shop counter redemptions while keeping them visible in the full transaction history.',
    decision: 'Filtering one history keeps the amount and date consistent whether a customer is looking at all transactions or only at counter redemptions.',
    layers: ['Storefront', 'Transaction API', 'Transaction history'],
    tools: ['React / Next.js', 'Node.js / REST', 'Knex.js / PostgreSQL'],
    details: ['A customer selects a transaction type in their account.', 'The application applies the selected filter to the account history.', 'The resulting entries include transaction types and amounts.'],
    flow: ['Choose a filter', 'Request matching entries', 'Display the history'],
    model: ['Storefront → Customer', 'Customer → Transactions', 'Transaction → Type'],
  },
  {
    id: 'school', name: 'School register', title: 'A familiar register for teachers',
    summary: 'Attendance, students, marks, fees, and reports in a paper-register inspired application.',
    challenge: 'A teacher needs to take attendance quickly and still be able to look up marks, fees and past records for the same student.',
    scope: 'I built class and student views in Next.js, connected authenticated requests to Prisma and used PostgreSQL to store academic records.',
    decision: 'The register layout keeps a class together on screen. Linking attendance, fees and marks to a student record avoids copying student details into each workflow.',
    layers: ['Teacher interface', 'Application & authentication', 'Academic records'],
    tools: ['Next.js / React', 'JWT / Prisma', 'PostgreSQL'],
    details: ['Teachers navigate attendance and student records through the register-inspired interface.', 'Authenticated application logic connects the interface to persistent records.', 'PostgreSQL stores the application’s relational data, accessed through Prisma.'],
    flow: ['Open attendance', 'Check access & process input', 'Read or save records'],
    model: ['Class → Students', 'Student → Attendance', 'Student → Marks & fees'],
  },
  {
    id: 'nostra', name: 'NOSTRA', title: 'Finding a product on a small screen',
    summary: 'A responsive clothing storefront for browsing, searching, and shopping fashion products.',
    challenge: 'Make a clothing catalogue easy to explore across desktop and mobile screens.',
    scope: 'I built responsive product views and catalogue search with React and Next.js, using Prisma for product data and Auth.js for sign-in.',
    decision: 'Reusing the product view for browsing and search keeps the same details visible when a shopper switches between them.',
    layers: ['Storefront', 'Application & identity', 'Product access'], tools: ['React / Next.js', 'Auth.js', 'Prisma'],
    details: ['Responsive views support browsing and searching clothing products.', 'The application layer coordinates the storefront and authentication.', 'Prisma provides a structured interface to application data.'],
    flow: ['Search the catalogue', 'Process the search', 'Return matching products'],
    model: ['Catalogue → Products', 'Product → Display details', 'Account → Identity'],
  },
  {
    id: 'expenses', name: 'Wallet IQ', title: 'From a receipt to a spending category',
    summary: 'An expense tracking application with AI-assisted categorization and insights.',
    challenge: 'Entering a receipt means reading an amount and date, then deciding how to classify the purchase. Repeating those steps makes expense tracking tedious.',
    scope: 'I connected OCR to an AI categorization step and used Prisma to store the structured expense in PostgreSQL. The interface shows spending by category.',
    decision: 'OCR reads the printed text. The model handles the separate question of which category fits the purchase. Storing the result as fields makes it possible to total expenses without reading the receipt again.',
    layers: ['Expense workspace', 'Recognition & categorization', 'Expense records'], tools: ['Next.js / Tailwind', 'OCR / OpenAI API', 'PostgreSQL / Prisma'],
    details: ['The workspace presents expense entry and spending information.', 'OCR and AI capabilities assist with extracting and categorizing expense information.', 'The PostgreSQL-backed data layer persists structured expense records.'],
    flow: ['Submit an expense', 'Extract & categorize', 'Save the expense record'],
    model: ['Input → Extracted fields', 'Expense → Category', 'Expense → Amount & date'],
  },
] satisfies Story[];

export const projectStories = stories.map(story => {
  const project = projects.find(item => item.id === story.id);
  if (!project) throw new Error('Missing project for case study ' + story.id);
  return { ...story, stack: project.tech, demo: project.demo, repo: project.github?.replace(/\.git$/, '') };
});

export const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    example: 'I built a digital class register that lets teachers track attendance and marks in a familiar layout.',
    link: 'School management app', href: '#project-school',
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'REST APIs', 'Authentication', 'Nodemailer'],
    example: 'For GreenDen, I connected a plant catalogue to an Express server and used Nodemailer for email.',
    link: 'GreenDen', href: '#project-greenden',
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'Prisma', 'Knex.js', 'MySQL', 'MongoDB', 'Database design'],
    example: 'I used Prisma and PostgreSQL to connect student records with attendance, marks and fee details.',
    link: 'School management app', href: '#project-school',
  },
  {
    title: 'Workflow',
    skills: ['Git', 'GitHub', 'GitLab', 'Responsive design', 'Deployment'],
    example: 'I use Git to track changes across jewellery storefronts and check each client’s layout on different screen sizes.',
    link: 'My work at Twenty4', href: '#experience',
  },
  {
    title: 'AI & LLMs',
    skills: ['Gemini', 'GPT', 'Claude', 'OCR', 'Prompt engineering', 'LLM integration', 'RAG'],
    example: 'My expense tracker uses OCR to read receipts and AI to suggest spending categories.',
    link: 'AI expense tracker', href: '#project-expenses',
  },
  {
    title: 'DevOps & Infra',
    skills: ['Docker', 'GitLab CI/CD', 'Vercel', 'Render', 'Supabase', 'MongoDB Atlas'],
    example: 'I run PostgreSQL and Redis in Docker for local DigiGold development and manage database migrations during deployment.',
    link: 'My work at Twenty4', href: '#experience',
  },
] as const;
