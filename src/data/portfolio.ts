import { assetUrl } from '@/utils/assetUrl';

export const profile = {
  name: 'Tehreem Asad',
  tagline:
    'I build secure, well-structured web applications and am learning how to protect the data behind them.',
  education: {
    degree: 'BSc (Honours) Cyber Security',
    school: 'Lassonde School of Engineering, York University',
    graduation: 'Expected June 2028',
  },
  email: 'tehreem2697@gmail.com',
  github: 'https://github.com/noble-chick',
  linkedin: 'https://www.linkedin.com/in/tehreem-asad-18a393353/',
} as const;

export interface Project {
  title: string;
  role: string;
  description: string;
  technologies: string[];
  github: string;
  image: { src: string; alt: string };
}

export const projects: Project[] = [
  {
    title: 'Weather Vault',
    role: 'Group Project',
    description:
      'Developed a weather application that integrates the OpenWeather API with a JSON-based location vault. The application allows users to retrieve weather information and manage saved locations through a web interface.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Node.js', 'Express', 'OpenWeather API', 'JSON'],
    github: 'https://github.com/noble-chick/wordvault',
    image: {
      src: assetUrl('assets/images/Page_of_my_weather_app.png'),
      alt: 'Screenshot of the Weather Vault web app',
    },
  },
  {
    title: 'Student Database System',
    role: 'Individual Project',
    description:
      'Designed and implemented a student database system to organize and manage student information. The project involved applying programming and data management concepts to structure, store and retrieve records.',
    technologies: ['SQL', 'PostgreSQL 15', 'Schema design', 'Joins and aggregation'],
    github: 'https://github.com/noble-chick/Student-Database',
    image: {
      src: 'https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Computer monitor displaying data and code',
    },
  },
  {
    title: 'Password Strength Analyzer',
    role: 'Individual Project',
    description:
      'Built a password analysis tool informed by NIST SP 800-63B password guidance. The project explores password security by evaluating password characteristics and providing feedback to help users understand password strength.',
    technologies: ['Password analysis', 'NIST SP 800-63B'],
    github: 'https://github.com/noble-chick/Password-Checker',
    image: {
      src: 'https://images.pexels.com/photos/2882630/pexels-photo-2882630.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Keyboard keys spelling the word password',
    },
  },
];

export interface Experience {
  role: string;
  organization: string;
  unit?: string;
  period: string;
  description: string;
}

export const experiences: Experience[] = [
  {
    role: 'Business Finance Co-op Student',
    organization: 'Ontario Public Service (OPS)',
    unit: 'Ministry of Public and Business Service Delivery and Procurement \nInfrastructure Technology and Operations Division (ITOD), Justice and Public Safety Solutions Division (JPSSD)',
    period: 'September 2026 – Present',
    description:
      'Monitor financial actuals across three JPSSD branches, tracking expenditures, commitments and remaining budgets. Prepare and analyze salary, operating, procurement and corporate expenditure reports using Enterprise Business Intelligence (BI). Support monthly, quarterly and annual financial reporting, budget forecasting, journal processing, financial authority records and access requests across cost centres.',
  },
  {
    role: 'Hospital Volunteer – Women and Children Department',
    organization: 'Trillium Health Partners – Credit Valley Hospital',
    period: 'November 2026 – Present',
    description:
      'Assist patients and visitors with wayfinding throughout the hospital, including escorting patients with mobility needs in wheelchairs. Follow visitor identification procedures and protect patient confidentiality by ensuring private patient information, including specific patient locations, is not disclosed.',
  },
  {
    role: 'Student Engagement Volunteer',
    organization: 'York Federation of Students, RedPack',
    period: 'September 2025 – Present',
    description:
      'Support student engagement through outreach, poster distribution, care-package activities, and events.',
  },
  {
    role: 'Vice Chair, Communications',
    organization: 'York Engineering Competition (YEC)',
    period: 'July – October 2025',
    description:
      'Supported communications and outreach for an engineering competition involving approximately 150 participants.',
  },
  {
    role: 'Administrative, Database, and Data Security Assistant',
    organization: 'ICNA Relief Canada',
    period: 'September 2024 – January 2025',
    description:
      'Migrated over 100 client records from Excel spreadsheets into a database, improving the organization and accessibility of records. Maintained confidential client information, appointment records and eligibility documentation while supporting administrative processes.',
  }
];

export interface SkillGroup {
  category: string;
  skills: { name: string; icon?: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming',
    skills: [
      { name: 'Python', icon: 'py' },
      { name: 'Java', icon: 'java' },
      { name: 'JavaScript', icon: 'js' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'C', icon: 'c' },
      { name: 'R', icon: 'r' },
      { name: 'RISC-V Assembly' },
      { name: 'Regex', icon: 'regex' },
    ],
  },
  {
    category: 'Web Development',
    skills: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'React', icon: 'react' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'NPM', icon: 'npm' },
      { name: 'WordPress', icon: 'wordpress' },
      { name: 'REST APIs' },
    ],
  },
  {
    category: 'Data',
    skills: [
      { name: 'SQL' },
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'JSON' },
      { name: 'Excel' },
      { name: 'Power BI fundamentals' },
    ],
  },
  {
    category: 'Systems & Security',
    skills: [
      { name: 'Linux', icon: 'linux' },
      { name: 'Bash', icon: 'bash' },
      { name: 'PowerShell', icon: 'powershell' },
      { name: 'Kali Linux', icon: 'kali' },
      { name: 'Arch Linux', icon: 'arch' },
      { name: 'Metasploit basics' },
      { name: 'Shodan' },
      { name: 'Maltego' },
      { name: 'NIST guidance familiarity' },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Windows', icon: 'windows' },
      { name: 'GitLab', icon: 'gitlab' },
      { name: 'Azure DevOps', icon: 'azure' },
      { name: 'IntelliJ IDEA', icon: 'idea' },
      { name: 'Visual Studio', icon: 'visualstudio' },
      { name: 'Vim', icon: 'vim' },
      { name: 'LaTeX', icon: 'latex' },
    ],
  },
];
