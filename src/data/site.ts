/**
 * Profile content. Every entry here is sourced from the existing portfolio,
 * the CV in public/resume.pdf, or public GitHub repositories.
 */

export const site = {
  name: 'Dudekula Shameen',
  shortName: 'Shameen',
  url: 'https://portfolio-shameen.vercel.app',
  title: 'Dudekula Shameen — Software Engineering Portfolio',
  description:
    'Computer Science and Engineering student (JNTUA, exchange at BTH Sweden) building reliable backend systems, telecom network simulations, agentic workflows and computer vision software.',
  role: 'Computer Science & Engineering student',
  location: 'Karlskrona, Sweden',
  email: 'dudekulasha2006@gmail.com',
  resume: '/resume.pdf',
  availability: 'Open to internships, graduate roles and collaborations',
  links: {
    github: 'https://github.com/Shameendudekula',
    linkedin: 'https://www.linkedin.com/in/shameen-d/',
    repo: 'https://github.com/Shameendudekula/portfolio',
  },
} as const;

export const focusAreas = [
  'Backend & API engineering',
  'Telecom network resilience',
  'Agentic systems & automation',
  'Computer vision',
] as const;

export interface EducationEntry {
  institution: string;
  detail: string;
  programme: string;
  period: string;
  place: string;
  status: string;
}

export const education: EducationEntry[] = [
  {
    institution: 'Blekinge Institute of Technology (BTH)',
    detail: 'Karlskrona, Sweden',
    programme: 'Student Exchange Programme — Bachelor Qualification Plan in Computer Science',
    period: 'Aug 2026 – Jun 2027',
    place: 'Sweden',
    status: 'Current',
  },
  {
    institution: 'JNTUA College of Engineering, Anantapur',
    detail: 'Jawaharlal Nehru Technological University Anantapur',
    programme: 'Bachelor of Technology in Computer Science and Engineering, with final-year studies at BTH',
    period: '2023 – 2026',
    place: 'India',
    status: 'Final year at BTH',
  },
];

export interface ExperienceEntry {
  role: string;
  organisation: string;
  period: string;
  summary: string;
  note?: string;
  /** Link to the certificate, if one has been issued. */
  certificate?: string;
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Virtual Intern',
    organisation: 'Infosys Springboard Virtual Internship 7.0 (Batch 1)',
    period: '29 Jun – 31 Aug 2026',
    summary:
      'Worked in a team on HireHelper, a mentor-guided software project, following Agile practices and collaborative development workflows.',
    certificate: 'https://drive.google.com/file/d/12Y1w5G96LG0sd4on8yUq0AgFYJ7zFkl1/view',
  },
];

export interface Certificate {
  title: string;
  kind: string;
  href: string;
}

export const certificates: Certificate[] = [
  {
    title: 'Web Development Internship',
    kind: 'Certificate of Participation',
    href: 'https://drive.google.com/file/d/1URsheOUXjAwKyg77De8FkfXjQcxV8RXX/view',
  },
  {
    title: 'Ideation 2026, Phase 1',
    kind: 'Certificate of Merit',
    href: 'https://drive.google.com/file/d/1EWNMBX47W6d2g2X1S8uoh-E-Ls0p4yTz/view',
  },
];

/**
 * Skills are listed only where a public repository demonstrates them.
 * `projects` holds project slugs or short labels used as evidence.
 */
