export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  url: string;
  displayUrl: string;
  repoUrl?: string;
  image: string;
  accent: 'indigo' | 'cyan' | 'amber';
  tagline: string;
  summary: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  highlights: string[];
  architecture: string;
}

export interface VideoSample {
  id: string;
  index: string;
  title: string;
  fileName: string;
  category: string;
  durationHint: string;
  videoSrc: string;
  posterSrc: string;
  previewUrl: string;
  driveUrl: string;
  accent: 'amber' | 'indigo';
  description: string;
  tags: string[];
  editNotes: string[];
}

export interface TnpScreen {
  id: 'dashboard' | 'opportunities' | 'practice' | 'certificates';
  index: string;
  label: string;
  title: string;
  image: string;
  caption: string;
  rationale: string[];
}

export interface LeadershipPillar {
  index: string;
  title: string;
  description: string;
}

export interface CraftDiscipline {
  id: string;
  title: string;
  subtitle: string;
  tools: string[];
}

export interface EngagementOption {
  index: string;
  title: string;
  turnaround: string;
  description: string;
}

export const PROFILE = {
  name: 'Raghav Dubey',
  monogram: 'RD.',
  roleLine: 'Creative Full-Stack Developer · UI/UX Designer · Video Editor',
  location: 'Bhopal, India',
  coordinates: '23.26°N · 77.41°E',
  availability: 'Available for select projects & roles',
  leadershipBadge: 'Student Council President · SoIT RGPV',
  email: 'dubeyraghav303@gmail.com',
  github: 'https://github.com/dubeyraghav303-cloud',
  coreStack: ['TypeScript', 'React 19', 'Next.js 16', 'FastAPI', 'Three.js', 'Tauri 2'],
  education: {
    institution: 'School of Information Technology (SoIT), RGPV Bhopal',
    degree: 'B.Tech, CSE-DS · Class of 2028',
    highlights: [
      'President, Student Council — SoIT RGPV',
      'Lead Developer, Official Department Website (soitrgpv.ac.in)',
      'Lead UI/UX Designer, Training & Placement Cell Mobile App (Pre-Launch)',
    ],
  },
  engagements: [
    {
      index: '01',
      title: 'Full-Stack MVP Sprint',
      turnaround: '2–4 weeks',
      description: 'End-to-end web/AI product architecture, auth, database RLS, and production deployment.',
    },
    {
      index: '02',
      title: 'UI/UX Product & Design System',
      turnaround: '1–2 weeks',
      description: 'Mobile app flows, responsive design tokens, and interactive prototypes built for handoff.',
    },
    {
      index: '03',
      title: 'Promo & Commercial Video Edit',
      turnaround: '3–5 days',
      description: 'Hook-first pacing, sound design, kinetic typography, and cohesive color grading.',
    },
  ] as EngagementOption[],
  tickerItems: [
    'FULL-STACK ARCHITECTURE',
    'THREE.JS & WEBGL DIRECTION',
    'AI PRODUCT ENGINEERING',
    'UI/UX SYSTEMS DESIGN',
    'COMMERCIAL VIDEO EDITING',
    'STUDENT COUNCIL PRESIDENT',
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'liquid-hire',
    index: '01',
    title: 'Liquid-Hire',
    subtitle: 'Authin',
    category: 'AI Career-Prep Platform',
    year: '2026',
    role: 'Full-Stack AI Engineer & Architect',
    url: 'https://www.authin.in/',
    displayUrl: 'authin.in',
    repoUrl: 'https://github.com/dubeyraghav303-cloud/Liquid-Hire',
    image: '/projects/liquid-hire.jpg',
    accent: 'indigo',
    tagline: 'Voice-proctored AI mock interviews, brutally honest resume roasts, and adaptive job tailoring.',
    summary:
      'Candidate-focused AI career-prep platform built with Next.js App Router, Supabase, and a FastAPI backend powered by Google Gemini and Vercel AI SDK v6. Delivers real-time voice/video mock interviews with MediaPipe proctoring, streamed PDF resume critique, multi-board job discovery, and instant tailored application packs.',
    stack: [
      'Next.js 16',
      'React 19',
      'FastAPI',
      'Supabase',
      'Google Gemini',
      'Vercel AI SDK v6',
      'MediaPipe',
      'Tailwind v4',
    ],
    metrics: [
      { label: 'Interview Loop', value: '15 Min' },
      { label: 'AI Pipelines', value: '4 Core' },
      { label: 'Security', value: 'RLS + JWT' },
    ],
    highlights: [
      '15-minute voice/video mock interviews combining Web Speech STT, silence auto-submit, TTS playback, and MediaPipe Tasks Vision proctoring alerts.',
      'Structured post-interview grading engine turning raw transcripts into actionable performance reports with dashboard trend tracking.',
      'Public streamed Resume Roast (/roast) accepting PDFs up to 5 MB for real-time Burn Score, blunt summary, and weak-point diagnostics.',
      'Multi-board Job Search merging internal Supabase listings with live external results via python-jobspy and Remotive fallback.',
      '"Chameleon" Resume Tailor streaming custom summaries, rewritten bullets, skill highlights, and cold intro emails with direct PDF export.',
    ],
    architecture:
      'Dual-engine architecture pairing Next.js 16 (React 19 + Vercel AI SDK v6 streamText/Output.object) with a rate-limited FastAPI Python service (google-genai, PyMuPDF, python-jobspy), backed by Supabase PostgreSQL with Row-Level Security policies and JWT verification.',
  },
  {
    id: 'nyaypatra',
    index: '02',
    title: 'NyayPatra',
    subtitle: 'LegalTech Suite',
    category: 'Offline-First Litigation Workspace',
    year: '2026',
    role: 'Lead Product Engineer & Desktop/Web Architect',
    url: 'https://nyaypatra-lyart.vercel.app/',
    displayUrl: 'nyaypatra-lyart.vercel.app',
    repoUrl: 'https://github.com/dubeyraghav303-cloud/NyayPatra',
    image: '/projects/nyaypatra.jpg',
    accent: 'cyan',
    tagline: 'Bilingual Hindi/English district court operating system engineered for MP & UP advocates.',
    summary:
      'Offline-first Indian District Court litigation workspace serving advocates across Madhya Pradesh and Uttar Pradesh in both Hindi (Devanagari) and English. Ships simultaneously as a responsive Progressive Web App and a native Tauri 2 desktop application with local OCR, verified legal template generation, and statutory conversion tools.',
    stack: [
      'React 19',
      'TypeScript',
      'Tauri 2',
      'PWA',
      'Firebase',
      'Tesseract.js',
      'Three.js',
      'DOCX',
      'Sanscript',
    ],
    metrics: [
      { label: 'Targets', value: 'Web + App' },
      { label: 'Bilingual', value: 'EN / हिंदी' },
      { label: 'Storage', value: 'Offline-1st' },
    ],
    highlights: [
      'Integrated Case Diary, Add Case workflow, and Fee Ledger tuned to real district court register practices in MP & UP.',
      'Verified Form Studio generating court-ready legal drafts with automated DOCX export and bilingual Devanagari transliteration via Sanscript.',
      'eCourts Import pipeline powered by client-side Tesseract.js OCR so advocates can digitize physical orders without leaving court.',
      'Statute Converter mapping legacy IPC/CrPC sections to BNS/BNSS equivalents, alongside Limitation & Court Fee Calculators and a Dilemma Assistant.',
      'Dual distribution via Vite PWA for instant web access and Tauri 2 with SQL plugin for resilient offline desktop storage.',
    ],
    architecture:
      'Modular React 19 + TypeScript client layered over an offline-first persistence adapter (Tauri SQL on desktop, IndexedDB/PWA on web), Firebase Authentication with verified email enforcement and hardened Firestore rules, plus Three.js visual polish.',
  },
  {
    id: 'soit-rgpv',
    index: '03',
    title: 'SoIT RGPV',
    subtitle: 'Official Portal',
    category: 'Institutional Web Platform',
    year: '2025',
    role: 'Lead Web Developer & Designer',
    url: 'https://www.soitrgpv.ac.in/',
    displayUrl: 'soitrgpv.ac.in',
    image: '/projects/soit-rgpv.jpg',
    accent: 'amber',
    tagline: 'The official digital flagship for the School of Information Technology, RGPV Bhopal.',
    summary:
      'Designed and built the official institutional website for the School of Information Technology, Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal — a University Teaching Department offering specialized B.Tech (CSBS with TCS, CSE AI/ML, Data Science) and M.Tech programs.',
    stack: [
      'HTML5 / CSS3',
      'JavaScript',
      'Responsive Grid',
      'SEO & Semantic HTML',
      'Performance Optimization',
    ],
    metrics: [
      { label: 'Domain', value: '.ac.in' },
      { label: 'Unit', value: 'UTD RGPV' },
      { label: 'Status', value: 'Production' },
    ],
    highlights: [
      'Restructured academic navigation so prospective students, current cohorts, faculty, and recruiters reach key programs and notices immediately.',
      'Showcases flagship programs including B.Tech in CSBS (TCS collaboration), CSE AI/ML, Data Science, and M.Tech Data Science.',
      'Mobile-first, fast-loading responsive layout engineered for dependable performance across campus Wi-Fi and low-bandwidth mobile networks.',
      'Coordinated closely with departmental leadership, faculty coordinators, and student bodies to ship accurate, maintainable institutional content.',
    ],
    architecture:
      'Clean, accessible institutional web architecture focused on rapid content updates, clear visual hierarchy, semantic HTML structure, search engine discoverability, and long-term maintainability for the university department.',
  },
];

