import type { FaqItem, PosterTheme, TrainingProgram } from '@/types/content';

const configuredEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
const configuredPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim();
const configuredLocation = process.env.NEXT_PUBLIC_STUDIO_LOCATION?.trim();
const configuredHours = process.env.NEXT_PUBLIC_STUDIO_HOURS?.trim();
const hasLiveContact = Boolean(configuredEmail || configuredPhone);

export const STUDIO_CONFIG = {
  brandName: 'SYFA',
  tagline: 'Build projects you can actually defend.',
  subTagline: 'Hands-on Final-Year Projects, Technical Courses, Internships, IPT & Campus Workshops for CS & IT Students.',
  email: configuredEmail || 'hello@syfa-studio.example',
  phone: configuredPhone || '+91 90000 00000',
  locationNotice: configuredLocation || '[City & Campus Address: Confirmed Before Launch]',
  studioHours: configuredHours || 'Monday – Saturday · 10:00 AM – 6:30 PM IST',
  isProvisional: !hasLiveContact,
  provisionalNotice: hasLiveContact
    ? 'Catalog projects and course tracks are customized to student and university department requirements on enquiry.'
    : 'Contact details and studio address shown here are provisional launch placeholders. Catalog projects and course tracks are sample offerings tailored to student and department requirements on enquiry.',
} as const;

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'internships',
    slug: '/internships',
    title: 'Student Internships',
    badge: '4–8 Week Studio Sprints',
    theme: 'ultramarine',
    headline: 'Work in real Git branches, ship tested features, and pass mentor code reviews.',
    summary:
      'Structured engineering internships for pre-final and final-year CS/IT students across Full-Stack Web, Python/AI, Java Backend, and Cloud/Security tracks. Every sprint focuses on verifiable code contributions instead of passive observation.',
    duration: '4, 6, or 8 weeks (aligned to university semester breaks)',
    eligibility: 'B.E. / B.Tech (CSE, IT, AI&DS, ECE), MCA, BCA & Diploma students',
    format: 'In-studio & guided online sprint cohorts · Schedule shared on enquiry',
    highlights: [
      'Weekly sprint planning, Git pull-request reviews, and architecture feedback',
      'Hands-on feature ownership across API, database, and UI layers',
      'Structured internship completion documentation and project portfolio artifact',
      'No passive slide-watching: every intern writes and ships tested code',
    ],
    outcomes: [
      'A public or verifiable Git repository with clean commit history and README documentation',
      'Confidence navigating code reviews, issue trackers, and debugging workflows',
      'Clear technical talking points ready for placement interviews and viva panels',
    ],
  },
  {
    id: 'industrial-training',
    slug: '/industrial-training',
    title: 'Industrial Training',
    badge: '6-Week / Semester Immersion',
    theme: 'mint',
    headline: 'Bridge classroom theory and software engineering workflows through multi-week system builds.',
    summary:
      'Designed for university-mandated industrial training credits, guiding students from requirement analysis and schema design through testing, containerization, and final technical evaluation.',
    duration: '6 weeks or full-semester credit window (customizable per syllabus)',
    eligibility: 'Pre-final & final-year B.E. / B.Tech, MCA, BCA & Polytechnic students',
    format: 'Studio lab cohorts & hybrid mentor reviews · Syllabus mapping on enquiry',
    highlights: [
      'Aligned to college industrial training logbook and evaluation rubrics',
      'End-to-end SDLC exposure: specs, Git branching, testing, and deployment',
      'Weekly mentor sign-offs and structured progress checkpoints',
      'Final technical presentation simulating an engineering review panel',
    ],
    outcomes: [
      'A deployed, multi-module application built from scratch under mentor supervision',
      'Complete architecture diagrams, test logs, and college-ready training report structure',
      'Practical command over Linux, Git, APIs, databases, and debugging tools',
    ],
  },
  {
    id: 'in-plant-training',
    slug: '/in-plant-training',
    title: 'In-Plant Training (IPT)',
    badge: '5-Day / 15-Day Campus Batches',
    theme: 'marigold',
    headline: 'Fast, practical lab-floor immersion built for college IPT windows and department batches.',
    summary:
      'Structured 5-day and 15-day In-Plant Training programs where students spend every day building working software modules, exploring modern engineering tooling, and preparing clean IPT documentation.',
    duration: '5-day intensive or 15-day extended IPT track',
    eligibility: '2nd, 3rd & final-year CS, IT, AI&DS, and Computer Applications students (individual or college groups)',
    format: 'On-site studio labs & guided online sessions · Group scheduling on enquiry',
    highlights: [
      'Day-by-day hands-on lab schedule with concrete daily deliverables',
      'Tracks available in Web Full-Stack, Python & AI, Java Backend, and Cybersecurity',
      'Structured attendance log, mini-build showcase, and IPT report guidance',
      'Designed for both individual student sign-ups and coordinated department batches',
    ],
    outcomes: [
      'A working mini-project built and demonstrated by the final day of IPT',
      'Clear understanding of how modern software teams plan, code, test, and deploy',
      'Organized technical notes ready for college IPT viva and logbook submission',
    ],
  },
  {
    id: 'workshops',
    slug: '/workshops',
    title: 'Workshops & Campus Bootcamps',
    badge: 'Weekend Clinics & College Drives',
    theme: 'coral',
    headline: 'Focused, hands-on build sessions for weekend learners and college engineering departments.',
    summary:
      'Practical 1-day and 2-day clinics where participants leave with a working deployed artifact. Available as open student weekend clinics or custom on-campus bootcamps for departments and placement cells.',
    duration: '1-day (6 hrs) or 2-day (12 hrs) hands-on build clinics',
    eligibility: 'Open to all CS/IT students; custom curricula for College HoDs & Placement Cells',
    format: 'In-studio weekend clinics & on-campus department bootcamps',
    highlights: [
      '100% hands-on live coding: every participant builds along step by step',
      'Pre-tested starter repositories so lab time is never wasted on setup errors',
      'Dedicated tracks for Git/Linux, Full-Stack APIs, Applied AI/RAG, and Viva Readiness',
      'Tailored department bootcamps for symposiums, inductions, and placement prep',
    ],
    outcomes: [
      'A working mini-app, API, or automation pipeline completed during the session',
      'Reusable boilerplate templates and curated study roadmaps to continue building',
      'Sharper practical clarity on tools interviewers and viva panels actually ask about',
    ],
  },
];

