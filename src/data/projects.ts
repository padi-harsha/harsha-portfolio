export type ProjectCategory =
  | 'Full-Stack'
  | 'Frontend'
  | 'Utility & Specialized'
  | 'AI / ML & Hackathon'
  | 'Additional & Office';

export type ProjectDevelopmentStatus =
  | 'Deployed'
  | 'Completed locally'
  | 'Academic case study'
  | 'Frontend developed'
  | 'Frontend completed'
  | 'Local development'
  | 'Partially developed'
  | 'Development started'
  | 'Hackathon concept'
  | 'Verification pending'
  | 'Planning stage';

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  solution: string;
  implementation: string;
  outcome: string;
  architecture: string[];
}

export interface ProjectEntry {
  slug: string;
  indexLabel: string;
  name: string;
  category: ProjectCategory;
  subtitle: string;
  featured: boolean;
  classification: 'Full-Stack System' | 'Frontend Application' | 'Utility / Specialized' | 'AI / ML & Concept';
  status: ProjectDevelopmentStatus;
  accentColor: string;
  summary: string;
  techStack: string[];
  verifiedFeatures: string[];
  screenshot?: string;
  screenshotAlt?: string;
  interactivePreviewType?: 'smartdine' | 'pixshift';
  liveUrl?: string;
  alternateLiveUrls?: string[];
  repoUrl?: string;
  teamInfo?: string;
  contributionScope: string;
  caseStudy: ProjectCaseStudy;
}

export interface RoadmapProject {
  number: string;
  name: string;
  scope: string;
  status: 'Planned' | 'On Hold';
}

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Full-Stack',
  'Frontend',
  'Utility & Specialized',
  'AI / ML & Hackathon',
  'Additional & Office',
];

export const PROJECT_STATUSES: Array<'All' | ProjectDevelopmentStatus> = [
  'All',
  'Deployed',
  'Completed locally',
  'Frontend completed',
  'Frontend developed',
  'Local development',
  'Academic case study',
  'Partially developed',
  'Hackathon concept',
  'Development started',
  'Verification pending',
  'Planning stage',
];

