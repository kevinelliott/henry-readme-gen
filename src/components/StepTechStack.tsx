import { useState } from 'react';
import type { ReadmeData, TechStackItem } from '../types';

interface StepTechStackProps {
  data: ReadmeData;
  onChange: (updates: Partial<ReadmeData>) => void;
}

const COMMON_TECH: { name: string; description: string; icon: string }[] = [
  { name: 'React', description: 'UI framework', icon: '⚛️' },
  { name: 'Vue', description: 'Progressive UI framework', icon: '💚' },
  { name: 'Next.js', description: 'React meta-framework', icon: '▲' },
  { name: 'TypeScript', description: 'Type-safe JavaScript', icon: '🔷' },
  { name: 'JavaScript', description: 'Dynamic scripting language', icon: '🟨' },
  { name: 'Node.js', description: 'JavaScript runtime', icon: '🟩' },
  { name: 'Python', description: 'High-level programming language', icon: '🐍' },
  { name: 'Go', description: 'Fast compiled language', icon: '🐹' },
  { name: 'Rust', description: 'Systems language', icon: '🦀' },
  { name: 'Docker', description: 'Container platform', icon: '🐳' },
  { name: 'PostgreSQL', description: 'Relational database', icon: '🐘' },
  { name: 'MongoDB', description: 'NoSQL database', icon: '🍃' },
  { name: 'Redis', description: 'In-memory data store', icon: '🔴' },
  { name: 'GraphQL', description: 'API query language', icon: '◈' },
  { name: 'Tailwind CSS', description: 'Utility-first CSS', icon: '🌊' },
  { name: 'Vite', description: 'Fast build tool', icon: '⚡' },
  { name: 'Prisma', description: 'Type-safe ORM', icon: '◭' },
  { name: 'tRPC', description: 'End-to-end type safety', icon: '🔗' },
  { name: 'AWS', description: 'Cloud infrastructure', icon: '☁️' },
  { name: 'Vercel', description: 'Deployment platform', icon: '▲' },
];

export function StepTechStack({ data, onChange }: StepTechStackProps) {
  const [customName, setCustomName] = useState('');
  const [customDesc, setCustomDesc] = useState('');

  const selectedNames = new Set(data.techStack.map(t => t.name));

  function toggleTech(tech: { name: string; description: string }) {
    if (selectedNames.has(tech.name)) {
      onChange({ techStack: data.techStack.filter(t => t.name !== tech.name) });
    } else {
      onChange({ techStack: [...data.techStack, { name: tech.name, description: tech.description }] });
    }
  }

  function addCustom() {
    const name = customName.trim();
    if (!name || selectedNames.has(name)) return;
    onChange({
      techStack: [...data.techStack, { name, description: customDesc.trim() }],
    });
    setCustomName('');
    setCustomDesc('');
  }

  function removeTech(name: string) {
    onChange({ techStack: data.techStack.filter(t => t.name !== name) });
  }

  function updateDescription(name: string, description: string) {
    onChange({
      techStack: data.techStack.map(t => t.name === name ? { ...t, description } : t),
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-[#e6edf3] mb-3">
          Common Technologies
          <span className="ml-2 text-xs font-normal text-[#8b949e]">click to toggle</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {COMMON_TECH.map(tech => {
            const selected = selectedNames.has(tech.name);
            return (
              <button
                key={tech.name}
                type="button"
                onClick={() => toggleTech(tech)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-150 cursor-pointer ${
                  selected
                    ? 'border-[#39d353] bg-[#39d353]/10 text-[#39d353]'
                    : 'border-[#30363d] bg-[#0d1117] text-[#8b949e] hover:border-[#484f58] hover:text-[#e6edf3]'
                }`}
              >
                <span>{tech.icon}</span>
                <span>{tech.name}</span>
                {selected && <span className="ml-0.5">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom tech */}
      <div>
        <label className="block text-sm font-medium text-[#e6edf3] mb-2">
          Add Custom Technology
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={customName}
            onChange={e => setCustomName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addCustom()}
            placeholder="Technology name"
            className="flex-1 px-3 py-2 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition text-sm"
          />
          <input
            type="text"
            value={customDesc}
            onChange={e => setCustomDesc(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addCustom()}
            placeholder="Brief description (optional)"
            className="flex-1 px-3 py-2 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition text-sm"
          />
          <button
            type="button"
            onClick={addCustom}
            disabled={!customName.trim()}
            className="px-4 py-2 rounded-lg bg-[#238636] text-white text-sm font-medium disabled:opacity-40 hover:bg-[#2ea043] transition cursor-pointer disabled:cursor-default"
          >
            Add
          </button>
        </div>
      </div>

      {/* Selected stack */}
      {data.techStack.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-[#e6edf3] mb-2">
            Selected Stack
            <span className="ml-2 text-xs font-normal text-[#8b949e]">edit descriptions inline</span>
          </label>
          <div className="space-y-2">
            {data.techStack.map((tech: TechStackItem) => (
              <div key={tech.name} className="flex items-center gap-2 p-3 rounded-lg bg-[#0d1117] border border-[#30363d]">
                <span className="text-[#39d353] font-mono text-sm font-semibold min-w-[120px]">
                  {tech.name}
                </span>
                <span className="text-[#484f58] text-sm">—</span>
                <input
                  type="text"
                  value={tech.description}
                  onChange={e => updateDescription(tech.name, e.target.value)}
                  placeholder="Description..."
                  className="flex-1 bg-transparent text-[#8b949e] text-sm focus:outline-none focus:text-[#e6edf3] placeholder-[#30363d]"
                />
                <button
                  type="button"
                  onClick={() => removeTech(tech.name)}
                  className="text-[#484f58] hover:text-red-400 transition text-sm cursor-pointer px-1"
                  title="Remove"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.techStack.length === 0 && (
        <div className="text-center py-6 text-[#484f58] text-sm">
          No technologies selected yet. Pick some above!
        </div>
      )}
    </div>
  );
}
