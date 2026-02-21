import type { ReadmeData, LicenseType } from '../types';

const LICENSE_URLS: Record<LicenseType, string> = {
  'MIT': 'https://opensource.org/licenses/MIT',
  'Apache-2.0': 'https://opensource.org/licenses/Apache-2.0',
  'GPL-3.0': 'https://www.gnu.org/licenses/gpl-3.0',
  'BSD-3-Clause': 'https://opensource.org/licenses/BSD-3-Clause',
  'ISC': 'https://opensource.org/licenses/ISC',
  'Unlicense': 'https://unlicense.org',
  'None': '',
};

function getRepoSlug(data: ReadmeData): string {
  if (data.repoUrl) {
    const match = data.repoUrl.match(/github\.com\/([^/]+\/[^/]+)/);
    if (match) return match[1];
  }
  if (data.authorGithub && data.projectName) {
    const slug = data.projectName.toLowerCase().replace(/\s+/g, '-');
    return `${data.authorGithub}/${slug}`;
  }
  return '';
}

function generateBadges(data: ReadmeData): string {
  if (!data.includeBadges) return '';

  const slug = getRepoSlug(data);
  const badges: string[] = [];

  if (slug) {
    badges.push(`[![GitHub stars](https://img.shields.io/github/stars/${slug}?style=flat-square&color=39d353)](https://github.com/${slug}/stargazers)`);
    badges.push(`[![GitHub forks](https://img.shields.io/github/forks/${slug}?style=flat-square&color=58a6ff)](https://github.com/${slug}/network)`);
    badges.push(`[![GitHub issues](https://img.shields.io/github/issues/${slug}?style=flat-square)](https://github.com/${slug}/issues)`);
  }

  if (data.license && data.license !== 'None') {
    const licenseUrl = LICENSE_URLS[data.license];
    badges.push(`[![License: ${data.license}](https://img.shields.io/badge/License-${encodeURIComponent(data.license)}-blue.svg?style=flat-square)](${licenseUrl})`);
  }

  // Language/tech badges
  const techBadgeMap: Record<string, string> = {
    'TypeScript': 'https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white',
    'JavaScript': 'https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black',
    'React': 'https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black',
    'Vue': 'https://img.shields.io/badge/Vue.js-4FC08D?style=flat-square&logo=vue.js&logoColor=white',
    'Node.js': 'https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white',
    'Python': 'https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white',
    'Go': 'https://img.shields.io/badge/Go-00ADD8?style=flat-square&logo=go&logoColor=white',
    'Rust': 'https://img.shields.io/badge/Rust-000000?style=flat-square&logo=rust&logoColor=white',
    'Docker': 'https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white',
    'Tailwind CSS': 'https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white',
    'Next.js': 'https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white',
    'Vite': 'https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white',
  };

  data.techStack.forEach(({ name }) => {
    if (techBadgeMap[name]) {
      badges.push(`![${name}](${techBadgeMap[name]})`);
    }
  });

  return badges.length > 0 ? badges.join('\n') + '\n' : '';
}

function getProjectTypeEmoji(type: ReadmeData['projectType']): string {
  const map = {
    library: '📦',
    cli: '⌨️',
    webapp: '🌐',
    api: '🔌',
    mobile: '📱',
  };
  return map[type] || '🚀';
}

function generateTechStackSection(data: ReadmeData): string {
  if (data.techStack.length === 0) return '';

  const items = data.techStack
    .map(({ name, description }) => description ? `- **${name}** — ${description}` : `- **${name}**`)
    .join('\n');

  return `## 🛠️ Built With

${items}

`;
}

function generateFeaturesSection(data: ReadmeData): string {
  if (data.features.length === 0) return '';

  const items = data.features
    .filter(f => f.text.trim())
    .map(f => `- ${f.text}`)
    .join('\n');

  if (!items) return '';

  return `## ✨ Features

${items}

`;
}

