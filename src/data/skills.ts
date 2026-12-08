export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'ai-ml'
  | 'tools'
  | 'deployment'
  | 'cs-core';

export interface SkillNode {
  id: string;
  label: string;
  category: SkillCategoryId;
  relatedProjects: string[];
  connections: string[];
  summary: string;
}

export interface SkillCategoryMeta {
  id: SkillCategoryId;
  title: string;
  shortTitle: string;
  accentColor: string;
  description: string;
}

export const SKILL_CATEGORIES: SkillCategoryMeta[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    shortTitle: 'Languages',
    accentColor: '#B86443',
    description: 'Core languages used across full-stack web apps, Java services, scripting, and problem solving.',
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    shortTitle: 'Frontend',
    accentColor: '#6B8E7B',
    description: 'Component systems, responsive editorial layouts, routing, and client-side graphics.',
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortTitle: 'Backend',
    accentColor: '#243B35',
    description: 'REST APIs, role-based access control, JWT authentication, and real-time WebSocket servers.',
  },
  {
    id: 'databases',
    title: 'Databases',
    shortTitle: 'Databases',
    accentColor: '#6B8E7B',
    description: 'Relational and document schema modeling, indexing, and structured data queries.',
  },
  {
    id: 'ai-ml',
    title: 'AI and Machine Learning',
    shortTitle: 'AI & ML',
    accentColor: '#B86443',
    description: 'Applied ML foundations, Google AI-ML curriculum (Grade O), and hackathon fraud/AR exploration.',
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    shortTitle: 'Developer Tools',
    accentColor: '#243B35',
    description: 'API verification, IDE diagnostics, and daily engineering workflow utilities.',
  },
  {
    id: 'deployment',
    title: 'Deployment and Version Control',
    shortTitle: 'Deployment & Git',
    accentColor: '#6B8E7B',
    description: 'Branching workflows, repository hosting, and production frontend/backend deployments.',
  },
  {
    id: 'cs-core',
    title: 'Core Computer Science Subjects',
    shortTitle: 'CS Core',
    accentColor: '#B86443',
    description: 'Academic foundations supporting algorithmic efficiency, concurrency, and system design.',
  },
];

