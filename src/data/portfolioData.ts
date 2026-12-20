export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  features: ProjectFeature[];
  githubUrl: string;
  liveDemoUrl?: string;
  accentFrom: string;
  accentTo: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Samarth Patil',
  shortName: 'SP',
  title: 'Software Engineering Student & AI/ML Enthusiast',
  heroIntro:
    'Integrated M.Tech Software Engineering student at VIT Vellore, interested in software development, AI/ML, and building practical applications that solve real-world problems.',
  location: 'Vellore, India',
  university: 'VIT Vellore',
  degree: 'Integrated M.Tech in Software Engineering',
  duration: 'Jul 2024 – Jul 2029',
  cgpa: '8.5',
  email: 'samarthvpatil2005@gmail.com',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=samarthvpatil2005@gmail.com&su=Portfolio%20Inquiry',
  githubUrl: 'https://github.com/samarth0-tech',
  linkedinUrl: 'https://www.linkedin.com/in/samarthvpatil',
  // Set resumeUrl (e.g. '/Samarth_Patil_Resume.pdf') when ready to publish a resume.
  resumeUrl: '',
  resumeFileName: '',
  aboutSummary: [
    'I am an Integrated M.Tech Software Engineering student at VIT Vellore with an interest in software development, Artificial Intelligence, Machine Learning, and Data Science.',
    'I enjoy developing practical applications and exploring how modern technologies and AI can improve software development workflows. My project, CodeMentor AI, focuses on AI-powered coding interview preparation and online assessment practice.',
    'I continuously work on improving my programming, problem-solving, and development skills by learning new technologies and building projects.',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Three.js', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    skills: ['FastAPI', 'Spring Boot', 'Hibernate / JPA', 'REST APIs', 'JDBC'],
  },
  {
    id: 'aiml',
    title: 'Artificial Intelligence & ML',
    skills: ['Scikit-learn', 'CodeBERT', 'SHAP', 'NetworkX', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    skills: ['Git', 'GitHub', 'Docker', 'Maven', 'VS Code', 'IntelliJ IDEA', 'Jupyter Notebook'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'codementor-ai',
    title: 'CodeMentor AI',
    subtitle: 'AI-Powered Coding Interview Preparation and Online Assessment Platform',
    description:
      'CodeMentor AI is an AI-powered coding interview preparation and Online Assessment (OA) simulation platform. It provides a coding workspace, AI-powered progressive hints, intelligent code reviews, mock assessments, and personalized learning experiences.',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL (Neon)',
      'Prisma ORM',
      'Groq API',
      'OnlineCompiler.io',
      'Google OAuth 2.0',
      'JWT',
      'Render',
      'Neon Serverless PostgreSQL',
    ],
    features: [
      {
        title: 'Multi-Language Coding Workspace',
        description:
          'Supports Python, JavaScript, TypeScript, Java, and C++, with 37 curated DSA problems across 11 topics, custom input testing, and hidden test-case grading.',
      },
      {
        title: 'Three-Level Progressive Hint System',
        description:
          'Provides progressive coding hints that help users understand problems without immediately revealing the complete solution.',
      },
      {
        title: 'AI-Powered Code Reviews',
        description:
          'Uses Groq AI to provide time and space complexity analysis, edge-case feedback, and code improvement suggestions while considering how many hints the user used.',
      },
      {
        title: 'Timed Mock Online Assessments',
        description:
          'Provides realistic timed assessment practice and generates shareable performance scorecards.',
      },
      {
        title: 'Guided Learning Experience',
        description:
          'Includes structured learning paths, an AI pair-programming experience, and Google OAuth authentication.',
      },
    ],
    githubUrl: 'https://github.com/samarth0-tech/codementor_ai',
    liveDemoUrl: 'https://codementor-web-urws.onrender.com/',
    accentFrom: '#2563EB',
    accentTo: '#7C3AED',
  },
];
