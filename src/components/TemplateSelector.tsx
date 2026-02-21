import type { TemplateType } from '../types';

interface TemplateSelectorProps {
  onSelect: (template: TemplateType) => void;
}

const TEMPLATES = [
  {
    id: 'opensource' as TemplateType,
    icon: '📦',
    label: 'Open Source Library',
    description: 'npm package or reusable library',
    color: 'accent-green',
    borderColor: 'border-green-500/40',
    hoverBorder: 'hover:border-green-400',
    iconBg: 'bg-green-500/10',
  },
  {
    id: 'cli' as TemplateType,
    icon: '⌨️',
    label: 'CLI Tool',
    description: 'Command-line application',
    color: 'accent-cyan',
    borderColor: 'border-blue-500/40',
    hoverBorder: 'hover:border-blue-400',
    iconBg: 'bg-blue-500/10',
  },
  {
    id: 'webapp' as TemplateType,
    icon: '🌐',
    label: 'Web App / SaaS',
    description: 'Frontend or full-stack web application',
    color: 'accent-purple',
    borderColor: 'border-purple-500/40',
    hoverBorder: 'hover:border-purple-400',
    iconBg: 'bg-purple-500/10',
  },
];

export function TemplateSelector({ onSelect }: TemplateSelectorProps) {
  return (
    <div className="mb-8 p-5 rounded-xl border border-[#30363d] bg-[#161b22]">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs font-mono font-semibold text-[#8b949e] uppercase tracking-wider">Quick Start Templates</span>
        <div className="flex-1 h-px bg-[#30363d]" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {TEMPLATES.map((tpl) => (
          <button
            key={tpl.id}
            onClick={() => onSelect(tpl.id)}
            className={`group flex flex-col gap-2 p-4 rounded-lg border ${tpl.borderColor} ${tpl.hoverBorder} bg-[#0d1117] transition-all duration-200 hover:bg-[#161b22] text-left cursor-pointer`}
          >
            <div className={`w-9 h-9 rounded-lg ${tpl.iconBg} flex items-center justify-center text-lg`}>
              {tpl.icon}
            </div>
            <div>
              <div className="text-sm font-semibold text-[#e6edf3] leading-snug">{tpl.label}</div>
              <div className="text-xs text-[#8b949e] mt-0.5">{tpl.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
