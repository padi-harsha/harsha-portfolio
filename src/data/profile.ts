export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  accentColor: string;
  summary: string;
  responsibilities: string[];
  focusAreas: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  status?: string;
  accentColor: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  grade: string;
  track: string;
  accentColor: string;
}

export interface LeadershipEntry {
  id: string;
  title: string;
  subtitle: string;
  yearOrPeriod: string;
  accentColor: string;
  details: string[];
}

export const RESUME_CONFIG = {
  isAvailable: true,
  downloadHref: `${import.meta.env.BASE_URL}resume/Padi_Harsha_Vardhan_Resume.pdf`,
  pdfPath: `${import.meta.env.BASE_URL}resume/Padi_Harsha_Vardhan_Resume.pdf`,
  fileName: 'Padi_Harsha_Vardhan_Resume.pdf',
  directoryNote: 'public/resume/Padi_Harsha_Vardhan_Resume.pdf',
} as const;

export const PROFILE = {
  monogram: 'PHV',
  fullName: 'Padi Harsha Vardhan',
  firstName: 'Padi Harsha',
  lastName: 'Vardhan',
  identity: 'Computer Science & Engineering Undergraduate (2028) · Full-Stack Developer',
  heroHeadline: 'Building full-stack systems, REST APIs, and real-time interfaces.',
  heroSubheadline:
    'Hands-on experience across React, TypeScript, Node.js, MongoDB, and Socket.IO, alongside Java and Python. Seeking an entry-level software engineering role where I can contribute and grow.',
  location: 'Hyderabad, Telangana, India',
  shortLocation: 'Hyderabad, Telangana',
  email: 'padiharsha@gmail.com',
  linkedin: 'https://linkedin.com/in/p-harsha-vardhan-162863340',
  github: 'https://github.com/padi-harsha',
  portfolioUrl: 'https://harsha-portfolio-beta.vercel.app/',
  graduationYear: '2028',
  cgpa: '8.8/10',
  aboutLead:
    'I bridge structured backend engineering with responsive, real-time web interfaces.',
  aboutPoints: [
    'Computer Science and Engineering undergraduate (2024–2028, 8.8/10 CGPA) at Marri Laxman Reddy Institute of Technology and Management with hands-on experience in full-stack development, REST APIs, JWT authentication, and real-time applications.',
    'Currently an AI Engineer Intern at Kodera Infotech (July 2026 – Present), collaborating across 15–20 team members on web application development and digital creatives.',
    'Exploring the intersection of software engineering, AI/ML concepts, and interactive web design while serving as Class Representative for a 60-student cohort since 2024.',
  ],
  aboutHighlights: [
    {
      label: 'Internship',
      value: 'AI Engineer Intern',
      detail: 'Kodera Infotech · July 2026 – Present',
      accent: '#B86443',
    },
    {
      label: 'Education',
      value: 'B.Tech CSE · 8.8/10',
      detail: 'MLRITM, Hyderabad · 2024–2028',
      accent: '#6B8E7B',
    },
    {
      label: 'Engineering Focus',
      value: 'Full-Stack & Real-Time',
      detail: 'REST APIs, JWT Auth & Socket.IO',
      accent: '#243B35',
    },
    {
      label: 'Leadership',
      value: 'Class Representative',
      detail: '60-student cohort · Since 2024',
      accent: '#B7C9B1',
    },
  ],
} as const;

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'kodera-infotech',
    role: 'AI Engineer Intern',
    organization: 'Kodera Infotech',
    period: 'July 2026 – Present',
    accentColor: '#B86443',
    summary:
      'Contributing to web application development and cross-team project coordination in an active multi-team environment.',
    responsibilities: [
      'Collaborate with 15–20 members across multiple teams to coordinate tasks and support project execution.',
      'Contribute to web application development across assigned workflows.',
      'Created or edited approximately 15 digital and promotional creatives.',
    ],
    focusAreas: ['Web Application Development', 'Cross-Team Coordination', 'Digital Creatives'],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: 'mlritm-btech',
    degree: 'B.Tech — Computer Science and Engineering',
    institution: 'Marri Laxman Reddy Institute of Technology and Management',
    period: '2024 – 2028',
    status: 'Expected',
    scoreLabel: 'CGPA',
    scoreValue: '8.8/10',
    accentColor: '#6B8E7B',
  },
  {
    id: 'narayana-inter',
    degree: 'Intermediate',
    institution: 'Narayana Junior College',
    period: '2022 – 2024',
    scoreLabel: 'CGPA',
    scoreValue: '8.95',
    accentColor: '#B86443',
  },
  {
    id: 'narayana-ssc',
    degree: 'SSC',
    institution: 'Narayana High School',
    period: '2022',
    scoreLabel: 'CGPA',
    scoreValue: '9.2',
    accentColor: '#B7C9B1',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'eduskills-java',
    title: 'Java Full Stack Developer',
    issuer: 'EduSkills',
    grade: 'Grade O',
    track: 'Java & Full-Stack Web Engineering',
    accentColor: '#B86443',
  },
  {
    id: 'eduskills-mern',
    title: 'MERN Full Stack Development + Project',
    issuer: 'EduSkills',
    grade: 'Grade A',
    track: 'MongoDB · Express · React · Node.js',
    accentColor: '#6B8E7B',
  },
  {
    id: 'eduskills-python',
    title: 'Python Full Stack Development + Project',
    issuer: 'EduSkills',
    grade: 'Grade O',
    track: 'Python Full-Stack Development',
    accentColor: '#243B35',
  },
  {
    id: 'eduskills-aiml',
    title: 'Google AI-ML',
    issuer: 'EduSkills',
    grade: 'Grade O',
    track: 'Artificial Intelligence & Machine Learning',
    accentColor: '#B7C9B1',
  },
];

export const LEADERSHIP_AND_ACHIEVEMENTS: LeadershipEntry[] = [
  {
    id: 'class-representative',
    title: 'Class Representative',
    subtitle: 'Student–Faculty Coordination',
    yearOrPeriod: 'Since 2024',
    accentColor: '#6B8E7B',
    details: [
      'Serving as Class Representative since 2024.',
      'Coordinate student–faculty communication for 60 students.',
    ],
  },
  {
    id: 'engineers-day',
    title: "Engineers' Day Binary Code Event",
    subtitle: 'Technical Event Organization',
    yearOrPeriod: 'Campus Event',
    accentColor: '#B86443',
    details: [
      'Organized an event for 50 participants with a 3-member team.',
    ],
  },
  {
    id: 'smart-india-hackathon',
    title: 'Smart India Hackathon',
    subtitle: 'College-Level Selection Round — Top Five Teams',
    yearOrPeriod: 'Hackathon Concept',
    accentColor: '#243B35',
    details: [
      'Placed among the top five teams in the college-level selection round.',
      'Presented an AR cultural heritage concept.',
    ],
  },
  {
    id: 'data-glitch-2026',
    title: 'Data Glitch 2026 — FraudLens AI',
    subtitle: 'Team Inazuma Trio',
    yearOrPeriod: '2026',
    accentColor: '#B86443',
    details: [
      'Collaborated with Team Inazuma Trio on FraudLens AI, a financial fraud detection concept.',
    ],
  },
  {
    id: 'youth4impact',
    title: 'Youth4Impact',
    subtitle: 'Leadership & Domain Training Programmes',
    yearOrPeriod: 'Completed',
    accentColor: '#6B8E7B',
    details: [
      'Completed both the Leadership Programme and the Domain Training Programme.',
    ],
  },
];
