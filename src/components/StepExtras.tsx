import type { ReadmeData, LicenseType } from '../types';

interface StepExtrasProps {
  data: ReadmeData;
  onChange: (updates: Partial<ReadmeData>) => void;
}

const LICENSES: { value: LicenseType; label: string; desc: string }[] = [
  { value: 'MIT', label: 'MIT', desc: 'Simple and permissive' },
  { value: 'Apache-2.0', label: 'Apache 2.0', desc: 'Permissive with patent protection' },
  { value: 'GPL-3.0', label: 'GPL 3.0', desc: 'Copyleft — requires open source derivatives' },
  { value: 'BSD-3-Clause', label: 'BSD 3-Clause', desc: 'Permissive, no endorsement' },
  { value: 'ISC', label: 'ISC', desc: 'Minimal permissive' },
  { value: 'Unlicense', label: 'Unlicense', desc: 'Public domain dedication' },
  { value: 'None', label: 'None', desc: 'No license section' },
];

interface ToggleProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description: string;
}

function Toggle({ checked, onChange, label, description }: ToggleProps) {
  return (
    <div className="flex items-center justify-between p-4 rounded-lg bg-[#0d1117] border border-[#30363d] hover:border-[#484f58] transition">
      <div>
        <div className="text-sm font-medium text-[#e6edf3]">{label}</div>
        <div className="text-xs text-[#8b949e] mt-0.5">{description}</div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 cursor-pointer focus:outline-none ${
          checked ? 'bg-[#238636]' : 'bg-[#30363d]'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

export function StepExtras({ data, onChange }: StepExtrasProps) {
  return (
    <div className="space-y-6">
      {/* Toggles */}
      <div>
        <label className="block text-sm font-medium text-[#e6edf3] mb-3">Optional Sections</label>
        <div className="space-y-2">
          <Toggle
            checked={data.includeBadges}
            onChange={v => onChange({ includeBadges: v })}
            label="Shields.io Badges"
            description="GitHub stars, forks, license, and tech stack badges"
          />
          <Toggle
            checked={data.includeContributing}
            onChange={v => onChange({ includeContributing: v })}
            label="Contributing Guide"
            description="Fork, branch, commit, and PR workflow instructions"
          />
          <Toggle
            checked={data.includeScreenshots}
            onChange={v => onChange({ includeScreenshots: v })}
            label="Screenshots Placeholder"
            description="A placeholder section for adding screenshots later"
          />
        </div>
      </div>

      {/* License */}
      <div>
        <label className="block text-sm font-medium text-[#e6edf3] mb-3">License</label>
        <div className="grid grid-cols-2 gap-2">
          {LICENSES.map(lic => (
            <button
              key={lic.value}
              type="button"
              onClick={() => onChange({ license: lic.value })}
              className={`flex flex-col p-3 rounded-lg border text-left transition-all duration-150 cursor-pointer ${
                data.license === lic.value
                  ? 'border-[#bc8cff] bg-[#bc8cff]/10 text-[#bc8cff]'
                  : 'border-[#30363d] bg-[#0d1117] text-[#8b949e] hover:border-[#484f58] hover:text-[#e6edf3]'
              }`}
            >
              <span className="font-mono font-semibold text-sm">{lic.label}</span>
              <span className="text-xs opacity-70 mt-0.5">{lic.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Author info */}
      <div>
        <label className="block text-sm font-medium text-[#e6edf3] mb-3">
          Author Info
          <span className="ml-2 text-xs font-normal text-[#8b949e]">optional</span>
        </label>
        <div className="space-y-2">
          <input
            type="text"
            value={data.authorName}
            onChange={e => onChange({ authorName: e.target.value })}
            placeholder="Your Name"
            className="w-full px-4 py-2.5 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition text-sm"
          />
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#484f58] font-mono text-sm select-none">@</span>
            <input
              type="text"
              value={data.authorGithub}
              onChange={e => onChange({ authorGithub: e.target.value })}
              placeholder="github-username"
              className="w-full pl-8 pr-4 py-2.5 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition text-sm font-mono"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