export interface SkillGroup {
  title: string;
  items: { name: string; evidence: string[] }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    items: [
      { name: 'Python', evidence: ['RANResilience', 'Review Harness', 'VisionIQ'] },
      { name: 'TypeScript', evidence: ['RANResilience', 'Review Harness', 'VisionIQ'] },
      { name: 'JavaScript', evidence: ['WardrobeIQ', 'Mini Store', 'Expense Tracker'] },
      { name: 'SQL', evidence: ['PostgreSQL schemas & migrations'] },
      { name: 'HTML & CSS', evidence: ['All web projects'] },
    ],
  },
  {
    title: 'Backend & APIs',
    items: [
      { name: 'FastAPI', evidence: ['RANResilience', 'Review Harness', 'VisionIQ'] },
      { name: 'Pydantic', evidence: ['RANResilience', 'Review Harness', 'VisionIQ'] },
      { name: 'SQLAlchemy 2', evidence: ['RANResilience', 'Review Harness', 'VisionIQ'] },
      { name: 'Celery & Redis', evidence: ['VisionIQ'] },
      { name: 'Node.js & Express', evidence: ['WardrobeIQ', 'Mini Store', 'Expense Tracker'] },
      { name: 'REST & WebSocket APIs', evidence: ['VisionIQ', 'all flagship projects'] },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React', evidence: ['RANResilience', 'Review Harness', 'VisionIQ'] },
      { name: 'Next.js', evidence: ['VisionIQ'] },
      { name: 'Vite', evidence: ['RANResilience', 'Review Harness'] },
      { name: 'Tailwind CSS', evidence: ['Review Harness', 'VisionIQ'] },
      { name: 'Accessible, responsive UI', evidence: ['WardrobeIQ', 'this site'] },
    ],
  },
  {
    title: 'Data & storage',
    items: [
      { name: 'PostgreSQL', evidence: ['RANResilience', 'Review Harness', 'VisionIQ'] },
      { name: 'Alembic migrations', evidence: ['Review Harness', 'VisionIQ'] },
      { name: 'MongoDB & Mongoose', evidence: ['WardrobeIQ', 'Mini Store', 'Expense Tracker'] },
      { name: 'Pandas & NumPy', evidence: ['COVID-19 Simulation', 'Real Estate Valuation'] },
    ],
  },
  {
    title: 'ML, AI & computer vision',
    items: [
      { name: 'PyTorch & torchvision', evidence: ['VisionIQ'] },
      { name: 'Object detection & tracking', evidence: ['VisionIQ (Faster R-CNN, Kalman filter)'] },
      { name: 'scikit-learn', evidence: ['Real Estate Valuation', 'XMENTOR'] },
      { name: 'Explainable AI (SHAP, LIME)', evidence: ['XMENTOR'] },
      { name: 'LLM integration (Gemini, structured output)', evidence: ['WardrobeIQ'] },
    ],
  },
  {
    title: 'Architecture & systems',
    items: [
      { name: 'Discrete-event simulation', evidence: ['RANResilience'] },
      { name: 'Durable job queues', evidence: ['VisionIQ'] },
      { name: 'State machines & audit trails', evidence: ['Review Harness'] },
      { name: 'Modular monoliths', evidence: ['Review Harness', 'VisionIQ'] },
    ],
  },
  {
    title: 'Testing & quality',
    items: [
      { name: 'pytest', evidence: ['RANResilience', 'Review Harness', 'VisionIQ'] },
      { name: 'Vitest & Testing Library', evidence: ['RANResilience', 'Review Harness'] },
      { name: 'Playwright end-to-end', evidence: ['Review Harness', 'VisionIQ'] },
      { name: 'node:test & supertest', evidence: ['WardrobeIQ', 'Mini Store'] },
      { name: 'Ruff & mypy (strict)', evidence: ['Review Harness', 'VisionIQ'] },
    ],
  },
  {
    title: 'DevOps & tooling',
    items: [
      { name: 'Docker Compose', evidence: ['RANResilience', 'VisionIQ'] },
      { name: 'GitHub Actions CI', evidence: ['RANResilience', 'Review Harness', 'VisionIQ'] },
      { name: 'Vercel, Render & Neon', evidence: ['RANResilience', 'Review Harness', 'VisionIQ', 'WardrobeIQ'] },
      { name: 'Git & GitHub', evidence: ['All projects'] },
      { name: 'Gitleaks & pre-commit', evidence: ['VisionIQ'] },
    ],
  },
];
