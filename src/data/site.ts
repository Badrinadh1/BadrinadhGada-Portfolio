import portrait from '../assets/portrait.webp';

// All copy, links and images for the site.

export const contactEmail = 'badrinadhgada0510@gmail.com';
/**
 * Lets the contact form deliver messages straight to your inbox.
 * Get a free key at https://web3forms.com (it is safe to publish) and paste it between the quotes.
 * While this is empty, the form opens the visitor's email app with the message filled in.
 */
export const web3formsKey: string = '';

export const githubUrl = 'https://github.com/Badrinadh1';
export const linkedinUrl = 'https://www.linkedin.com/in/badrinadh-gada-8513b5184/';

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const heroTagline =
  'a full stack java developer building scalable microservices and fast react interfaces';

export const portraitUrl = portrait;

export const aboutImages = {
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  object: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  group: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

export const aboutText =
  'I build systems that don’t break under load. I work across the whole stack: designing Spring Boot microservices and REST APIs, building clean React interfaces on top of them, and shipping everything through automated CI/CD into Docker containers on AWS and Azure. I care about systems that stay fast and secure as traffic grows: well-tuned SQL, solid authentication, tested code and clear dashboards.';

export const stats = [
  { value: '3+', label: 'Years building' },
  { value: '25+', label: 'Technologies' },
  { value: '4', label: 'Certifications' },
  { value: '10', label: 'Projects built' },
];

export type Area = 'Backend' | 'Frontend' | 'Data' | 'Cloud & DevOps';

/** The first 11 fill the top marquee row, the rest the bottom row. */
export const marqueeSkills: { name: string; area: Area }[] = [
  { name: 'Java', area: 'Backend' },
  { name: 'React', area: 'Frontend' },
  { name: 'AWS', area: 'Cloud & DevOps' },
  { name: 'Spring Boot', area: 'Backend' },
  { name: 'PostgreSQL', area: 'Data' },
  { name: 'Docker', area: 'Cloud & DevOps' },
  { name: 'Redux', area: 'Frontend' },
  { name: 'Microservices', area: 'Backend' },
  { name: 'Azure', area: 'Cloud & DevOps' },
  { name: 'MySQL', area: 'Data' },
  { name: 'JavaScript', area: 'Frontend' },
  { name: 'Kubernetes', area: 'Cloud & DevOps' },
  { name: 'Hibernate', area: 'Backend' },
  { name: 'HTML5', area: 'Frontend' },
  { name: 'Oracle', area: 'Data' },
  { name: 'Jenkins', area: 'Cloud & DevOps' },
  { name: 'REST APIs', area: 'Backend' },
  { name: 'CSS3', area: 'Frontend' },
  { name: 'Azure SQL', area: 'Data' },
  { name: 'Lambda', area: 'Cloud & DevOps' },
  { name: 'JUnit', area: 'Backend' },
];

export const skills = [
  {
    name: 'Microservices & APIs',
    description:
      'Design and build scalable Spring Boot microservices and secure REST APIs that handle high-volume traffic.',
    tools: ['Spring Boot', 'REST', 'Hibernate', 'Microservices'],
  },
  {
    name: 'Modern frontends',
    description:
      'Build responsive React interfaces, interactive dashboards and reusable component libraries.',
    tools: ['React', 'Redux', 'JavaScript', 'CSS3'],
  },
  {
    name: 'Cloud deployment',
    description:
      'Deploy and run applications on AWS (EC2, S3, Lambda) and Azure, including multi-cloud setups.',
    tools: ['AWS', 'Azure', 'Lambda', 'S3'],
  },
  {
    name: 'DevOps & CI/CD',
    description:
      'Automate build, test and release with Jenkins pipelines, Docker containers and Kubernetes.',
    tools: ['Docker', 'Kubernetes', 'Jenkins', 'Maven'],
  },
  {
    name: 'Data & performance',
    description:
      'Model relational data and tune SQL queries in MySQL, PostgreSQL and Oracle so apps stay fast.',
    tools: ['MySQL', 'PostgreSQL', 'Oracle', 'Azure SQL'],
  },
  {
    name: 'Security & quality',
    description:
      'Add authentication such as Azure AD, validate data carefully, and back code with JUnit tests and API docs.',
    tools: ['Azure AD', 'JUnit', 'Swagger', 'Postman'],
  },
];

export interface ProjectLink {
  label: string;
  url: string;
}

export interface FeaturedProject {
  name: string;
  category: string;
  icon: 'dna' | 'health' | 'team';
  /** Background of the icon panel. The colors for each theme are in src/index.css. */
  gradient: string;
  description: string;
  tools: string[];
  links: ProjectLink[];
  /** Shown in place of the buttons, for projects with no links yet. */
  status?: string;
  /** Optional: import a picture into src/assets and set it here to replace the icon panel. */
  screenshot?: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'Cancer Data Analysis',
    category: 'Full stack',
    icon: 'dna',
    gradient: 'var(--project-1)',
    description:
      'Full stack platform for researchers exploring 10 years of cancer data: React frontend, Spring Boot APIs, real-time charts and filters, hosted on AWS (EC2 + S3).',
    tools: ['React', 'Spring Boot', 'AWS', 'Azure'],
    links: [
      { label: 'Frontend', url: `${githubUrl}/CancerFrontEnd` },
      { label: 'Backend', url: `${githubUrl}/CancerBackend` },
    ],
  },
  {
    name: 'Healthcare Insights',
    category: 'Full stack',
    icon: 'health',
    gradient: 'var(--project-2)',
    description: 'Data-intensive application for real-time hospital analytics and patient insights.',
    tools: ['React', 'Spring Boot', 'Azure SQL', 'PostgreSQL'],
    links: [],
    status: 'In progress',
  },
  {
    name: 'Employee Management',
    category: 'Full stack',
    icon: 'team',
    gradient: 'var(--project-3)',
    description:
      'App for managing employees and departments, with secure login, separate admin and viewer roles, search and paging, and API tests that run on every push.',
    tools: ['Spring Boot', 'React', 'MySQL', 'Docker'],
    links: [{ label: 'View code', url: `${githubUrl}/Employee-Management-p` }],
  },
];

