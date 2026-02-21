export type ProjectType = 'library' | 'cli' | 'webapp' | 'api' | 'mobile';
export type LicenseType = 'MIT' | 'Apache-2.0' | 'GPL-3.0' | 'BSD-3-Clause' | 'ISC' | 'Unlicense' | 'None';
export type TemplateType = 'opensource' | 'cli' | 'webapp';

export interface TechStackItem {
  name: string;
  description: string;
}

export interface Feature {
  id: string;
  text: string;
}

export interface ReadmeData {
  // Step 1: Basics
  projectName: string;
  description: string;
  projectType: ProjectType;
  repoUrl: string;

  // Step 2: Tech stack
  techStack: TechStackItem[];

  // Step 3: Features
  features: Feature[];

  // Step 4: Setup & usage
  prerequisites: string;
  installCommand: string;
  usageExample: string;
  additionalCommands: { label: string; command: string }[];

  // Step 5: Extras
  includeBadges: boolean;
  includeContributing: boolean;
  includeScreenshots: boolean;
  license: LicenseType;
  authorName: string;
  authorGithub: string;
}

export const DEFAULT_DATA: ReadmeData = {
  projectName: '',
  description: '',
  projectType: 'webapp',
  repoUrl: '',
  techStack: [],
  features: [],
  prerequisites: 'Node.js v18+',
  installCommand: 'npm install',
  usageExample: '',
  additionalCommands: [],
  includeBadges: true,
  includeContributing: true,
  includeScreenshots: false,
  license: 'MIT',
  authorName: '',
  authorGithub: '',
};

export const TEMPLATES: Record<TemplateType, Partial<ReadmeData>> = {
  opensource: {
    projectType: 'library',
    techStack: [
      { name: 'TypeScript', description: 'Type-safe JavaScript' },
      { name: 'Node.js', description: 'JavaScript runtime' },
    ],
    features: [
      { id: '1', text: 'Zero dependencies' },
      { id: '2', text: 'TypeScript support out of the box' },
      { id: '3', text: 'Full test coverage' },
      { id: '4', text: 'Tree-shakeable ESM build' },
    ],
    prerequisites: 'Node.js v18+',
    installCommand: 'npm install your-package',
    usageExample: `import { yourFunction } from 'your-package'\n\nconst result = yourFunction(input)`,
    includeBadges: true,
    includeContributing: true,
    license: 'MIT',
  },
  cli: {
    projectType: 'cli',
    techStack: [
      { name: 'Node.js', description: 'JavaScript runtime' },
      { name: 'TypeScript', description: 'Type-safe JavaScript' },
    ],
    features: [
      { id: '1', text: 'Fast and lightweight' },
      { id: '2', text: 'Interactive prompts' },
      { id: '3', text: 'Works on Linux, macOS, and Windows' },
      { id: '4', text: 'Configurable via config file or flags' },
    ],
    prerequisites: 'Node.js v18+',
    installCommand: 'npm install -g your-cli',
    usageExample: 'your-cli [command] [options]',
    additionalCommands: [
      { label: 'Show help', command: 'your-cli --help' },
      { label: 'Show version', command: 'your-cli --version' },
    ],
    includeBadges: true,
    includeContributing: true,
    license: 'MIT',
  },
  webapp: {
    projectType: 'webapp',
    techStack: [
      { name: 'React', description: 'UI framework' },
      { name: 'TypeScript', description: 'Type safety' },
      { name: 'Vite', description: 'Build tool' },
      { name: 'Tailwind CSS', description: 'Utility-first CSS' },
    ],
    features: [
      { id: '1', text: 'Modern, responsive design' },
      { id: '2', text: 'Fast page loads with Vite' },
      { id: '3', text: 'Dark mode support' },
      { id: '4', text: 'Accessible and keyboard-navigable' },
    ],
    prerequisites: 'Node.js v18+',
    installCommand: 'npm install && npm run dev',
    usageExample: 'Open http://localhost:5173 in your browser',
    includeBadges: true,
    includeContributing: false,
    includeScreenshots: true,
    license: 'MIT',
  },
};