export interface IptDayItem {
  day: string;
  phase: string;
  title: string;
  handsOnLab: string;
  deliverable: string;
}

export const IPT_SCHEDULE: {
  fiveDay: IptDayItem[];
  fifteenDayPhases: Array<{
    days: string;
    title: string;
    focus: string;
    output: string;
  }>;
} = {
  fiveDay: [
    {
      day: 'Day 1',
      phase: 'Environment & Tooling',
      title: 'Industry Workflow, Git & Architecture Orientation',
      handsOnLab: 'Set up local dev environments, Git branching, VS Code debugging, and inspect a clean project repository layout.',
      deliverable: 'Initialized Git repository with structured README and project spec.',
    },
    {
      day: 'Day 2',
      phase: 'Core Backend / Logic',
      title: 'Data Modeling, APIs & Core Domain Logic',
      handsOnLab: 'Design relational/document schemas, build typed REST endpoints, and validate requests with Postman.',
      deliverable: 'Working backend API passing structured endpoint checks.',
    },
    {
      day: 'Day 3',
      phase: 'Frontend / Integration',
      title: 'Interactive Client Interface & State Handling',
      handsOnLab: 'Connect a clean responsive frontend to live APIs with loading, empty, and error states.',
      deliverable: 'Integrated client-to-server feature flow running locally.',
    },
    {
      day: 'Day 4',
      phase: 'Testing & Security',
      title: 'Debugging, Edge Cases & Deployment Readiness',
      handsOnLab: 'Run structured bug-hunting drills, secure environment variables, and containerize or deploy a preview build.',
      deliverable: 'Hardened mini-project build with test checklist.',
    },
    {
      day: 'Day 5',
      phase: 'Demo & Report',
      title: 'Live Technical Showcase & IPT Documentation Wrap-Up',
      handsOnLab: 'Present a 5-minute live walkthrough of your build, answer mentor Q&A, and organize your college IPT report.',
      deliverable: 'Demonstrated mini-project, architecture diagram, and structured IPT log.',
    },
  ],
  fifteenDayPhases: [
    {
      days: 'Days 1–3',
      title: 'Foundations, Git & System Design',
      focus: 'Tooling setup, clean language fundamentals, problem scoping, and database schema modeling.',
      output: 'Approved mini-capstone specification and repository architecture.',
    },
    {
      days: 'Days 4–8',
      title: 'Core Engineering Sprint',
      focus: 'Building authenticated APIs, core algorithms or ML pipelines, and database persistence.',
      output: 'Tested backend/core engine with mentor PR feedback.',
    },
    {
      days: 'Days 9–12',
      title: 'Interface, Integration & Hardening',
      focus: 'Responsive frontend integration, real-time or analytics modules, and edge-case testing.',
      output: 'Feature-complete integrated application ready for dry-run demo.',
    },
    {
      days: 'Days 13–15',
      title: 'Deployment, Report & Mock Viva',
      focus: 'Deployment walkthrough, performance checks, college IPT documentation structure, and live demo defense.',
      output: 'Deployed portfolio artifact and structured viva presentation deck.',
    },
  ],
};