export const PROJECTS: ProjectEntry[] = [
  // ================= FULL-STACK PROJECTS (01–05) =================
  {
    slug: 'livequiz',
    indexLabel: '01',
    name: 'LiveQuiz',
    category: 'Full-Stack',
    subtitle: 'Real-Time Online Quiz System',
    featured: true,
    classification: 'Full-Stack System',
    status: 'Deployed',
    accentColor: '#B86443',
    summary:
      'Real-time multiplayer quiz application with dedicated host and player interfaces, room-code joining, timed questions, scoring, and leaderboards.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Socket.IO', 'JWT'],
    verifiedFeatures: [
      'Host and player workflow separation',
      'Room-code joining for live quiz rooms',
      'Timed question rounds',
      'Real-time scoring and leaderboard updates',
    ],
    screenshot: '/projects/livequiz.webp',
    screenshotAlt:
      'LiveQuiz deployed web application showing Think fast. Play smarter. with Join a quiz and Host a quiz actions',
    liveUrl: 'https://livequiz-seven.vercel.app/',
    contributionScope:
      'Full-stack architecture, Socket.IO room synchronization, JWT-backed endpoints, and React UI',
    caseStudy: {
      overview:
        'LiveQuiz is a real-time multiplayer quiz application enabling hosts to create sessions and players to join via room codes.',
      problem:
        'Group quiz sessions conducted with static forms lack synchronized timers, room-based access, and instant scoring.',
      solution:
        'Built a React and Node.js platform backed by MongoDB Atlas and Socket.IO to synchronize rooms, timers, submissions, and leaderboards across clients.',
      implementation:
        'Developed host quiz management and player join/play screens in React, REST routes with Express.js + JWT, and real-time room event channels in Socket.IO.',
      outcome: 'Deployed live at livequiz-seven.vercel.app.',
      architecture: [
        'React frontend splitting host controls and participant screens',
        'Node.js + Express.js backend with JWT authentication',
        'Socket.IO bi-directional rooms for join codes, timers, and scores',
        'MongoDB Atlas persistence for quizzes and session data',
      ],
    },
  },
  {
    slug: 'smartdine',
    indexLabel: '02',
    name: 'SmartDine',
    category: 'Full-Stack',
    subtitle: 'Restaurant Ordering System',
    featured: true,
    classification: 'Full-Stack System',
    status: 'Completed locally',
    accentColor: '#6B8E7B',
    summary:
      'Full-stack MERN and TypeScript restaurant platform supporting QR table ordering, order tracking, menu management, and role-based operational dashboards.',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT'],
    verifiedFeatures: [
      'QR-based customer ordering and table selection',
      'Real-time order tracking via Socket.IO',
      'Kitchen, Waiter, and Admin operational dashboards',
      'JWT authentication and role-based access control',
      '13 MongoDB data models (payment, chatbot, review, offer, and extra staff modules pending source verification)',
    ],
    interactivePreviewType: 'smartdine',
    contributionScope:
      'End-to-end TypeScript MERN development, RBAC security, 13 MongoDB schemas, and real-time dashboards',
    caseStudy: {
      overview:
        'SmartDine connects QR table ordering with real-time kitchen, waiter, and admin dashboards.',
      problem:
        'Manual dining order handoffs introduce delays and omit live order visibility between guests and restaurant staff.',
      solution:
        'Created a TypeScript MERN architecture using JWT RBAC and Socket.IO broadcasts so table orders sync across Kitchen, Waiter, and Admin dashboards.',
      implementation:
        'Implemented QR table selection and ordering UI, Express.js APIs with JWT role guards, 13 MongoDB schemas, and Socket.IO order status events.',
      outcome:
        'Completed locally; public deployment and verification of additional payment/chatbot/review/offer modules remain pending.',
      architecture: [
        'React + TypeScript frontend for Guest QR, Kitchen, Waiter, and Admin views',
        'Express.js REST API secured with JWT and RBAC middleware',
        'Socket.IO real-time order state updates',
        'MongoDB layer structured across 13 data models',
      ],
    },
  },
  {
    slug: 'complaint-tracking-system',
    indexLabel: '03',
    name: 'Complaint Registration and Tracking System',
    category: 'Full-Stack',
    subtitle: 'Academic Full-Stack Case Study',
    featured: false,
    classification: 'Full-Stack System',
    status: 'Academic case study',
    accentColor: '#243B35',
    summary:
      'Academic full-stack web system for complaint submission, status tracking, category filtering, and resolution management.',
    techStack: ['Node.js', 'Express.js', 'MongoDB'],
    verifiedFeatures: [
      'Structured complaint registration workflow',
      'Complaint status tracking across lifecycle stages',
      'Filtering and resolution management for coordinators',
    ],
    teamInfo: 'Team: Padi Harsha Vardhan and P. Sai Kumar · Guide: Dr. N. Satheesh Kumar',
    contributionScope: 'Co-built academic full-stack backend and tracking workflows',
    caseStudy: {
      overview:
        'An academic full-stack case study built with P. Sai Kumar under the guidance of Dr. N. Satheesh Kumar to centralize complaint intake and resolution.',
      problem:
        'Unstructured complaint handling makes it difficult to filter pending issues or track resolution progress.',
      solution:
        'Designed a Node.js, Express.js, and MongoDB system enabling structured complaint submission, filtering, and resolution status updates.',
      implementation:
        'Implemented Express.js routing and MongoDB schemas for complaint records, filtering queries, and status transitions.',
      outcome: 'Completed as an academic full-stack case study; no public deployment link available.',
      architecture: [
        'Node.js and Express.js API routes for submission and resolution updates',
        'MongoDB persistence for complaint records and status filtering',
      ],
    },
  },
  {
    slug: 'attendease',
    indexLabel: '04',
    name: 'AttendEase',
    category: 'Full-Stack',
    subtitle: 'Employee Attendance Management System',
    featured: false,
    classification: 'Full-Stack System',
    status: 'Verification pending',
    accentColor: '#6B8E7B',
    summary:
      'Office team project focused on employee attendance tracking, employee record management, and attendance reporting.',
    techStack: ['Web Stack (Verification Pending)'],
    verifiedFeatures: [
      'Employee attendance tracking workflow',
      'Employee management concepts',
      'Attendance reporting views (exact stack & deployment pending source verification)',
    ],
    teamInfo: 'Office team project',
    contributionScope: 'Team contributor on attendance and management workflows',
    caseStudy: {
      overview:
        'AttendEase is an office team project addressing employee attendance tracking and reporting.',
      problem:
        'Coordinating attendance logs and reporting across teams requires centralized tracking.',
      solution:
        'Structured around attendance logging, employee directories, and reporting views.',
      implementation:
        'Developed within an office team setting; exact repository details and current deployment status are pending verification.',
      outcome: 'Listed in project inventory pending repository inspection.',
      architecture: ['Attendance tracking, employee management, and reporting modules (pending verification)'],
    },
  },
  {
    slug: 'online-java-compiler',
    indexLabel: '05',
    name: 'Online Java Compiler',
    category: 'Full-Stack',
    subtitle: 'Browser-Based Java REST Execution System',
    featured: false,
    classification: 'Full-Stack System',
    status: 'Partially developed',
    accentColor: '#B86443',
    summary:
      'Partially developed browser-based Java compilation and execution system exploring Spring Boot REST APIs and JDK 17.',
    techStack: ['Java', 'Spring Boot', 'JDK 17', 'REST APIs', 'Postman'],
    verifiedFeatures: [
      'REST API endpoint exploration using Spring Boot and JDK 17',
      'API testing via Postman',
      'Partially developed — code execution functionality is not yet operational',
    ],
    contributionScope: 'Spring Boot REST API prototyping and Postman testing',
    caseStudy: {
      overview:
        'An exploratory Java and Spring Boot project aimed at compiling and executing Java snippets through a REST interface.',
      problem:
        'Running quick Java experiments without setting up a local IDE requires a safe server-side execution interface.',
      solution:
        'Prototyped REST endpoints with Spring Boot and JDK 17 and verified request/response shapes in Postman.',
      implementation:
        'Built initial Spring Boot API scaffolding; full sandboxed code execution remains unfinished and is explicitly marked partially developed.',
      outcome: 'Partially developed prototype; execution engine is not operational.',
      architecture: [
        'Java + JDK 17 runtime foundation',
        'Spring Boot REST API scaffolding tested via Postman',
      ],
    },
  },

  // ================= FRONTEND DEVELOPMENT PROJECTS (06–13) =================
  {
    slug: 'contentcraft-ai',
    indexLabel: '06',
    name: 'ContentCraft AI',
    category: 'Frontend',
    subtitle: 'Content Creation Workspace Interface',
    featured: true,
    classification: 'Frontend Application',
    status: 'Deployed',
    accentColor: '#6B8E7B',
    summary:
      'Deployed React + Vite writing workspace featuring multi-format templates, draft editing, favorites, and localStorage history using simulated in-browser content.',
    techStack: ['React', 'Vite', 'CSS', 'LocalStorage', 'Lucide Icons'],
    verifiedFeatures: [
      'Dashboard with weekly writing metrics and quick launchers',
      'Templates for blogs, emails, social posts, and scripts',
      'Draft editor, favorites, and history stored in localStorage',
      'Simulated client-side content assembly (no live LLM backend)',
    ],
    screenshot: '/projects/contentcraft-ai.webp',
    screenshotAlt:
      'ContentCraft AI deployed dashboard showing quick generation cards, metrics, and recent drafts',
    liveUrl: 'https://contentcraft-ai-kappa.vercel.app/',
    alternateLiveUrls: ['https://contentcraft-ai-361o.vercel.app/'],
    repoUrl: 'https://github.com/padi-harsha/contentcraft-ai',
    contributionScope: 'Complete frontend workspace architecture, AppContext state, and localStorage hooks',
    caseStudy: {
      overview:
        'ContentCraft AI provides a structured writing workspace for drafting blogs, emails, LinkedIn posts, and scripts in React.',
      problem:
        'Writers switching between formats benefit from reusable templates, a unified editor, and local draft history.',
      solution:
        'Built a six-view React workspace with Context API state and localStorage persistence. As documented in the repo, AI generation is simulated sample content assembled locally in-browser.',
      implementation:
        'Implemented Dashboard, Generator, Templates, History, Favorites, and Settings pages backed by `AppContext` and `useLocalStorage`.',
      outcome:
        'Deployed on Vercel at contentcraft-ai-kappa.vercel.app (and contentcraft-ai-361o.vercel.app) with source code on GitHub.',
      architecture: [
        'React 18 + Vite single-page application',
        'Context API (`AppContext`) + `useLocalStorage` persistence',
        'Simulated in-browser sample content (no external AI backend)',
      ],
    },
  },
  {
    slug: 'nexora',
    indexLabel: '07',
    name: 'NEXORA',
    category: 'Frontend',
    subtitle: 'Social Networking Platform',
    featured: true,
    classification: 'Frontend Application',
    status: 'Deployed',
    accentColor: '#243B35',
    summary:
      'Responsive social networking frontend with authentication screens, user profiles, feeds, stories, messaging UI, and browser persistence.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'LocalStorage'],
    verifiedFeatures: [
      'Guest auth flows (Login, Register, Forgot Password) and demo account fill',
      'Home feed, Explore, Stories, Saved items, and user profiles',
      'Notifications and messaging views across desktop and mobile shells',
      'LocalStorage persistence (`nexora_v1`)',
    ],
    screenshot: '/projects/nexora.webp',
    screenshotAlt:
      'Nexora split-screen login interface featuring Show the work behind the moment panel',
    liveUrl: 'https://nexora-54vj.vercel.app/',
    alternateLiveUrls: ['https://nexora-bice-psi.vercel.app/'],
    repoUrl: 'https://github.com/padi-harsha/nexora',
    contributionScope: 'Frontend layouts, protected/guest routing, and client-side social state',
    caseStudy: {
      overview:
        'NEXORA is a frontend social networking interface built with React, Vite, Tailwind CSS, and React Router.',
      problem:
        'Prototyping multi-view social workflows—feeds, profiles, messaging, and auth—requires cohesive layout shells and predictable client state.',
      solution:
        'Built dual `AuthLayout` and `AppLayout` shells with Tailwind CSS, route guards, and a seeded localStorage store (`nexora_v1`).',
      implementation:
        'Implemented reusable Avatar, PostCard, Stories, UserHoverCard, and Modal components across 11 routes (note: `/` redirects cleanly to `/login` client-side).',
      outcome:
        'Deployed live at nexora-54vj.vercel.app (earlier deployment nexora-bice-psi.vercel.app) with source on GitHub.',
      architecture: [
        'React 18 + Vite + Tailwind CSS v3 + React Router v6',
        'AuthLayout & AppLayout with Sidebar, TopBar, and BottomNav',
        'LocalStorage store (`nexora_v1`) without a backend server',
      ],
    },
  },
  {
    slug: 'stockflow',
    indexLabel: '08',
    name: 'StockFlow',
    category: 'Frontend',
    subtitle: 'Inventory and Warehouse Management',
    featured: true,
    classification: 'Frontend Application',
    status: 'Deployed',
    accentColor: '#6B8E7B',
    summary:
      'Responsive React frontend for inventory monitoring and warehouse operations featuring Recharts visualizations and low-stock alerts.',
    techStack: ['React', 'Vite', 'React Router', 'Recharts', 'Lucide Icons'],
    verifiedFeatures: [
      'KPI summary cards for total products, value, low stock, and out-of-stock',
      '7-day stock movement bar chart and category value donut chart',
      'Dedicated Dashboard, Products, and Stock routes',
      'Client-side store (`useStore`) with transaction log and alerts',
    ],
    screenshot: '/projects/stockflow.webp',
    screenshotAlt:
      'StockFlow inventory dashboard displaying KPI cards, stock movement chart, category donut chart, and low-stock alerts',
    liveUrl: 'https://stockflow-ashy-eight.vercel.app/',
    repoUrl: 'https://github.com/padi-harsha/stockflow',
    contributionScope: 'Frontend architecture, Recharts data visualizations, and inventory state store',
    caseStudy: {
      overview:
        'StockFlow helps warehouse operators inspect inventory values, category distribution, and low-stock alerts in a visual dashboard.',
      problem:
        'Static inventory tables obscure low-stock risks and short-term stock movement patterns.',
      solution:
        'Built a responsive React multi-page frontend integrating Recharts bar and donut charts with seeded stock transaction state.',
      implementation:
        'Implemented Dashboard, Products, and Stock views via React Router v6 and custom `useStore` hook state.',
      outcome: 'Deployed live at stockflow-ashy-eight.vercel.app with source code on GitHub.',
      architecture: [
        'React 18 + Vite + React Router v6',
        'Recharts data visualization components',
        'Frontend-only client store (`useStore`, no backend connected)',
      ],
    },
  },
  {
    slug: 'tripora',
    indexLabel: '09',
    name: 'TRIPORA',
    category: 'Frontend',
    subtitle: 'Travel Planning Platform',
    featured: false,
    classification: 'Frontend Application',
    status: 'Local development',
    accentColor: '#6B8E7B',
    summary:
      'Travel planning frontend focused on destination exploration and trip organization workflows.',
    techStack: ['React', 'Vite', 'Tailwind CSS'],
    verifiedFeatures: [
      'Destination exploration interface',
      'Trip organization layout and planning components',
    ],
    contributionScope: 'Frontend interface design and React component development',
    caseStudy: {
      overview: 'TRIPORA is a local React + Vite + Tailwind CSS travel planning frontend.',
      problem: 'Organizing destinations and trip itineraries across scattered notes creates friction.',
      solution: 'Designed structured destination browsing and trip organization views in React.',
      implementation: 'Built locally with React, Vite, and Tailwind CSS; not publicly deployed.',
      outcome: 'In local development; awaiting public repository or deployment.',
      architecture: ['React + Vite + Tailwind CSS frontend components'],
    },
  },
  {
    slug: 'tastora',
    indexLabel: '10',
    name: 'Tastora',
    category: 'Frontend',
    subtitle: 'Online Food Ordering Platform',
    featured: false,
    classification: 'Frontend Application',
    status: 'Local development',
    accentColor: '#B86443',
    summary:
      'Food browsing, shopping cart, and online food ordering frontend built with React, Vite, and Tailwind CSS.',
    techStack: ['React', 'Vite', 'Tailwind CSS'],
    verifiedFeatures: [
      'Food catalogue and category browsing',
      'Interactive shopping cart and ordering UI',
    ],
    contributionScope: 'E-commerce food ordering UI and cart interactions',
    caseStudy: {
      overview: 'Tastora is a local React frontend for browsing dishes and managing food orders.',
      problem: 'Delivering a clear menu browsing and cart checkout experience across screen sizes.',
      solution: 'Structured responsive menu cards, cart state, and ordering flows in React.',
      implementation: 'Built locally with React, Vite, and Tailwind CSS.',
      outcome: 'Local development frontend project.',
      architecture: ['React + Vite + Tailwind CSS food ordering UI'],
    },
  },
  {
    slug: 'voyara',
    indexLabel: '11',
    name: 'Voyara',
    category: 'Frontend',
    subtitle: 'Travel and Ticket Booking Platform',
    featured: false,
    classification: 'Frontend Application',
    status: 'Local development',
    accentColor: '#243B35',
    summary:
      'Travel discovery and ticket booking frontend interface implemented with React and Vite.',
    techStack: ['React', 'Vite'],
    verifiedFeatures: [
      'Travel discovery browsing views',
      'Ticket booking interface workflow',
    ],
    contributionScope: 'Frontend UI components and booking flow structure',
    caseStudy: {
      overview: 'Voyara explores travel discovery and ticket selection workflows in React.',
      problem: 'Presenting travel options and booking steps cleanly without visual clutter.',
      solution: 'Built modular discovery and booking views in React and Vite.',
      implementation: 'Developed locally using React and Vite.',
      outcome: 'Local development project.',
      architecture: ['React + Vite travel discovery and booking UI'],
    },
  },
  {
    slug: 'furnora',
    indexLabel: '12',
    name: 'Furnora',
    category: 'Frontend',
    subtitle: 'Furniture and Home Decor Platform',
    featured: false,
    classification: 'Frontend Application',
    status: 'Local development',
    accentColor: '#6B8E7B',
    summary:
      'Furniture catalogue and home decor product discovery interface built with React and Vite.',
    techStack: ['React', 'Vite'],
    verifiedFeatures: [
      'Curated furniture catalogue grid',
      'Home decor product discovery and detail layout',
    ],
    contributionScope: 'Frontend catalogue layout and product browsing views',
    caseStudy: {
      overview: 'Furnora is a React frontend showcasing furniture and home decor items.',
      problem: 'Presenting visual furniture collections with clear product discovery filters.',
      solution: 'Created catalogue browsing and shopping interface layouts in React and Vite.',
      implementation: 'Developed locally with React and Vite.',
      outcome: 'Local development project.',
      architecture: ['React + Vite catalogue frontend'],
    },
  },
  {
    slug: 'resalla',
    indexLabel: '13',
    name: 'Resalla',
    category: 'Frontend',
    subtitle: 'C2C Marketplace',
    featured: false,
    classification: 'Frontend Application',
    status: 'Frontend completed',
    accentColor: '#B86443',
    summary:
      'Consumer-to-consumer marketplace frontend featuring product browsing and peer resale listing interfaces.',
    techStack: ['React', 'Vite'],
    verifiedFeatures: [
      'Consumer-to-consumer product browsing',
      'Resale marketplace listing and discovery views',
    ],
    contributionScope: 'Completed frontend marketplace interface',
    caseStudy: {
      overview: 'Resalla is a C2C marketplace frontend designed for browsing and listing pre-owned items.',
      problem: 'Making peer-to-peer item discovery straightforward and structured.',
      solution: 'Designed clean listing cards and resale marketplace navigation.',
      implementation: 'Frontend completed; public deployment remains unconfirmed.',
      outcome: 'Frontend completed; deployment unconfirmed.',
      architecture: ['React frontend marketplace UI'],
    },
  },

  // ================= UTILITY & SPECIALIZED PROJECTS (14–16) =================
  {
    slug: 'pixshift',
    indexLabel: '14',
    name: 'PixShift',
    category: 'Utility & Specialized',
    subtitle: 'Image Format Converter',
    featured: true,
    classification: 'Utility / Specialized',
    status: 'Frontend developed',
    accentColor: '#B86443',
    summary:
      'Three-step browser image converter supporting JPG, PNG, and WebP conversion via HTML5 Canvas, with a Spring Boot backend integration boundary.',
    techStack: ['React', 'Vite', 'React Router', 'Canvas API', 'Spring Boot (Planned)'],
    verifiedFeatures: [
      '3-step workflow: Upload, Configure, and Result',
      'File validation for JPG, PNG, WebP, GIF, and BMP up to 10 MB',
      'Quality slider and white-background handling for JPEG transparency',
      'Isolated `services/api.js` adapter prepared for Spring Boot `/api/convert`',
    ],
    interactivePreviewType: 'pixshift',
    repoUrl: 'https://github.com/padi-harsha/image-format-converter',
    teamInfo: 'Team: Padi Harsha Vardhan and Shivani',
    contributionScope: 'React 19 frontend, validation helpers, Canvas conversion, and API adapter',
    caseStudy: {
      overview:
        'PixShift (`image-format-converter`) delivers a clean three-step browser tool for converting image formats between JPG, PNG, and WebP.',
      problem:
        'Quick format conversion and quality tuning often force users through cluttered, ad-heavy utilities.',
      solution:
        'Built a guided React 19 stepper backed by HTML5 Canvas conversion (`canvas.toBlob`) and a clean `api.js` transport layer for Shivani’s planned Spring Boot endpoint.',
      implementation:
        'Implemented `UploadStep`, `ConfigureStep`, `ResultStep`, `validateImage` checks, and `mockConvert` Canvas processing.',
      outcome: 'Frontend developed and published on GitHub; Spring Boot backend integration planned.',
      architecture: [
        'React 19 + Vite + React Router 7',
        'HTML5 Canvas local decoding and format re-encoding',
        'Configurable `services/api.js` boundary for Spring Boot `/api/convert`',
      ],
    },
  },
  {
    slug: 'unmark',
    indexLabel: '15',
    name: 'Unmark',
    category: 'Utility & Specialized',
    subtitle: 'Image and Video Processing Tool',
    featured: false,
    classification: 'Utility / Specialized',
    status: 'Development started',
    accentColor: '#243B35',
    summary:
      'Media utility project started for removing watermarks from user-owned or authorized image and video assets.',
    techStack: ['Media Processing (In Progress)'],
    verifiedFeatures: [
      'Intended strictly for user-owned or authorized media cleanup',
      'Development started — exact supported formats and pipelines pending verification',
    ],
    contributionScope: 'Early-stage architecture and tool exploration',
    caseStudy: {
      overview:
        'Unmark is an early-stage utility project intended to help creators clean watermarks from their own or authorized media files.',
      problem:
        'Creators occasionally need to restore clean versions of their own archived media assets.',
      solution: 'Started exploring image and video processing workflows for authorized asset cleanup.',
      implementation: 'Development started; specific processing pipelines are not yet finalized.',
      outcome: 'Development started; supported features are unverified and not claimed as complete.',
      architecture: ['Early-stage media utility exploration'],
    },
  },
  {
    slug: 'developer-portfolio',
    indexLabel: '16',
    name: 'Personal Developer Portfolio',
    category: 'Utility & Specialized',
    subtitle: 'Interactive 3D Portfolio & Archive',
    featured: false,
    classification: 'Frontend Application',
    status: 'Deployed',
    accentColor: '#6B8E7B',
    summary:
      'This frontend showcase combining Deep Forest and Warm Ivory editorial design, React Three Fiber 3D architecture, GSAP choreography, and a 28-project archive.',
    techStack: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'GSAP', 'Tailwind CSS'],
    verifiedFeatures: [
      'Interactive 4-layer 3D System Stack with real-time packet pulses',
      'GSAP ScrollTrigger timelines and Lenis smooth scrolling',
      'Light/Dark theme persistence and static PDF resume viewer & download',
      'Full 22-project searchable archive + 6-item roadmap',
    ],
    liveUrl: 'https://harsha-portfolio-beta.vercel.app/',
    repoUrl: 'https://github.com/padi-harsha/harsha-portfolio',
    contributionScope: 'Complete frontend architecture, 3D scene, motion choreography, and QA suite',
    caseStudy: {
      overview:
        'A static React + TypeScript + Three.js portfolio designed to present full-stack projects, engineering skills, and resume credentials.',
      problem:
        'Standard developer portfolios fail to communicate system architecture, genuine project status, and frontend engineering depth.',
      solution:
        'Built a custom interactive 3D architecture hero, searchable multi-filter project archive, case study routing, and verified PDF resume integration.',
      implementation:
        'Engineered with React 19, TypeScript, React Three Fiber, GSAP ScrollTrigger, Lenis, Tailwind CSS, Vitest, and Playwright E2E checks.',
      outcome: 'Hosted on Vercel at harsha-portfolio-beta.vercel.app (current upgrade in workspace).',
      architecture: [
        'React 19 + TypeScript + Vite SPA with `vercel.json` static/PDF rewrites',
        'Lazy-loaded React Three Fiber 3D scene with SVG fallback',
        'Centralized TypeScript data layer (`profile.ts`, `projects.ts`, `skills.ts`)',
      ],
    },
  },

  // ================= AI, ML & HACKATHON PROJECTS (17–19) =================
  {
    slug: 'ad-click-fraud-detection',
    indexLabel: '17',
    name: 'Ad Click Fraud Detection (ML & DL)',
    category: 'AI / ML & Hackathon',
    subtitle: 'Clickstream Fraud Classification',
    featured: false,
    classification: 'AI / ML & Concept',
    status: 'Verification pending',
    accentColor: '#B86443',
    summary:
      'Machine learning and deep learning concept project for detecting fraudulent advertisement clicks via clickstream analysis.',
    techStack: ['Python', 'Django', 'MySQL'],
    verifiedFeatures: [
      'Clickstream pattern analysis and fraud classification concept',
      'Prior notes reference Python, Django, and MySQL (algorithms & metrics pending local source verification)',
    ],
    contributionScope: 'Clickstream ML classification study (pending source verification)',
    caseStudy: {
      overview:
        'An exploration into detecting automated or fraudulent ad click patterns using clickstream classification.',
      problem:
        'Fraudulent ad clicks distort campaign metrics and waste advertising budgets.',
      solution:
        'Explored clickstream feature analysis and ML/DL classification models paired with a Python/Django/MySQL stack.',
      implementation:
        'Documented from prior project notes; exact model architectures, datasets, and source files are pending verification so no accuracy claims are published.',
      outcome: 'Pending source verification; not listed on resume.',
      architecture: ['Python + Django + MySQL clickstream analysis concept (pending verification)'],
    },
  },
  {
    slug: 'fraudlens-ai',
    indexLabel: '18',
    name: 'FraudLens AI',
    category: 'AI / ML & Hackathon',
    subtitle: 'Data Glitch 2026 — Adaptive Financial Fraud Network Detection',
    featured: false,
    classification: 'AI / ML & Concept',
    status: 'Hackathon concept',
    accentColor: '#B86443',
    summary:
      'FinTech hackathon concept developed with Team Inazuma Trio at Data Glitch 2026 addressing adaptive financial fraud network detection.',
    techStack: ['FinTech Concept', 'Fraud Network Analysis'],
    verifiedFeatures: [
      'Problem statement: Adaptive Financial Fraud Network Detection',
      'Resume-verified collaboration with Team Inazuma Trio at Data Glitch 2026',
      'Concept stage — live production AI inference is not claimed',
    ],
    teamInfo: 'Team: Inazuma Trio · Event: Data Glitch 2026',
    contributionScope: 'Team collaboration on financial fraud detection concept',
    caseStudy: {
      overview:
        'FraudLens AI was created with Team Inazuma Trio for Data Glitch 2026 around adaptive financial fraud network detection.',
      problem:
        'Evolving financial fraud networks adapt quickly across accounts and transactions, evading static rule thresholds.',
      solution:
        'Formulated a FinTech fraud detection concept focused on surfacing suspicious network activity.',
      implementation:
        'Developed as a hackathon concept during Data Glitch 2026; verified on resume.',
      outcome: 'Completed hackathon concept with Team Inazuma Trio (2026).',
      architecture: ['Hackathon FinTech fraud-detection concept'],
    },
  },
  {
    slug: 'ar-cultural-heritage',
    indexLabel: '19',
    name: 'AR Cultural Heritage Platform',
    category: 'AI / ML & Hackathon',
    subtitle: 'Smart India Hackathon — College-Level Top 5',
    featured: false,
    classification: 'AI / ML & Concept',
    status: 'Hackathon concept',
    accentColor: '#6B8E7B',
    summary:
      'Smart India Hackathon college-level top-5 concept exploring augmented reality cultural heritage preservation with online and offline accessibility.',
    techStack: ['Unity (Considered)', 'ARCore (Considered)', 'AR Concept'],
    verifiedFeatures: [
      'Top five teams in the Smart India Hackathon college-level selection round',
      'Interactive 3D cultural heritage preservation concept',
      'Online and offline accessibility planning',
    ],
    teamInfo: 'Smart India Hackathon College Selection Team',
    contributionScope: 'Concept formulation and presentation in college selection round',
    caseStudy: {
      overview:
        'An augmented reality cultural heritage concept presented at the Smart India Hackathon college-level selection round.',
      problem:
        'Cultural heritage sites and artifacts often lack engaging, accessible digital preservation for remote or offline learners.',
      solution:
        'Proposed an interactive AR heritage platform considering Unity and ARCore for 3D cultural experiences online and offline.',
      implementation:
        'Reached top five teams in the college-level internal selection round (confirmed on resume); full Unity build not claimed.',
      outcome: 'Top 5 teams in college-level Smart India Hackathon selection round.',
      architecture: ['AR cultural heritage concept (Unity & ARCore evaluated)'],
    },
  },

  // ================= ADDITIONAL & OFFICE PROJECTS (20–22) =================
  {
    slug: 'neo-fit-nexus',
    indexLabel: '20',
    name: 'Neo Fit Nexus',
    category: 'Additional & Office',
    subtitle: 'Fitness & Trainer Interaction Platform',
    featured: false,
    classification: 'Frontend Application',
    status: 'Verification pending',
    accentColor: '#6B8E7B',
    summary:
      'Fitness platform exploring trainer and trainee interaction alongside structured fitness service interfaces.',
    techStack: ['Web UI (Verification Pending)'],
    verifiedFeatures: [
      'Trainer and trainee interaction concepts',
      'Fitness service discovery interfaces (exact features & deployment pending verification)',
    ],
    contributionScope: 'Interface exploration for fitness workflows',
    caseStudy: {
      overview:
        'Neo Fit Nexus explores digital interfaces connecting fitness trainers and trainees.',
      problem:
        'Coordinating trainer guidance and trainee progress requires clear interactive service views.',
      solution: 'Outlined trainer-trainee interaction and service management screens.',
      implementation: 'Pending source repository inspection and deployment verification.',
      outcome: 'Recorded in project inventory pending feature verification.',
      architecture: ['Fitness service & trainer-trainee interface concept'],
    },
  },
  {
    slug: 'pickmate',
    indexLabel: '21',
    name: 'PickMate',
    category: 'Additional & Office',
    subtitle: 'Store Picker Workforce Concept',
    featured: false,
    classification: 'Frontend Application',
    status: 'Frontend completed',
    accentColor: '#243B35',
    summary:
      'Workforce application concept recovered from the original portfolio designed for managing store picker workflows.',
    techStack: ['React', 'Web Application'],
    verifiedFeatures: [
      'Store picker task and workflow concept',
      'Preserved from original portfolio project inventory',
    ],
    contributionScope: 'Workforce workflow UI concept',
    caseStudy: {
      overview:
        'PickMate was featured in the original portfolio as a workforce application concept for managing store picker operations.',
      problem:
        'Store pickers need clear order-picking queues and workflow coordination.',
      solution: 'Designed a focused workforce workflow concept interface.',
      implementation: 'Preserved from existing portfolio data without inventing unverified backend claims.',
      outcome: 'Included in verified portfolio archive.',
      architecture: ['Workforce store-picker UI concept'],
    },
  },
  {
    slug: 'creator-services-marketplace',
    indexLabel: '22',
    name: 'Creator Services Marketplace',
    category: 'Additional & Office',
    subtitle: 'Creator & Media Collaboration Concept',
    featured: false,
    classification: 'Full-Stack System',
    status: 'Planning stage',
    accentColor: '#B86443',
    summary:
      'Marketplace concept connecting social media creators, photographers, videographers, and editors with portfolio, booking, and commission workflows.',
    techStack: ['Architecture & Business Planning'],
    verifiedFeatures: [
      'Service discovery for photographers, videographers, and editors',
      'Portfolio showcase, booking, and collaboration concept',
      'Payment and commission business model definition',
    ],
    contributionScope: 'Requirements gathering, product modeling, and marketplace planning',
    caseStudy: {
      overview:
        'A platform concept designed to connect social media creators with skilled photographers, videographers, and editors.',
      problem:
        'Creators and production specialists often rely on informal DMs to discover talent, compare portfolios, and agree on bookings.',
      solution:
        'Defined requirements for structured service discovery, portfolio management, booking workflows, and a commission-based model.',
      implementation: 'Currently in the requirements and planning stage; not yet implemented in code.',
      outcome: 'Requirements and planning stage concept.',
      architecture: ['Product requirements & marketplace workflow blueprint'],
    },
  },
];

export const ROADMAP_PROJECTS: RoadmapProject[] = [
  {
    number: '23',
    name: 'HireFlow',
    scope: 'Recruitment and AI Resume Screening platform concept',
    status: 'Planned',
  },
  {
    number: '24',
    name: 'HireTrack',
    scope: 'Applicant Tracking System workflow concept',
    status: 'Planned',
  },
  {
    number: '25',
    name: 'CineForge AI',
    scope: 'AI Creative Content Platform concept',
    status: 'On Hold',
  },
  {
    number: '26',
    name: 'Student Task Manager',
    scope: 'Academic task scheduling and deadline planner',
    status: 'Planned',
  },
  {
    number: '27',
    name: 'Expense Tracker',
    scope: 'Personal expense logging and category breakdown tool',
    status: 'Planned',
  },
  {
    number: '28',
    name: 'Job and Resume Management System',
    scope: 'Centralized application tracker and resume version organizer',
    status: 'On Hold',
  },
];