export const moreProjects: { name: string; description: string; url?: string }[] = [
  {
    name: 'LiteSHOP',
    description: 'Lightweight online shop with product listings and a shopping flow.',
    url: `${githubUrl}/LiteSHOP`,
  },
  {
    name: 'Wedding Event Site',
    description: 'Dynamic event website handling guest RSVPs, schedules and an admin dashboard.',
    url: `${githubUrl}/wedding-website`,
  },
  {
    name: 'IoT Smart Energy Meter',
    description:
      'Java + Arduino system measuring and transmitting power usage in real time, with a web analytics dashboard.',
  },
  {
    name: 'Shopping UI',
    description: 'Front-end shopping interface experiment focused on layout and interaction.',
    url: `${githubUrl}/Shopping-UI`,
  },
  {
    name: 'Quote Generator',
    description: 'Small web app that serves up quotes at the click of a button.',
    url: `${githubUrl}/quote-generate`,
  },
  {
    name: 'Profile Cards',
    description: 'Reusable profile card components built as a front-end practice project.',
    url: `${githubUrl}/Profile-Cards`,
  },
  // Add `url` once the badri-shell repository is public.
  { name: 'Badri Shell', description: 'Custom command-line shell project.' },
];

export const credentials = [
  { code: 'AWS', name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
  { code: 'AZ-900', name: 'Azure Fundamentals', issuer: 'Microsoft' },
  { code: 'DP-900', name: 'Azure Data Fundamentals', issuer: 'Microsoft' },
  { code: 'Cisco', name: 'Networking Essentials', issuer: 'Cisco' },
  { code: 'M.S.', name: 'Computer Science (Software Engineering)', issuer: 'UMKC, 2025' },
  { code: 'B.E.', name: 'Electronics & Communication', issuer: 'Anna University, 2022' },
];