export const VIDEO_SAMPLES: VideoSample[] = [
  {
    id: 'tnp-reel',
    index: '01',
    title: 'TNP RGPV — Showcase Edit',
    fileName: 'TNP.mp4',
    category: 'Institutional Promo & Motion Edit',
    durationHint: '720P · 0:32',
    videoSrc: '/videos/tnp.mp4',
    posterSrc: '/videos/tnp-poster.jpg',
    previewUrl: 'https://drive.google.com/file/d/13R7kQPN_WO8GHc4H2XuicUv4eUQUJXLC/preview',
    driveUrl: 'https://drive.google.com/file/d/13R7kQPN_WO8GHc4H2XuicUv4eUQUJXLC/view?usp=drivesdk',
    accent: 'indigo',
    description:
      'High-energy promotional edit crafted for the Training & Placement Cell at RGPV — balancing crisp typographic rhythm, campus storytelling, and beat-synced transitions to energize students and visiting recruiters.',
    tags: ['Pacing & Rhythm', 'Beat-Sync Cuts', 'Motion Titles', 'Color Grade'],
    editNotes: [
      'Structured as a tight hook-build-resolve narrative arc suited for institutional socials and auditorium screenings.',
      'Audio-driven cut cadence aligning kinetic motion cues with percussion hits and risers.',
      'Consistent contrast-rich color treatment elevating mixed lighting campus footage into a cohesive reel.',
    ],
  },
  {
    id: 'maggie-edit',
    index: '02',
    title: 'Maggi — Commercial Spec Edit',
    fileName: 'Maggie.mp4',
    category: 'Commercial Storytelling & Cut',
    durationHint: '720P · 1:27',
    videoSrc: '/videos/maggie.mp4',
    posterSrc: '/videos/maggie-poster.jpg',
    previewUrl: 'https://drive.google.com/file/d/1qiQvwxczMjK_OsjtPvj1zowKtuIEvGAN/preview',
    driveUrl: 'https://drive.google.com/file/d/1qiQvwxczMjK_OsjtPvj1zowKtuIEvGAN/view?usp=drivesdk',
    accent: 'amber',
    description:
      'Dynamic commercial-style edit exploring appetizing visual tempo, sound-textured jump cuts, and punchy color warmth designed to capture instant scroll-stopping attention.',
    tags: ['Commercial Cut', 'Sound Design', 'Warm Grading', 'Visual Hook'],
    editNotes: [
      'Fast opening visual hook built to retain viewer attention within the first two seconds.',
      'Layered sound effects and crisp speed ramps amplifying texture and energy throughout the edit.',
      'Warm amber color pipeline tailored for nostalgic, appetite-forward brand recall.',
    ],
  },
];