function generateSetupSection(data: ReadmeData): string {
  const parts: string[] = [];

  parts.push(`## 🚀 Quick Start`);
  parts.push('');

  if (data.prerequisites) {
    parts.push(`### Prerequisites`);
    parts.push('');
    parts.push(data.prerequisites
      .split('\n')
      .map(line => `- ${line.trim()}`)
      .filter(line => line !== '- ')
      .join('\n'));
    parts.push('');
  }

  if (data.installCommand) {
    parts.push(`### Installation`);
    parts.push('');
    parts.push('```bash');
    parts.push(data.installCommand);
    parts.push('```');
    parts.push('');
  }

  if (data.usageExample) {
    parts.push(`### Usage`);
    parts.push('');

    // Detect if the usage example looks like code (has backticks, commands, etc.)
    const isCode = data.usageExample.includes('`') ||
      data.usageExample.match(/^\s*(import|from|const|let|var|npm|yarn|bun|node|python|go|cargo|docker)\s/m) ||
      data.usageExample.includes('\n');

    if (isCode) {
      parts.push('```bash');
      parts.push(data.usageExample);
      parts.push('```');
    } else {
      parts.push('```bash');
      parts.push(data.usageExample);
      parts.push('```');
    }
    parts.push('');
  }

  if (data.additionalCommands.length > 0) {
    parts.push(`### Available Commands`);
    parts.push('');
    parts.push('| Command | Description |');
    parts.push('|---------|-------------|');
    data.additionalCommands
      .filter(c => c.command.trim())
      .forEach(({ label, command }) => {
        parts.push(`| \`${command}\` | ${label} |`);
      });
    parts.push('');
  }

  return parts.join('\n') + '\n';
}

function generateContributingSection(): string {
  return `## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add some amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

Please make sure to update tests as appropriate.

`;
}

function generateScreenshotsSection(): string {
  return `## 📸 Screenshots

> Add screenshots here

<!--
![Screenshot 1](./screenshots/screenshot-1.png)
![Screenshot 2](./screenshots/screenshot-2.png)
-->

`;
}

function generateLicenseSection(data: ReadmeData): string {
  if (data.license === 'None') return '';

  const licenseUrl = LICENSE_URLS[data.license];
  const author = data.authorName || 'the authors';
  const year = new Date().getFullYear();

  return `## 📄 License

This project is licensed under the **${data.license}** License — see the [LICENSE](LICENSE) file for details.

${licenseUrl ? `Copyright © ${year} ${author}. See [${data.license}](${licenseUrl}) for more information.` : `Copyright © ${year} ${author}.`}

`;
}

function generateFooter(data: ReadmeData): string {
  const slug = getRepoSlug(data);
  const name = data.projectName || 'this project';

  if (!slug) {
    return `---

*Made with ❤️ — if you found ${name} useful, please consider giving it a ⭐*
`;
  }

  return `---

<div align="center">

*If you found ${name} useful, please consider giving it a ⭐*

[![GitHub](https://img.shields.io/badge/GitHub-${encodeURIComponent(slug)}-181717?style=flat-square&logo=github)](https://github.com/${slug})

</div>
`;
}

export function generateReadme(data: ReadmeData): string {
  const sections: string[] = [];
  const name = data.projectName || 'My Project';
  const emoji = getProjectTypeEmoji(data.projectType);

  // Header
  sections.push(`# ${emoji} ${name}\n`);

  // Description
  if (data.description) {
    sections.push(`> ${data.description}\n`);
  }

  // Badges
  const badges = generateBadges(data);
  if (badges) {
    sections.push(badges);
  }

  // Divider after header/badges
  sections.push('---\n');

  // Features
  const featuresSection = generateFeaturesSection(data);
  if (featuresSection) sections.push(featuresSection);

  // Quick Start
  sections.push(generateSetupSection(data));

  // Tech Stack
  const techSection = generateTechStackSection(data);
  if (techSection) sections.push(techSection);

  // Screenshots
  if (data.includeScreenshots) {
    sections.push(generateScreenshotsSection());
  }

  // Contributing
  if (data.includeContributing) {
    sections.push(generateContributingSection());
  }

  // License
  const licenseSection = generateLicenseSection(data);
  if (licenseSection) sections.push(licenseSection);

  // Footer
  sections.push(generateFooter(data));

  return sections.join('\n');
}
