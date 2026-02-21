import type { ReadmeData, ProjectType } from '../types';

interface StepBasicsProps {
  data: ReadmeData;
  onChange: (updates: Partial<ReadmeData>) => void;
}

const PROJECT_TYPES: { value: ProjectType; label: string; icon: string; desc: string }[] = [
  { value: 'library', label: 'Library', icon: '📦', desc: 'npm package / SDK' },
  { value: 'cli', label: 'CLI Tool', icon: '⌨️', desc: 'Command-line app' },
  { value: 'webapp', label: 'Web App', icon: '🌐', desc: 'Frontend / SaaS' },
  { value: 'api', label: 'API', icon: '🔌', desc: 'REST / GraphQL' },
  { value: 'mobile', label: 'Mobile', icon: '📱', desc: 'iOS / Android' },
];

export function StepBasics({ data, onChange }: StepBasicsProps) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-[#e6edf3] mb-2">
          Project Name <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={data.projectName}
          onChange={e => onChange({ projectName: e.target.value })}
          placeholder="my-awesome-project"
          className="w-full px-4 py-2.5 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition font-mono text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#e6edf3] mb-2">
          One-line Description <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={data.description}
          onChange={e => onChange({ description: e.target.value })}
          placeholder="A blazing-fast tool that does one thing really well"
          className="w-full px-4 py-2.5 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition text-sm"
        />
        <p className="mt-1.5 text-xs text-[#8b949e]">This becomes the tagline under your project title.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#e6edf3] mb-3">
          Project Type
        </label>
        <div className="grid grid-cols-5 gap-2">
          {PROJECT_TYPES.map(type => (
            <button
              key={type.value}
              type="button"
              onClick={() => onChange({ projectType: type.value })}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border transition-all duration-150 cursor-pointer ${
                data.projectType === type.value
                  ? 'border-[#58a6ff] bg-[#58a6ff]/10 text-[#58a6ff]'
                  : 'border-[#30363d] bg-[#0d1117] text-[#8b949e] hover:border-[#484f58] hover:text-[#e6edf3]'
              }`}
            >
              <span className="text-xl">{type.icon}</span>
              <span className="text-xs font-semibold">{type.label}</span>
              <span className="text-[10px] opacity-70 text-center leading-tight">{type.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#e6edf3] mb-2">
          GitHub Repository URL
          <span className="ml-2 text-xs font-normal text-[#8b949e]">(optional — used for badges)</span>
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#484f58] text-sm">
            🔗
          </span>
          <input
            type="url"
            value={data.repoUrl}
            onChange={e => onChange({ repoUrl: e.target.value })}
            placeholder="https://github.com/username/my-awesome-project"
            className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition text-sm font-mono"
          />
        </div>
      </div>
    </div>
  );
}