export const TNP_SCREENS: TnpScreen[] = [
  {
    id: 'dashboard',
    index: '01',
    label: 'Dashboard',
    title: 'At-a-glance placement readiness & trends',
    image: '/tnp/dashboard.png',
    caption:
      'Consolidates student readiness into Quick Stats (87% performance, 92% completion, 5 upcoming drives), a Performance Summary chart across DSA / Web Dev / Soft Skills, and a live peer Leaderboard.',
    rationale: [
      'RGPV-inspired crimson-maroon (#8B0000) accent palette grounds key numbers immediately.',
      'Smooth area chart tracks progress across core placement competencies over time.',
      'Leaderboard and Recent Tests drive healthy cohort engagement before placement season.',
    ],
  },
  {
    id: 'opportunities',
    index: '02',
    label: 'Opportunities',
    title: 'Zero-clutter campus opportunity review',
    image: '/tnp/opportunities.png',
    caption:
      'Replaces scattered WhatsApp messages with structured opportunity cards displaying company, role, deadline, New status badge, and thumb-friendly Filter & Sort controls.',
    rationale: [
      'Clear hierarchy highlights role title, company mark, and deadline in a single glance.',
      'Bottom-anchored Filter and Sort actions stay comfortably within one-hand reach.',
      'Consistent View Details affordances streamline application discovery.',
    ],
  },
  {
    id: 'practice',
    index: '03',
    label: 'Practice',
    title: 'Structured domain drills & quiz history',
    image: '/tnp/practice.png',
    caption:
      'Organizes preparation into dedicated domain cards (C++, Data Structure, System Design, Algorithm) paired with Recent Practice Sessions and immediate percentage scores.',
    rationale: [
      '2×2 Practice Domain grid surfaces question-bank volume right up front.',
      'Session cards pair question count, duration, and crimson score callouts for fast review.',
      'Persistent 5-tab bottom bar keeps Practice one tap away from Jobs and Dashboard.',
    ],
  },
  {
    id: 'certificates',
    index: '04',
    label: 'My Certificates',
    title: 'Add, track & verify credential workflow',
    image: '/tnp/certificates.png',
    caption:
      'Centralizes student credentials with Add & Verify Certificate actions, horizontal status filters (Verified, Unverified, Rejected, Pending), Certificate IDs, download, and QR preview triggers.',
    rationale: [
      'Color-coded status chips make approval state and rejection notes instantly scannable.',
      'Dual action buttons (Add + Verify) reduce friction for both students and coordinators.',
      'Built-in download and QR/grid icons turn certificates into recruiter-ready proof.',
    ],
  },
];