export const SKILL_NODES: SkillNode[] = [
  // 1. Programming Languages
  {
    id: 'java',
    label: 'Java',
    category: 'languages',
    relatedProjects: ['online-java-compiler', 'pixshift'],
    connections: ['spring-boot', 'oop', 'dsa'],
    summary: 'Object-oriented programming, JDK 17 REST APIs, and EduSkills Java Full Stack Developer (Grade O).',
  },
  {
    id: 'python',
    label: 'Python',
    category: 'languages',
    relatedProjects: ['ad-click-fraud-detection'],
    connections: ['google-aiml', 'dsa'],
    summary: 'EduSkills Python Full Stack Development + Project (Grade O) and AI/ML experimentation.',
  },
  {
    id: 'c',
    label: 'C',
    category: 'languages',
    relatedProjects: [],
    connections: ['dsa', 'os'],
    summary: 'Procedural programming, pointers, memory fundamentals, and academic data structures.',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    category: 'languages',
    relatedProjects: ['livequiz', 'contentcraft-ai', 'nexora', 'stockflow', 'pixshift'],
    connections: ['react', 'nodejs', 'typescript'],
    summary: 'Core language across deployed React applications, Node.js servers, and browser APIs.',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    category: 'languages',
    relatedProjects: ['smartdine', 'developer-portfolio'],
    connections: ['react', 'nodejs', 'javascript'],
    summary: 'Strict static typing used in SmartDine’s multi-role MERN architecture and this portfolio.',
  },

  // 2. Frontend Development
  {
    id: 'html',
    label: 'HTML',
    category: 'frontend',
    relatedProjects: ['livequiz', 'contentcraft-ai', 'nexora', 'stockflow', 'pixshift'],
    connections: ['css', 'canvas-api', 'react'],
    summary: 'Semantic landmarks, accessible forms/dialogs, and document structure.',
  },
  {
    id: 'css',
    label: 'CSS',
    category: 'frontend',
    relatedProjects: ['contentcraft-ai', 'pixshift', 'developer-portfolio'],
    connections: ['html', 'tailwind'],
    summary: 'Fluid responsive layouts, custom properties, and CSS transitions.',
  },
  {
    id: 'react',
    label: 'React.js',
    category: 'frontend',
    relatedProjects: [
      'livequiz',
      'smartdine',
      'contentcraft-ai',
      'nexora',
      'stockflow',
      'tripora',
      'tastora',
      'voyara',
      'furnora',
      'pixshift',
      'developer-portfolio',
    ],
    connections: ['javascript', 'typescript', 'tailwind', 'vercel'],
    summary: 'Primary UI library across 10+ applications including hooks, Context, and React Router.',
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    category: 'frontend',
    relatedProjects: ['nexora', 'tripora', 'tastora', 'developer-portfolio'],
    connections: ['css', 'react'],
    summary: 'Utility-first styling for rapid, consistent responsive layouts.',
  },
  {
    id: 'canvas-api',
    label: 'Canvas API',
    category: 'frontend',
    relatedProjects: ['pixshift'],
    connections: ['html', 'javascript'],
    summary: 'Client-side image decoding and JPG/PNG/WebP format re-encoding in PixShift.',
  },

  // 3. Backend Development
  {
    id: 'nodejs',
    label: 'Node.js',
    category: 'backend',
    relatedProjects: ['livequiz', 'smartdine', 'complaint-tracking-system'],
    connections: ['expressjs', 'socketio', 'javascript', 'typescript'],
    summary: 'Server-side JavaScript runtime powering REST and WebSocket backends.',
  },
  {
    id: 'expressjs',
    label: 'Express.js',
    category: 'backend',
    relatedProjects: ['livequiz', 'smartdine', 'complaint-tracking-system'],
    connections: ['nodejs', 'rest-apis', 'jwt'],
    summary: 'Structured API routing, middleware validation, and role-based access guards.',
  },
  {
    id: 'rest-apis',
    label: 'REST APIs',
    category: 'backend',
    relatedProjects: ['livequiz', 'smartdine', 'complaint-tracking-system', 'online-java-compiler', 'pixshift'],
    connections: ['expressjs', 'spring-boot', 'postman'],
    summary: 'Resource-oriented HTTP endpoint design and client-server data contracts.',
  },
  {
    id: 'socketio',
    label: 'Socket.IO',
    category: 'backend',
    relatedProjects: ['livequiz', 'smartdine'],
    connections: ['nodejs', 'expressjs', 'react'],
    summary: 'Bi-directional real-time room synchronization for live quizzes and restaurant order status.',
  },
  {
    id: 'jwt',
    label: 'JWT & RBAC',
    category: 'backend',
    relatedProjects: ['livequiz', 'smartdine'],
    connections: ['expressjs', 'rest-apis'],
    summary: 'Token-based authentication and role-based access control across staff dashboards.',
  },
  {
    id: 'spring-boot',
    label: 'Spring Boot',
    category: 'backend',
    relatedProjects: ['online-java-compiler', 'pixshift'],
    connections: ['java', 'rest-apis'],
    summary: 'Java REST backend framework used in Online Java Compiler prototyping and PixShift backend design.',
  },

  // 4. Databases
  {
    id: 'mongodb',
    label: 'MongoDB',
    category: 'databases',
    relatedProjects: ['livequiz', 'smartdine', 'complaint-tracking-system'],
    connections: ['expressjs', 'dbms'],
    summary: 'Document modeling across MongoDB Atlas and 13 structured schemas in SmartDine.',
  },
  {
    id: 'sql',
    label: 'SQL',
    category: 'databases',
    relatedProjects: ['ad-click-fraud-detection'],
    connections: ['dbms', 'spring-boot'],
    summary: 'Relational schema design, normalization, joins, and structured queries.',
  },

  // 5. AI and Machine Learning
  {
    id: 'google-aiml',
    label: 'Google AI-ML (EduSkills)',
    category: 'ai-ml',
    relatedProjects: ['fraudlens-ai', 'ad-click-fraud-detection'],
    connections: ['python', 'fraud-concepts'],
    summary: 'Completed EduSkills Google AI-ML program with Grade O.',
  },
  {
    id: 'fraud-concepts',
    label: 'Applied AI & Fraud Concepts',
    category: 'ai-ml',
    relatedProjects: ['fraudlens-ai', 'ad-click-fraud-detection', 'ar-cultural-heritage'],
    connections: ['google-aiml', 'python'],
    summary: 'Hackathon and academic concept design for FraudLens AI (Data Glitch 2026) and clickstream study.',
  },

  // 6. Developer Tools
  {
    id: 'postman',
    label: 'Postman',
    category: 'tools',
    relatedProjects: ['livequiz', 'smartdine', 'online-java-compiler'],
    connections: ['rest-apis', 'expressjs'],
    summary: 'API request testing, JWT header verification, and payload debugging.',
  },
  {
    id: 'vscode',
    label: 'VS Code',
    category: 'tools',
    relatedProjects: ['livequiz', 'smartdine', 'stockflow', 'contentcraft-ai', 'nexora', 'pixshift'],
    connections: ['git', 'typescript'],
    summary: 'Primary development editor for TypeScript, React, and Node.js workflows.',
  },

  // 7. Deployment and Version Control
  {
    id: 'git',
    label: 'Git',
    category: 'deployment',
    relatedProjects: ['contentcraft-ai', 'nexora', 'stockflow', 'pixshift', 'developer-portfolio'],
    connections: ['github'],
    summary: 'Version history tracking, branching, and collaborative code workflows.',
  },
  {
    id: 'github',
    label: 'GitHub',
    category: 'deployment',
    relatedProjects: ['contentcraft-ai', 'nexora', 'stockflow', 'pixshift', 'developer-portfolio'],
    connections: ['git', 'vercel'],
    summary: 'Repository hosting and source-connected deployments for public projects.',
  },
  {
    id: 'vercel',
    label: 'Vercel',
    category: 'deployment',
    relatedProjects: ['livequiz', 'contentcraft-ai', 'nexora', 'stockflow', 'developer-portfolio'],
    connections: ['react', 'github'],
    summary: 'Production frontend hosting across 5 deployed web applications.',
  },
  {
    id: 'render',
    label: 'Render',
    category: 'deployment',
    relatedProjects: ['livequiz'],
    connections: ['nodejs', 'expressjs'],
    summary: 'Backend service hosting for Node.js and Express.js APIs.',
  },

  // 8. Core Computer Science Subjects
  {
    id: 'dsa',
    label: 'Data Structures & Algorithms',
    category: 'cs-core',
    relatedProjects: [],
    connections: ['java', 'python', 'c', 'oop'],
    summary: 'Problem solving across arrays, trees, graphs, sorting, and complexity analysis.',
  },
  {
    id: 'oop',
    label: 'OOP',
    category: 'cs-core',
    relatedProjects: ['smartdine', 'online-java-compiler'],
    connections: ['java', 'typescript', 'dsa'],
    summary: 'Encapsulation, modular class hierarchies, and clean domain abstractions.',
  },
  {
    id: 'dbms',
    label: 'DBMS',
    category: 'cs-core',
    relatedProjects: ['livequiz', 'smartdine', 'complaint-tracking-system'],
    connections: ['sql', 'mongodb'],
    summary: 'Database normalization, indexing, and transaction integrity principles.',
  },
  {
    id: 'os',
    label: 'Operating Systems',
    category: 'cs-core',
    relatedProjects: [],
    connections: ['c', 'nodejs'],
    summary: 'Processes, threads, scheduling, synchronization, and memory management.',
  },
];
