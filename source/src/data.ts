export const profile = {
  name: 'Mohamed Ahsaan',
  title: 'Computer Science Undergraduate',
  goal: 'Aspiring Software Engineer',
  location: 'Sri Lanka',
  university: 'Eastern University, Sri Lanka',
  campus: 'Trincomalee Campus',
  availableForInternships: false,
  photo: '/profile.webp',
  cv: '',
  email: 'mohamedahsaan279@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/mohamed-ahsaan-865a3541b',
  github: '',
  githubUsername: '',
  codingProfiles: [{ name: 'HackerRank', url: 'https://www.hackerrank.com/profile/mohamedahsaan279' }],
  codingBadges: ['Problem Solving', 'C++', 'Python', 'C language'],
  stats: [] as { label: string; value: number }[],
};

export type Project = {
  name: string; category: string; status: string; description: string;
  stack: string[]; features: string[]; preview: 'tasks' | 'ride' | 'compiler' | 'custom';
  image?: string; logo?: string; repository?: string; demo?: string;
};

export const projects: Project[] = [
  {
    name: 'TaskFlow', category: 'Applications', status: 'In Development', preview: 'tasks',
    description: 'A task manager that connects a C++ backend to a web interface.',
    stack: ['C++', 'HTML', 'CSS', 'JavaScript'],
    features: ['Create, edit and complete tasks', 'Validate unique task IDs', 'Connect the web interface to task operations'],
  },
  {
    name: 'Co-Ride ', logo: '/projects/co-ride-sl-logo.webp', category: 'Product design', status: 'Hackathon Project', preview: 'ride',
    description: 'A ride-sharing concept designed around journeys and fare structures in Sri Lanka.',
    stack: ['Product design', 'Fare modelling'],
    features: ['Distance-based discounts', 'Ride-start OTP verification', 'Live location sharing and emergency assistance'],
  },
  {
    name: 'Mini C Compiler', category: 'Systems', status: 'Educational Prototype', preview: 'compiler',
    description: 'A C prototype that parses and evaluates expressions with operator precedence.',
    stack: ['C', 'Lexing', 'Parsing'],
    features: ['Tokenize identifiers, numbers and operators', 'Construct an abstract syntax tree', 'Store variables in a symbol table'],
  },
];

export const skillGroups = [
  { name: 'Languages', familiar: ['C', 'C++', 'JavaScript'], learning: ['Python'] },
  { name: 'Frontend', familiar: ['HTML5', 'CSS3', 'JavaScript'], learning: ['Responsive design', 'React'] },
  { name: 'Fundamentals', familiar: ['Problem solving', 'Object-oriented programming'], learning: ['Data structures', 'Algorithms', 'DBMS', 'Computer architecture'] },
  { name: 'Tools', familiar: ['VS Code'], learning: ['Git', 'GitHub'] },
];

export const education = {
  degree: 'Computer Science Undergraduate',
  coursework: ['Formal Methods for Problem Solving', 'Management Information Systems', 'Data Structures and Algorithms', 'Database Management Systems', 'Computer Architecture'],
  objective: 'Apply coursework to practical software projects, including task management and expression parsing.',
};

export const learning = [
  { title: 'Advanced C++ & OOP', milestone: 'Model TaskFlow with clear ownership, constructors and separate interfaces.' },
  { title: 'Data structures & algorithms', milestone: 'Implement core structures and evaluate time and space complexity.' },
  { title: 'Database management', milestone: 'Design relational schemas and write SQL queries using sample records.' },
  { title: 'Full-stack development', milestone: 'Connect a frontend to backend operations and validate data at each boundary.' },
  { title: 'Software engineering', milestone: 'Define small milestones with clear requirements and repeatable checks.' },
];

export type Credential = {
  name: string; issuer?: string; date?: string; duration?: string; instructors?: string; id?: string; verificationCode?: string; displayMeta?: string; image?: string; url?: string; kind?: 'badge';
};
export const credentials: Credential[] = [
  {
    name: 'Problem Solving (Intermediate)', issuer: 'HackerRank',
    date: '29 November 2026', id: '9374118C62D8',
    image: '/certificates/hackerrank-intermediate.webp',
    url: 'https://www.hackerrank.com/certificates/9374118c62d8',
  },
  {
    name: 'Problem Solving (Basic)', issuer: 'HackerRank',
    date: '13 September 2026', id: '0A972309899D',
    image: '/certificates/hackerrank-basic.webp',
    url: 'https://www.hackerrank.com/certificates/0a972309899d',
  },
  {
    name: 'AI Fundamentals', issuer: 'Lanka Education and Research Network (LEARN)',
    id: 'LEARN/AF/26/B02/3725', image: '/certificates/ai-fundamentals.webp',
  },
  {
    name: 'Front-End Web Development', issuer: 'University of Moratuwa (CODL)',
    verificationCode: 'foVSDQErEt', image: '/certificates/frontend-development.webp',
    url: 'https://open.uom.lk/verify',
  },
  {
    name: 'Web Design for Beginners', issuer: 'University of Moratuwa (CODL)',
    verificationCode: 'Eb6HP360RI', image: '/certificates/web-design.webp',
    url: 'https://open.uom.lk/verify',
  },
  {
    name: 'Python for Beginners', issuer: 'University of Moratuwa (CODL)',
    date: '7 July 2022', verificationCode: 'Q5NEpX3z5Z', image: '/certificates/python-beginners.webp',
    url: 'https://open.uom.lk/verify',
  },
  {
    name: 'C Programming For Beginners - Master the C Language', issuer: 'Udemy',
    date: '14 February 2026', duration: '25.5 hours',
    instructors: "Tim Buchalka's Learn Programming Academy and Jason Fedin",
    displayMeta: '14 February 2026 · 25.5 hours · ', image: '/certificates/udemy-c-beginners.webp',
    url: 'https://ude.my/UC-e6170ce2-c634-465b-99a3-e4c10fc2bcd3',
  },
  {
    name: 'Advanced C Programming Course', issuer: 'Udemy',
    date: '6 March 2026', duration: '29 hours',
    instructors: "Tim Buchalka's Learn Programming Academy and Jason Fedin",
    displayMeta: '6 March 2026 · 29 hours ·', image: '/certificates/udemy-advanced-c.webp',
    url: 'https://ude.my/UC-d85db851-09d3-49dd-9ce3-0ee32b2a46b1',
  },
  {
    name: 'Bronze League — 1st place', issuer: 'TryHackMe', kind: 'badge',
    image: '/certificates/tryhackme-bronze-league.webp',
    url: 'https://tryhackme.com/mohamedahsaan279/badges/bronze-league?sharerId=69ef0c478b8e5d6824f2a34e',
  },
];
