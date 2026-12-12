import { assetUrl } from '@/utils/assetUrl';

export const portraitPath = 'assets/images/1000055083.jpg';

export const aboutParagraphs = [
  'I am a Cyber Security student at York University’s Lassonde School of Engineering. I enjoy understanding how systems work, investigating problems, and finding solutions.',
  'Outside school and work, I enjoy reading, travelling, trying different foods, and capturing little moments.',
];

export interface Artifact {
  title: string;
  tags: string[];
  made: string;
  learned: string;
  goalConnection: string;
  links: { label: string; href: string }[];
  video?: string;
  image?: { src: string; alt: string };
}

export const artifacts: Artifact[] = [
  {
    title: 'Belonging Is Not a Gift',
    tags: ['Communication Skills', 'Ethics and Equity'],
    image: { src: assetUrl('assets/images/zine.png'), alt: 'Belonging Is Not a Gift zine' },
    made: 'Explores identity, cultural expectations and personal values through reflective writing.',
    learned:
      'Making it gave me a way to reflect on identity, cultural expectations, and learning to accept myself. It reminded me that creativity is another way to understand experience, and it connects to my values of freedom, privacy, and peace.',
    goalConnection: 'This connects to the values I want to bring into my professional life: privacy, freedom, and respect for others.',
    links: [
      {
        label: 'Open zine',
        href: 'https://drive.google.com/drive/folders/12eyZtOftmGQA0vVKIUQ8e6WYY10_kzup?usp=sharing',
      },
    ],
  },
  {
    title: 'Why Me? Video',
    tags: ['Communication Skills', 'Professionalism'],
    made: 'Communicates my background, interests and career direction in a concise professional introduction.',
    learned:
      'Building it helped me see how my experiences fit together. It highlights initiative, attention to detail, adaptability, and communication while keeping me open to improvement.',
    goalConnection: 'Communicating my background and interests is important as I prepare for future cybersecurity roles.',
    links: [
      {
        label: 'Watch the video',
        href: assetUrl('assets/videos/Recording of Tehreem_Why_Me_Pitch.mp4'),
      },
    ],
    video: assetUrl('assets/videos/Recording of Tehreem_Why_Me_Pitch.mp4'),
  },
  {
    title: 'About Me Reflection',
    tags: ['Communication Skills', 'Professionalism'],
    made: 'Reflects on my experiences, personal development and direction as a computer security student.',
    learned:
      'Writing it helped me connect my education, volunteering, and co-op experiences into one picture of the direction I want to take.',
    goalConnection: 'This helped me recognize how my experiences have shaped my career direction and professional values.',
    links: [{ label: 'Read About Me', href: assetUrl('assets/documents/Tehreem_Asad_-_About_Me.pdf') }],
  },
  {
    title: 'SMART Goals',
    tags: ['Problem Analysis', 'Economics and Project Management'],
    made: 'Identifies professional development objectives and practical steps for building workplace knowledge and skills.',
    learned:
      'Writing them made my growth measurable. They connect careful analysis from Cyber Security with the evidence-based work I do in finance.',
    goalConnection: 'These goals give me a practical path to develop the technical skills and knowledge I need for a career in cybersecurity and GRC.',
    links: [{ label: 'Read my goals', href: assetUrl('assets/documents/SMART_Goals_Tehreem.pdf') }],
  },
];

