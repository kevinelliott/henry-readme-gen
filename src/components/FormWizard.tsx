import type { ReadmeData } from '../types';
import { StepBasics } from './StepBasics';
import { StepTechStack } from './StepTechStack';
import { StepFeatures } from './StepFeatures';
import { StepSetup } from './StepSetup';
import { StepExtras } from './StepExtras';

interface FormWizardProps {
  data: ReadmeData;
  currentStep: number;
  onStepChange: (step: number) => void;
  onChange: (updates: Partial<ReadmeData>) => void;
}

const STEPS = [
  { id: 1, label: 'Basics', icon: '📝', desc: 'Name & type' },
  { id: 2, label: 'Tech Stack', icon: '🛠️', desc: 'Technologies' },
  { id: 3, label: 'Features', icon: '✨', desc: 'Key features' },
  { id: 4, label: 'Setup', icon: '🚀', desc: 'Install & usage' },
  { id: 5, label: 'Extras', icon: '⚙️', desc: 'Badges & license' },
];

export function FormWizard({ data, currentStep, onStepChange, onChange }: FormWizardProps) {
  function renderStep() {
    switch (currentStep) {
      case 1: return <StepBasics data={data} onChange={onChange} />;
      case 2: return <StepTechStack data={data} onChange={onChange} />;
      case 3: return <StepFeatures data={data} onChange={onChange} />;
      case 4: return <StepSetup data={data} onChange={onChange} />;
      case 5: return <StepExtras data={data} onChange={onChange} />;
      default: return null;
    }
  }

  const canGoBack = currentStep > 1;
  const canGoForward = currentStep < STEPS.length;

  return (
    <div className="flex flex-col h-full">
      {/* Step indicator */}
      <div className="mb-6 shrink-0">
        <div className="flex items-center gap-1">
          {STEPS.map((step, idx) => {
            const isActive = step.id === currentStep;
            const isCompleted = step.id < currentStep;
            return (
              <div key={step.id} className="flex items-center flex-1">
                <button
                  type="button"
                  onClick={() => onStepChange(step.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-150 cursor-pointer w-full ${
                    isActive
                      ? 'bg-[#21262d] border border-[#58a6ff]/50'
                      : isCompleted
                      ? 'hover:bg-[#161b22]'
                      : 'hover:bg-[#161b22]'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                    isActive
                      ? 'bg-[#58a6ff] text-[#0d1117]'
                      : isCompleted
                      ? 'bg-[#39d353] text-[#0d1117]'
                      : 'bg-[#21262d] text-[#484f58] border border-[#30363d]'
                  }`}>
                    {isCompleted ? '✓' : step.id}
                  </div>
                  <div className="hidden lg:block text-left min-w-0">
                    <div className={`text-xs font-semibold truncate ${isActive ? 'text-[#e6edf3]' : isCompleted ? 'text-[#39d353]' : 'text-[#484f58]'}`}>
                      {step.label}
                    </div>
                  </div>
                </button>
                {idx < STEPS.length - 1 && (
                  <div className={`h-px flex-1 mx-1 ${isCompleted ? 'bg-[#39d353]/50' : 'bg-[#30363d]'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#e6edf3] flex items-center gap-2">
            <span>{STEPS[currentStep - 1].icon}</span>
            <span>{STEPS[currentStep - 1].label}</span>
          </h2>
          <p className="text-sm text-[#8b949e] mt-0.5">
            Step {currentStep} of {STEPS.length} — {STEPS[currentStep - 1].desc}
          </p>
        </div>
        {renderStep()}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#30363d] shrink-0">
        <button
          type="button"
          onClick={() => onStepChange(currentStep - 1)}
          disabled={!canGoBack}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#30363d] text-[#8b949e] text-sm font-medium hover:text-[#e6edf3] hover:border-[#484f58] transition disabled:opacity-30 disabled:cursor-default cursor-pointer"
        >
          ← Back
        </button>

        <span className="text-xs text-[#484f58] font-mono">
          {currentStep}/{STEPS.length}
        </span>

        {canGoForward ? (
          <button
            type="button"
            onClick={() => onStepChange(currentStep + 1)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#238636] text-white text-sm font-medium hover:bg-[#2ea043] transition cursor-pointer"
          >
            Next →
          </button>
        ) : (
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#39d353]/10 border border-[#39d353]/40 text-[#39d353] text-sm font-medium">
            ✓ All done!
          </div>
        )}
      </div>
    </div>
  );
}