export interface IndustrialWeekItem {
  week: string;
  title: string;
  theme: PosterTheme;
  engineeringFocus: string;
  milestone: string;
}

export const INDUSTRIAL_WEEKS: IndustrialWeekItem[] = [
  {
    week: 'Week 1',
    title: 'SDLC, Git Discipline & Requirements',
    theme: 'ultramarine',
    engineeringFocus: 'Translating problem statements into user stories, ER diagrams, API contracts, and clean Git workflows.',
    milestone: 'Signed-off Architecture Spec & Repo Setup',
  },
  {
    week: 'Week 2',
    title: 'Core Backend & Database Engineering',
    theme: 'mint',
    engineeringFocus: 'Schema migrations, normalized queries, layered service architecture, and request validation.',
    milestone: 'Working Core API & Seeded Database',
  },
  {
    week: 'Week 3',
    title: 'Authentication, Security & Core Logic',
    theme: 'marigold',
    engineeringFocus: 'Role-based access control, secure password/token handling, and primary domain algorithms or ML pipelines.',
    milestone: 'Secured Multi-Role Core Modules',
  },
  {
    week: 'Week 4',
    title: 'Frontend Engineering & Integration',
    theme: 'iris',
    engineeringFocus: 'Accessible responsive UI, state synchronization, real-time or analytical views, and error resilience.',
    milestone: 'Integrated End-to-End Application',
  },
  {
    week: 'Week 5',
    title: 'Testing, Docker & Performance Profiling',
    theme: 'coral',
    engineeringFocus: 'Automated API/unit tests, Dockerizing services, fixing N+1 bottlenecks, and security hygiene.',
    milestone: 'Tested, Containerized Release Candidate',
  },
  {
    week: 'Week 6',
    title: 'Final Review Panel & Technical Report',
    theme: 'jet',
    engineeringFocus: 'Live demo stress-testing, college industrial training report refinement, and mock technical interviews.',
    milestone: 'Final Defense & Portfolio Showcase',
  },
];

export interface WorkshopTopic {
  id: string;
  audience: 'student' | 'campus';
  title: string;
  duration: string;
  theme: PosterTheme;
  summary: string;
  takeaway: string;
}