export const photoAlbum: { src: string; alt: string }[] = [
  { src: assetUrl('assets/images/photography1.jpg'), alt: 'Clear water over colourful stones on a lake bed' },
  { src: assetUrl('assets/images/photography2.jpg'), alt: 'Dandelions in the grass with a modern building behind' },
  { src: assetUrl('assets/images/photography3.jpg'), alt: 'Niagara Falls with a tour boat and a rainbow' },
  { src: assetUrl('assets/images/photography4.jpg'), alt: 'Young sapling growing at the base of a mossy tree trunk' },
  { src: assetUrl('assets/images/photography12.jpg'), alt: 'Modern university building with towers fading into morning fog' },
  { src: assetUrl('assets/images/photography6.jpg'), alt: 'City skyline at night with a street lamp and orange traffic barriers' },
  { src: assetUrl('assets/images/photography15.jpg'), alt: 'Wooden plank footbridge crossing a fast river with a stone wall behind' },
  { src: assetUrl('assets/images/photography13.jpg'), alt: 'Small pink wildflowers growing among green moss on rocky ground' },
  { src: assetUrl('assets/images/photography14.jpg'), alt: 'Black cow grazing in a mountain meadow with yellow wildflowers and snowy peaks' },
  { src: assetUrl('assets/images/photography9.jpg'), alt: 'Mountain meadow with wildflowers under a blue sky' },
  { src: assetUrl('assets/images/photography8.jpg'), alt: 'Rows of cherry trees in an orchard with a grass path' },
  { src: assetUrl('assets/images/photography7.jpg'), alt: 'Mallard duck swimming in a pond beside flowering shrubs' },
  { src: assetUrl('assets/images/photography5.jpg'), alt: 'Wooden pavilion by a mountain lake at dusk' },
  { src: assetUrl('assets/images/photography10.jpg'), alt: 'Seagull standing on grass in a park with people walking nearby' },
  { src: assetUrl('assets/images/photography11.jpg'), alt: 'Person standing on a manhole cover framed by a painted crab on the pavement' },
];

export type GoalArea = 'Cyber Security' | 'Computer Science';

export interface Goal {
  area: GoalArea;
  title: string;
  description: string;
  target: string;
  status: string;
}

export const goals: Goal[] = [
  {
    area: 'Computer Science and Cyber Security',
    title: 'Strengthen Programming and Systems Skills',
    description:
      'Strengthen my practical skills in Java, Python, C, Linux and Bash. Focus on data structures, algorithms, problem-solving, command-line navigation, file permissions and scripting. Apply these skills through regular coding practice, terminal exercises and hands-on projects.',
    target: 'August 2027',
    status: 'In Progress',
  },
  {
    area: 'Cyber Security',
    title: 'Develop Web Application Security Skills',
    description:
      'Build a stronger understanding of common web application vulnerabilities, particularly the OWASP Top 10. Practise identifying security weaknesses and applying secure coding principles when developing applications with Node.js and Express.',
    target: 'March 2027',
    status: 'In Progress',
  },
  {
    area: 'Cyber Security',
    title: 'Learn Threat Analysis and Security Testing',
    description:
      'Develop foundational skills in threat analysis and security testing through legal lab environments. Continue exploring tools such as Kali Linux, Metasploit, Shodan and Maltego to understand reconnaissance, vulnerability identification and security assessment.',
    target: 'December 2026',
    status: 'Completed',
  },
  {
    area: 'Financial Reporting and Analysis',
    title: 'Improve Financial Reporting and Analysis',
    description:
      'Manage financial actuals for three JPSSD branches by analyzing large BI reports with Excel PivotTables, updating forecasting sheets, monitoring expenditures and maintaining detailed supporting backups. Develop an efficient and consistent process for accurate branch-level financial reporting.',
    target: 'October, 2026',
    status: 'Completed',
  },
  {
    area: 'Automate P-Card Reporting',
    title: 'Develop a Python Script for P-Card Report Automation',
    description:
      'Develop a Python script to automate the monthly P-card reporting process by renaming reports based on cost centre and branch, identifying the correct recipients, and preparing Outlook emails with the appropriate attachments and reporting details.',
    target: 'December 2026',
    status: 'Completed',
  },
  {
    area: 'Cyber Security',
    title: 'Complete Cybersecurity Certifications and Training',
    description:
      'Complete the Google Cybersecurity Professional Certificate and pursue further learning in Governance, Risk and Compliance (GRC). Work toward CompTIA Security+ and continue developing practical skills through TryHackMe.',
    target: 'December 2027',
    status: 'Started studying for Google Cybersecurity Certificate',
  },
];

export const resumeFile: string | null = 'assets/documents/Resume(co-op).pdf';