export const LEADERSHIP_PILLARS: LeadershipPillar[] = [
  {
    index: '01',
    title: 'Student Governance & Advocacy',
    description:
      'Representing the student body before faculty and university administration — translating ground-level academic and campus feedback into structured action.',
  },
  {
    index: '02',
    title: 'Flagship Events & Execution',
    description:
      'Directing cross-functional student teams across technical symposiums, coding drives, cultural showcases, and orientation programs from pitch to stage.',
  },
  {
    index: '03',
    title: 'Industry & Placement Bridges',
    description:
      'Working alongside the Training & Placement ecosystem to align digital tooling, promotional media, and student readiness with visiting recruiter expectations.',
  },
  {
    index: '04',
    title: 'Community & Design Culture',
    description:
      'Raising the bar for how the department presents itself online and on stage — uniting engineering rigor, visual craft, and reliable team operations.',
  },
];

export const CRAFT_DISCIPLINES: CraftDiscipline[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack & AI',
    subtitle: 'End-to-end production systems',
    tools: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'FastAPI',
      'Supabase',
      'Firebase',
      'Gemini / AI SDK',
      'Vitest',
      'Playwright',
      'CI/CD',
      'Docker',
    ],
  },
  {
    id: 'creative',
    title: 'Creative Tech & 3D',
    subtitle: 'Atmospheric web experiences',
    tools: ['Three.js', 'Custom GLSL Shaders', 'Lenis Scroll', 'Canvas & Web Audio', 'Responsive Motion'],
  },
  {
    id: 'uiux',
    title: 'UI/UX Product Design',
    subtitle: 'Clear, human-centered systems',
    tools: ['Design Systems', 'Mobile App Flows', 'Interactive Prototyping', 'Bilingual UX', 'Accessibility'],
  },
  {
    id: 'video',
    title: 'Video & Motion Direction',
    subtitle: 'Story, rhythm & sound',
    tools: ['Commercial Edits', 'Beat-Sync Pacing', 'Color Grading', 'Kinetic Titles', 'Sound Design'],
  },
];
