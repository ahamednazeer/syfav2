export type PosterTheme = 'ultramarine' | 'mint' | 'marigold' | 'coral' | 'iris' | 'jet';

export type ProjectDomain =
  | 'AI & ML'
  | 'Full-Stack'
  | 'Python'
  | 'Java'
  | 'Cybersecurity'
  | 'IoT & Cloud';

export type AcademicLevel = 'B.E. / B.Tech' | 'MCA / BCA' | 'Diploma';

export type DifficultyLevel = 'Foundational' | 'Intermediate' | 'Advanced';

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: string;
  summary: string;
  studentBuilds: string;
  vivaQuestion: string;
}

export interface ReviewStage {
  step: '01' | '02' | '03' | '04';
  title: string;
  deliverable: string;
  mentorSupport: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTag: string;
  domain: ProjectDomain;
  categories: ProjectDomain[];
  theme: PosterTheme;
  artworkKey:
    | 'totems'
    | 'vision'
    | 'hardware'
    | 'shield'
    | 'isometric'
    | 'ledger'
    | 'nlp'
    | 'mobile'
    | 'devops'
    | 'chain';
  featured?: boolean;
  hook: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  whyVivaStandsOut: string;
  degrees: AcademicLevel[];
  difficulty: DifficultyLevel;
  stack: string[];
  modules: string[];
  prerequisites: string[];
  demoHighlights: string[];
  architectureNodes: ArchitectureNode[];
  reviewStages: ReviewStage[];
}

export interface CourseSprint {
  number: string;
  title: string;
  focus: string;
  artifact: string;
}

export interface CourseItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  trackLabel: string;
  theme: PosterTheme;
  headline: string;
  summary: string;
  capstoneTitle: string;
  capstoneSummary: string;
  idealFor: string;
  difficulty: DifficultyLevel;
  formatNote: string;
  durationNote: string;
  prerequisites: string[];
  skills: string[];
  tools: string[];
  outcomes: string[];
  sprints: CourseSprint[];
  artworkKey: 'python' | 'mern' | 'java' | 'ai' | 'security' | 'cloud' | 'mobile' | 'uiux';
  featuredInPlayground?: boolean;
}

export interface TrainingProgram {
  id: 'internships' | 'industrial-training' | 'in-plant-training' | 'workshops';
  slug: string;
  title: string;
  badge: string;
  theme: PosterTheme;
  headline: string;
  summary: string;
  duration: string;
  eligibility: string;
  format: string;
  highlights: string[];
  outcomes: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
