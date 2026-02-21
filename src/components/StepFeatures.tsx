import { useState } from 'react';
import type { ReadmeData, Feature } from '../types';

interface StepFeaturesProps {
  data: ReadmeData;
  onChange: (updates: Partial<ReadmeData>) => void;
}

export function StepFeatures({ data, onChange }: StepFeaturesProps) {
  const [inputText, setInputText] = useState('');

  function addFeature() {
    const text = inputText.trim();
    if (!text) return;
    const newFeature: Feature = {
      id: Date.now().toString(),
      text,
    };
    onChange({ features: [...data.features, newFeature] });
    setInputText('');
  }

  function removeFeature(id: string) {
    onChange({ features: data.features.filter(f => f.id !== id) });
  }

  function updateFeature(id: string, text: string) {
    onChange({
      features: data.features.map(f => f.id === id ? { ...f, text } : f),
    });
  }

  function moveFeature(id: string, direction: 'up' | 'down') {
    const idx = data.features.findIndex(f => f.id === id);
    if (idx === -1) return;
    const newFeatures = [...data.features];
    const target = direction === 'up' ? idx - 1 : idx + 1;
    if (target < 0 || target >= newFeatures.length) return;
    [newFeatures[idx], newFeatures[target]] = [newFeatures[target], newFeatures[idx]];
    onChange({ features: newFeatures });
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-[#8b949e] mb-4">
          List the key features of your project. These become bullet points in the Features section.
        </p>

        {/* Add feature input */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addFeature()}
            placeholder="e.g. Zero dependencies, works in all environments"
            className="flex-1 px-4 py-2.5 rounded-lg bg-[#0d1117] border border-[#30363d] text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/30 transition text-sm"
          />
          <button
            type="button"
            onClick={addFeature}
            disabled={!inputText.trim()}
            className="px-4 py-2.5 rounded-lg bg-[#238636] text-white text-sm font-medium disabled:opacity-40 hover:bg-[#2ea043] transition cursor-pointer disabled:cursor-default whitespace-nowrap"
          >
            + Add
          </button>
        </div>

        {/* Feature list */}
        {data.features.length > 0 ? (
          <div className="space-y-2">
            {data.features.map((feature, idx) => (
              <div
                key={feature.id}
                className="group flex items-center gap-2 p-3 rounded-lg bg-[#0d1117] border border-[#30363d] hover:border-[#484f58] transition"
              >
                {/* Drag handle / order controls */}
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onClick={() => moveFeature(feature.id, 'up')}
                    disabled={idx === 0}
                    className="text-[#484f58] hover:text-[#8b949e] disabled:opacity-20 cursor-pointer disabled:cursor-default text-xs leading-none px-0.5"
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    onClick={() => moveFeature(feature.id, 'down')}
                    disabled={idx === data.features.length - 1}
                    className="text-[#484f58] hover:text-[#8b949e] disabled:opacity-20 cursor-pointer disabled:cursor-default text-xs leading-none px-0.5"
                  >
                    ▼
                  </button>
                </div>

                {/* Bullet indicator */}
                <span className="text-[#39d353] text-sm font-bold select-none">•</span>

                {/* Editable text */}
                <input
                  type="text"
                  value={feature.text}
                  onChange={e => updateFeature(feature.id, e.target.value)}
                  className="flex-1 bg-transparent text-[#e6edf3] text-sm focus:outline-none"
                />

                {/* Remove */}
                <button
                  type="button"
                  onClick={() => removeFeature(feature.id)}
                  className="opacity-0 group-hover:opacity-100 text-[#484f58] hover:text-red-400 transition cursor-pointer text-sm px-1"
                  title="Remove feature"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border border-dashed border-[#30363d] rounded-lg">
            <div className="text-3xl mb-2">✨</div>
            <p className="text-[#8b949e] text-sm">No features added yet.</p>
            <p className="text-[#484f58] text-xs mt-1">Type a feature above and press Enter or click Add.</p>
          </div>
        )}
      </div>

      {data.features.length > 0 && (
        <div className="p-3 rounded-lg bg-[#0d1117] border border-[#30363d]">
          <p className="text-xs text-[#8b949e] font-mono">
            <span className="text-[#39d353]">preview:</span> {data.features.length} feature{data.features.length !== 1 ? 's' : ''} will appear in the <span className="text-[#58a6ff]">✨ Features</span> section
          </p>
        </div>
      )}
    </div>
  );
}
