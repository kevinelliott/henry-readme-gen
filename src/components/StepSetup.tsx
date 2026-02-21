import type { ReadmeData } from '../types';

interface StepSetupProps {
  data: ReadmeData;
  onChange: (updates: Partial<ReadmeData>) => void;
}

export function StepSetup({ data, onChange }: StepSetupProps) {
  function addCommand() {
    onChange({
      additionalCommands: [...data.additionalCommands, { label: '', command: '' }],
    });
  }

  function updateCommand(idx: number, field: 'label' | 'command', value: string) {
    const updated = data.additionalCommands.map((cmd, i) =>
      i === idx ? { ...cmd, [field]: value } : cmd
    );
    onChange({ additionalCommands: updated });
  }

  function removeCommand(idx: number) {
    onChange({
      additionalCommands: data.additionalCommands.filter((_, i) => i !== idx),
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-[#e6edf3] mb-2">
          Prerequisites
          <span className="ml-2 text-xs font-normal text-[#8b949e]">one per line</span>
        </label>
        <textarea
          value={data.prerequisites}
          onChange={e => onChange({ prerequisites: e.target.value })}
          placeholder="Node.js v18+&#10;npm or yarn"
          rows={3}
          className="w-full px-4 py-2.5 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition text-sm font-mono resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#e6edf3] mb-2">
          Installation Command <span className="text-red-400">*</span>
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#58a6ff] font-mono text-sm select-none">$</span>
          <input
            type="text"
            value={data.installCommand}
            onChange={e => onChange({ installCommand: e.target.value })}
            placeholder="npm install my-package"
            className="w-full pl-8 pr-4 py-2.5 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition text-sm font-mono"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#e6edf3] mb-2">
          Usage Example
        </label>
        <textarea
          value={data.usageExample}
          onChange={e => onChange({ usageExample: e.target.value })}
          placeholder={`import { myFunc } from 'my-package'\n\nmyFunc({ option: true })`}
          rows={5}
          className="w-full px-4 py-2.5 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition text-sm font-mono resize-none"
        />
        <p className="mt-1.5 text-xs text-[#8b949e]">Will be wrapped in a code block automatically.</p>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-[#e6edf3]">
            Additional Commands
            <span className="ml-2 text-xs font-normal text-[#8b949e]">shown as a table</span>
          </label>
          <button
            type="button"
            onClick={addCommand}
            className="px-3 py-1 rounded-md bg-[#21262d] border border-[#30363d] text-[#8b949e] text-xs hover:text-[#e6edf3] hover:border-[#484f58] transition cursor-pointer"
          >
            + Add row
          </button>
        </div>

        {data.additionalCommands.length > 0 ? (
          <div className="space-y-2">
            {data.additionalCommands.map((cmd, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <input
                  type="text"
                  value={cmd.label}
                  onChange={e => updateCommand(idx, 'label', e.target.value)}
                  placeholder="Label (e.g. Run tests)"
                  className="flex-1 px-3 py-2 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition text-sm"
                />
                <input
                  type="text"
                  value={cmd.command}
                  onChange={e => updateCommand(idx, 'command', e.target.value)}
                  placeholder="Command (e.g. npm test)"
                  className="flex-1 px-3 py-2 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition text-sm font-mono"
                />
                <button
                  type="button"
                  onClick={() => removeCommand(idx)}
                  className="text-[#484f58] hover:text-red-400 transition cursor-pointer text-sm px-2 py-2"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-4 border border-dashed border-[#30363d] rounded-lg">
            <p className="text-[#484f58] text-xs">No additional commands. Click "+ Add row" to add dev, build, or test commands.</p>
          </div>
        )}
      </div>
    </div>
  );
}
