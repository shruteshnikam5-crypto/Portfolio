export type Project = {
  title: string;
  description: string;
  imageLabel: string;
  category: 'web' | 'java' | 'ai' | 'fullstack';
  technologies: string[];
  features: string[];
};

export const navItems = [
  'Home',
  'About',
  'Skills',
  'Education',
  'Experience',
  'Projects',
  'Achievements',
  'Certificates',
  'Profiles',
  'Services',
  'FAQ',
  'Contact'
];

export const roles = [
  'Aspiring Software Engineer',
  'Java Developer',
  'Full Stack Developer',
  'AI & Cloud Enthusiast'
];

export const stats = [
  { value: 16, label: 'Core Skills' },
  { value: 6, label: 'Featured Projects' },
  { value: 5, label: 'Coding Profiles' },
  { value: 95, label: 'Performance Goal' }
];

export const skills = [
  { name: 'Java', level: 88, group: 'Programming' },
  { name: 'DSA', level: 78, group: 'Problem Solving' },
  { name: 'HTML', level: 95, group: 'Frontend' },
  { name: 'CSS', level: 92, group: 'Frontend' },
  { name: 'JavaScript', level: 82, group: 'Frontend' },
  { name: 'React', level: 76, group: 'Frontend' },
  { name: 'Node.js', level: 72, group: 'Backend' },
  { name: 'Express', level: 70, group: 'Backend' },
  { name: 'Spring Boot', level: 74, group: 'Backend' },
  { name: 'MySQL', level: 80, group: 'Database' },
  { name: 'MongoDB', level: 70, group: 'Database' },
  { name: 'Git', level: 84, group: 'Tools' },
  { name: 'GitHub', level: 86, group: 'Tools' },
  { name: 'AWS', level: 66, group: 'Cloud' },
  { name: 'AI', level: 72, group: 'AI' },
  { name: 'Python', level: 78, group: 'Programming' }
];

export const projects: Project[] = [
  {
    title: 'Portfolio Website',
    description: 'Ultra-premium personal brand website with motion, SEO, responsive sections, and recruiter-focused presentation.',
    imageLabel: 'PORTFOLIO',
    category: 'web',
    technologies: ['React', 'TypeScript', 'CSS', 'Vite'],
    features: ['Dark/light mode', 'Command palette', 'Project filtering', 'Animated sections']
  },
  {
    title: 'Student Management System',
    description: 'Java-based CRUD application for managing student records, search, update flows, and database-backed operations.',
    imageLabel: 'JAVA',
    category: 'java',
    technologies: ['Java', 'MySQL', 'JDBC', 'OOP'],
    features: ['CRUD operations', 'Search records', 'Validation', 'Database design']
  },
  {
    title: 'Weather App',
    description: 'Clean weather dashboard that consumes live API data and presents city forecasts in a polished interface.',
    imageLabel: 'API',
    category: 'web',
    technologies: ['HTML', 'CSS', 'JavaScript', 'API'],
    features: ['City search', 'API integration', 'Responsive cards', 'Error states']
  },
  {
    title: 'Expense Tracker',
    description: 'Personal finance tool for tracking expenses, categories, balances, and monthly spending patterns.',
    imageLabel: 'FINTECH',
    category: 'fullstack',
    technologies: ['JavaScript', 'Charts', 'Local Storage'],
    features: ['Expense CRUD', 'Category view', 'Balance summary', 'Monthly insights']
  },
  {
    title: 'AI Chatbot',
    description: 'Conversational assistant UI concept with polished states, prompt examples, and product-quality interaction design.',
    imageLabel: 'AI',
    category: 'ai',
    technologies: ['JavaScript', 'AI Concepts', 'UX'],
    features: ['Chat states', 'Prompt chips', 'Typing feedback', 'Clean interface']
  },
  {
    title: 'E-Commerce Website',
    description: 'Modern commerce interface with product cards, filters, cart-ready layout, and conversion-focused design.',
    imageLabel: 'SHOP',
    category: 'web',
    technologies: ['React', 'Tailwind CSS', 'JavaScript'],
    features: ['Product grid', 'Filters', 'Responsive UI', 'CTA sections']
  }
];

export const achievements = [
  'Consistent GitHub project building and portfolio improvement',
  'Built multiple recruiter-ready projects across Java, Web, AI, and Cloud fundamentals',
  'Practicing DSA for product-based company interviews',
  'Hackathon-ready mindset with fast prototyping and clean presentation'
];

export const certificates = ['AWS', 'Google', 'Oracle Java', 'HackerRank', 'Coursera', 'NPTEL'];

export const profiles = ['GitHub', 'LeetCode', 'HackerRank', 'CodeChef', 'GeeksforGeeks'];

export const faqs = [
  {
    question: 'What roles are you targeting?',
    answer: 'Software Engineer, Java Developer, Full Stack Developer, and AI/cloud-focused internship or entry-level roles.'
  },
  {
    question: 'What is your long-term goal?',
    answer: 'To become a Software Engineer at Google or another top product-based company by mastering DSA, system thinking, and scalable application development.'
  },
  {
    question: 'Can this portfolio be deployed?',
    answer: 'Yes. It is structured as a Vite React project and is ready for Vercel or Netlify deployment after installing dependencies.'
  }
];
