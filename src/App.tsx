import { useState } from 'react';
import type { ReadmeData, TemplateType } from './types';
import { DEFAULT_DATA, TEMPLATES } from './types';
import { FormWizard } from './components/FormWizard';
import { ReadmePreview } from './components/ReadmePreview';
import { TemplateSelector } from './components/TemplateSelector';

export default function App() {
  const [data, setData] = useState<ReadmeData>(DEFAULT_DATA);
  const [currentStep, setCurrentStep] = useState(1);
  const [mobileView, setMobileView] = useState<'form' | 'preview'>('form');

  function handleChange(updates: Partial<ReadmeData>) {
    setData(prev => ({ ...prev, ...updates }));
  }

  function handleTemplate(template: TemplateType) {
    const templateData = TEMPLATES[template];
    setData(prev => ({ ...prev, ...templateData }));
    setCurrentStep(1);
  }

  function handleReset() {
    if (window.confirm('Reset all fields to defaults?')) {
      setData(DEFAULT_DATA);
      setCurrentStep(1);
    }
  }

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] flex flex-col">
      {/* Top header */}
      <header className="border-b border-[#30363d] bg-[#161b22] shrink-0">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#39d353] to-[#58a6ff] flex items-center justify-center font-bold text-[#0d1117] text-sm">
              R
            </div>
            <div>
              <h1 className="font-bold text-[#e6edf3] text-base leading-tight">henry-readme-gen</h1>
              <p className="text-[10px] text-[#8b949e] font-mono leading-tight">Professional README generator</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile tab switcher */}
            <div className="flex lg:hidden rounded-md border border-[#30363d] overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileView('form')}
                className={`px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  mobileView === 'form'
                    ? 'bg-[#21262d] text-[#e6edf3]'
                    : 'text-[#8b949e]'
                }`}
              >
                Form
              </button>
              <button
                type="button"
                onClick={() => setMobileView('preview')}
                className={`px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  mobileView === 'preview'
                    ? 'bg-[#21262d] text-[#e6edf3]'
                    : 'text-[#8b949e]'
                }`}
              >
                Preview
              </button>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-1.5 rounded-md border border-[#30363d] text-[#8b949e] text-xs hover:text-[#e6edf3] hover:border-[#484f58] transition cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      {/* Main layout */}
      <main className="flex-1 max-w-screen-2xl mx-auto w-full px-4 sm:px-6 py-6 flex gap-6 min-h-0">
        {/* Left: Form panel */}
        <div className={`w-full lg:w-[45%] xl:w-[40%] flex flex-col ${mobileView === 'preview' ? 'hidden lg:flex' : 'flex'}`}>
          <TemplateSelector onSelect={handleTemplate} />
          <div className="flex-1 bg-[#161b22] rounded-xl border border-[#30363d] p-6 flex flex-col min-h-0">
            <FormWizard
              data={data}
              currentStep={currentStep}
              onStepChange={setCurrentStep}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Right: Preview panel */}
        <div className={`w-full lg:flex-1 ${mobileView === 'form' ? 'hidden lg:block' : 'block'}`}>
          <div className="h-[calc(100vh-120px)] sticky top-4">
            <ReadmePreview data={data} />
          </div>
        </div>
      </main>
    </div>
  );
}