export const WORKSHOP_TOPICS: WorkshopTopic[] = [
  {
    id: 'git-linux-weekend',
    audience: 'student',
    title: 'Git, Linux & Docker Survival Clinic',
    duration: '1-Day Weekend Clinic (6 hrs)',
    theme: 'ultramarine',
    summary: 'Stop fearing merge conflicts and broken environments. Learn real Git branching, essential Linux commands, and containerizing your first app.',
    takeaway: 'Dockerized starter project pushed with clean PR history.',
  },
  {
    id: 'fullstack-api-sprint',
    audience: 'student',
    title: 'Build & Deploy a Full-Stack REST API in a Day',
    duration: '1-Day Weekend Clinic (6 hrs)',
    theme: 'mint',
    summary: 'Go from blank folder to an authenticated Node/Python API connected to a live frontend and database.',
    takeaway: 'Deployed mini full-stack app ready for your GitHub profile.',
  },
  {
    id: 'applied-rag-clinic',
    audience: 'student',
    title: 'Applied AI & Document RAG Workshop',
    duration: '2-Day Weekend Clinic (12 hrs)',
    theme: 'iris',
    summary: 'Understand embeddings, chunking, hybrid retrieval, and citation guardrails by coding a working PDF Q&A assistant.',
    takeaway: 'Working Python RAG prototype with retrieval evaluation script.',
  },
  {
    id: 'viva-architecture-clinic',
    audience: 'student',
    title: 'Final-Year Project Architecture & Viva Defense Lab',
    duration: '1-Day Weekend Clinic (6 hrs)',
    theme: 'marigold',
    summary: 'Turn vague project ideas into concrete ER diagrams, module breakdowns, review milestones, and clear viva decks.',
    takeaway: 'Complete Zeroth-Review architecture blueprint for your team.',
  },
  {
    id: 'campus-fullstack-bootcamp',
    audience: 'campus',
    title: 'Department Full-Stack & Cloud Readiness Bootcamp',
    duration: '2-Day On-Campus Bootcamp',
    theme: 'coral',
    summary: 'Tailored for CSE/IT/MCA departments and placement cells to lift an entire batch from basic syntax to building deployable web services.',
    takeaway: 'Batch-wide hands-on lab completion with faculty summary rubric.',
  },
  {
    id: 'campus-ai-security-symposium',
    audience: 'campus',
    title: 'Applied AI & Defensive Cybersecurity Campus Workshop',
    duration: '1 or 2-Day On-Campus Track',
    theme: 'jet',
    summary: 'Practical technical symposium or placement-prep workshop featuring isolated security labs or live ML model-serving exercises.',
    takeaway: 'Pre-tested lab repositories and guided hands-on build modules for every student.',
  },
];

export interface MentorshipPillar {
  number: string;
  title: string;
  summary: string;
  theme: PosterTheme;
}

export const MENTORSHIP_PILLARS: MentorshipPillar[] = [
  {
    number: '01',
    title: 'You Write and Own the Code',
    summary:
      'We never hand over mysterious zip files you cannot explain. Every module is scoped, coded, and reviewed line by line so you understand the entire architecture.',
    theme: 'ultramarine',
  },
  {
    number: '02',
    title: 'Built Around College Reviews',
    summary:
      'Final-year projects follow actual Zeroth, First, Second, and Third Review milestones so your deliverables match how college panels grade your work.',
    theme: 'mint',
  },
  {
    number: '03',
    title: 'Mock Viva Practice',
    summary:
      'Before your final defense, you rehearse live demos, failure scenarios, and tough architecture questions so unexpected panel prompts do not catch you off guard.',
    theme: 'marigold',
  },
  {
    number: '04',
    title: 'Clean Git & Testing Habits',
    summary:
      'Readable Git commits, typed APIs, automated tests, and honest documentation ensure your project still holds up in technical interviews after graduation.',
    theme: 'coral',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Do you sell ready-made final-year projects, or do students actually build them?',
    answer:
      'SYFA is strictly a mentorship and engineering studio, not a ready-made project shop. Every student team learns the architecture, writes and understands the core modules, and practices defending technical trade-offs before their viva.',
  },
  {
    question: 'Can we customize a project from the catalog to match our university syllabus or department guide?',
    answer:
      'Yes. The 10 projects in our catalog are sample builds showing expected scope and depth. During your initial consultation, we tailor the domain, stack, dataset, and review deliverables to align with your college guide’s exact requirements.',
  },
  {
    question: 'Are batches, schedules, and fees published online?',
    answer:
      'Because project mentorship, courses, internships, and college IPT batches vary by track duration, team size, and syllabus scope, exact schedules and fee details are shared directly after a quick enquiry instead of listing placeholder numbers.',
  },
  {
    question: 'I am a beginner with limited coding experience. Can I still join a course or build a strong final-year project?',
    answer:
      'Yes. Each project and course clearly lists its prerequisites and difficulty level. Beginners start with foundational sprints covering Git, clean language basics, and step-by-step architecture before moving into advanced modules.',
  },
  {
    question: 'Do you support both individual students and college department batches for IPT or workshops?',
    answer:
      'Yes. Individual students and project teams can join our studio or online cohorts, and College HoDs or Placement Cells can request customized 5-day/15-day IPT schedules or on-campus hands-on workshops.',
  },
];
