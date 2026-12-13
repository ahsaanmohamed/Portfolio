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
  linkedIn: 'https://www.linkedin.com/in/mohamed-ahsaan',
  github: 'https://github.com/ahsaanmohamed',
  codingProfiles: [{ name: 'HackerRank', url: 'https://www.hackerrank.com/profile/mohamedahsaan' }],
  codingBadges: ['Problem Solving', 'C++', 'Python', 'C language'],
  stats: [] as { label: string; value: number }[],
};

export type Project = {
  name: string; category: string; status: string; description: string;
  stack: string[]; features: string[]; preview: 'tasks' | 'ride' | 'custom';
  image?: string; logo?: string; repository?: string; demo?: string;
  progress?: string; nextMilestone?: string;
};

export const projects: Project[] = [
  {
    name: 'TaskFlow', category: 'Applications', status: 'C++ console prototype', preview: 'tasks',
    description: 'A C++ task manager prototype for organizing in-memory tasks by priority and completion status.',
    stack: ['C++'],
    features: ['Add, list, search, update, complete and delete tasks', 'Assign sequential task IDs and validate titles and priorities', 'Demonstrate task operations through a scripted run'],
    progress: 'Core task-management operations are implemented.',
    nextMilestone: 'Add an interactive menu and save tasks between runs.',
  },
  {
    name: 'Co-Ride SL', logo: '/projects/co-ride-sl-logo.webp', category: 'Applications', status: 'Team project · Hackathon', preview: 'ride',
    description: 'A team-built Flutter carpooling app for Sri Lanka, with passenger and driver flows for finding and offering shared rides.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Google Maps'],
    features: [
      'Find and offer rides with route previews and live trip tracking',
      'Estimate vehicle- and distance-based fares with discounts and per-seat sharing',
      'Support trips with OTP checks, notifications, women-only rides and SOS safety tools',
    ],
    progress: 'Passenger and driver flows, Firebase-backed accounts and ride data, mapping, pricing, and focused app tests are implemented.',
    nextMilestone: 'Complete end-to-end validation and persist driver-verification data beyond local memory.',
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
  objective: 'Apply coursework to practical software projects, including task management and web development.',
};

export const learning = [
  { title: 'Advanced C++ & OOP', milestone: 'Model TaskFlow with clear ownership, constructors and separate interfaces.' },
  { title: 'Data structures & algorithms', milestone: 'Implement core structures and evaluate time and space complexity.' },
  { title: 'Database management', milestone: 'Design relational schemas and write SQL queries using sample records.' },
  { title: 'Full-stack development', milestone: 'Connect a frontend to backend operations and validate data at each boundary.' },
  { title: 'Software engineering', milestone: 'Define small milestones with clear requirements and repeatable checks.' },
];

export type Credential = {
  name: string; issuer?: string; date?: string; instructors?: string; id?: string; verificationCode?: string; image?: string; url?: string; kind?: 'badge';
};
const credentialTimestamp = (date?: string) => {
  const timestamp = date ? Date.parse(date) : Number.NaN;
  return Number.isNaN(timestamp) ? Number.NEGATIVE_INFINITY : timestamp;
};

const credentialList: Credential[] = [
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
    date: '10 June 2026', id: 'LEARN/AF/26/B02/3725', image: '/certificates/ai-fundamentals.webp',
  },
  {
    name: 'Front-End Web Development', issuer: 'University of Moratuwa (CODL)',
    date: '6 February 2023',
    verificationCode: 'foVSDQErEt', image: '/certificates/frontend-development.webp',
    url: 'https://open.uom.lk/verify',
  },
  {
    name: 'Web Design for Beginners', issuer: 'University of Moratuwa (CODL)',
    date: '23 July 2022',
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
    date: '14 February 2026',
    instructors: "Tim Buchalka's Learn Programming Academy and Jason Fedin",
    image: '/certificates/udemy-c-beginners.webp',
    url: 'https://ude.my/UC-e6170ce2-c634-465b-99a3-e4c10fc2bcd3',
  },
  {
    name: 'Advanced C Programming Course', issuer: 'Udemy',
    date: '6 March 2026',
    instructors: "Tim Buchalka's Learn Programming Academy and Jason Fedin",
    image: '/certificates/udemy-advanced-c.webp',
    url: 'https://ude.my/UC-d85db851-09d3-49dd-9ce3-0ee32b2a46b1',
  },
  {
    name: 'Bronze League — 1st place', issuer: 'TryHackMe', kind: 'badge',
    image: '/certificates/tryhackme-bronze-league.webp',
    url: 'https://tryhackme.com/mohamedahsaan279/badges/bronze-league?sharerId=69ef0c478b8e5d6824f2a34e',
  },
];

export const credentials = credentialList.sort(
  (a, b) => credentialTimestamp(b.date) - credentialTimestamp(a.date),
);
