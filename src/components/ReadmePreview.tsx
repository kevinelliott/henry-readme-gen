import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { ReadmeData } from '../types';
import { generateReadme } from '../utils/generateReadme';

interface ReadmePreviewProps {
  data: ReadmeData;
}

export function ReadmePreview({ data }: ReadmePreviewProps) {
  const [view, setView] = useState<'preview' | 'raw'>('preview');
  const [copied, setCopied] = useState(false);

  const markdown = generateReadme(data);

  function handleCopy() {
    navigator.clipboard.writeText(markdown).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleDownload() {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col h-full bg-[#0d1117] rounded-xl border border-[#30363d] overflow-hidden">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#30363d] bg-[#161b22] shrink-0">
        <div className="flex items-center gap-2">
          {/* Traffic light dots */}
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="ml-2 text-xs font-mono text-[#8b949e]">README.md</span>
        </div>

        <div className="flex items-center gap-2">
          {/* View toggle */}
          <div className="flex rounded-md border border-[#30363d] overflow-hidden">
            <button
              type="button"
              onClick={() => setView('preview')}
              className={`px-3 py-1 text-xs font-medium transition cursor-pointer ${
                view === 'preview'
                  ? 'bg-[#21262d] text-[#e6edf3]'
                  : 'bg-transparent text-[#8b949e] hover:text-[#e6edf3]'
              }`}
            >
              Preview
            </button>
            <button
              type="button"
              onClick={() => setView('raw')}
              className={`px-3 py-1 text-xs font-medium transition cursor-pointer ${
                view === 'raw'
                  ? 'bg-[#21262d] text-[#e6edf3]'
                  : 'bg-transparent text-[#8b949e] hover:text-[#e6edf3]'
              }`}
            >
              Raw
            </button>
          </div>

          {/* Actions */}
          <button
            type="button"
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition cursor-pointer border ${
              copied
                ? 'border-[#39d353] bg-[#39d353]/10 text-[#39d353]'
                : 'border-[#30363d] bg-[#21262d] text-[#8b949e] hover:text-[#e6edf3] hover:border-[#484f58]'
            }`}
          >
            {copied ? '✓ Copied!' : '⎘ Copy'}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium border border-[#238636] bg-[#238636]/10 text-[#39d353] hover:bg-[#238636]/20 transition cursor-pointer"
          >
            ↓ Download
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {view === 'raw' ? (
          <pre className="p-6 text-xs text-[#8b949e] font-mono leading-relaxed whitespace-pre-wrap break-words">
            {markdown}
          </pre>
        ) : (
          <div className="p-6 prose-readme">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h1 className="text-2xl font-bold text-[#e6edf3] mb-2 pb-3 border-b border-[#30363d]">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-lg font-semibold text-[#e6edf3] mt-8 mb-3 pb-2 border-b border-[#21262d]">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-base font-semibold text-[#e6edf3] mt-5 mb-2">{children}</h3>
                ),
                p: ({ children }) => (
                  <p className="text-[#8b949e] text-sm leading-7 mb-4">{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="text-[#8b949e] text-sm space-y-1.5 mb-4 ml-4">{children}</ul>
                ),
                li: ({ children }) => (
                  <li className="flex items-start gap-2">
                    <span className="text-[#39d353] mt-1.5 shrink-0">•</span>
                    <span>{children}</span>
                  </li>
                ),
                code: ({ children, className }) => {
                  const isBlock = className?.includes('language-');
                  if (isBlock) {
                    return (
                      <code className="block w-full text-[#e6edf3] text-xs font-mono">
                        {children}
                      </code>
                    );
                  }
                  return (
                    <code className="px-1.5 py-0.5 rounded bg-[#21262d] text-[#f0883e] text-xs font-mono">
                      {children}
                    </code>
                  );
                },
                pre: ({ children }) => (
                  <pre className="p-4 rounded-lg bg-[#161b22] border border-[#30363d] overflow-x-auto mb-4 text-xs">
                    {children}
                  </pre>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-[#58a6ff] pl-4 italic text-[#8b949e] text-sm mb-4">
                    {children}
                  </blockquote>
                ),
                a: ({ href, children }) => (
                  <a href={href} className="text-[#58a6ff] hover:underline" target="_blank" rel="noopener noreferrer">
                    {children}
                  </a>
                ),
                strong: ({ children }) => (
                  <strong className="text-[#e6edf3] font-semibold">{children}</strong>
                ),
                table: ({ children }) => (
                  <div className="overflow-x-auto mb-4">
                    <table className="w-full text-sm border-collapse">{children}</table>
                  </div>
                ),
                th: ({ children }) => (
                  <th className="px-4 py-2 text-left text-[#e6edf3] font-semibold border border-[#30363d] bg-[#161b22] text-xs uppercase tracking-wider">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="px-4 py-2 text-[#8b949e] border border-[#30363d] text-xs">
                    {children}
                  </td>
                ),
                hr: () => <hr className="border-[#30363d] my-6" />,
                img: ({ src, alt }) => (
                  <img src={src} alt={alt} className="inline-block max-h-6 mr-1" />
                ),
              }}
            >
              {markdown}
            </ReactMarkdown>
          </div>
        )}
      </div>

      {/* Footer stats */}
      <div className="px-4 py-2 border-t border-[#30363d] bg-[#161b22] shrink-0">
        <div className="flex gap-4 text-xs font-mono text-[#484f58]">
          <span>{markdown.split('\n').length} lines</span>
          <span>{markdown.length} chars</span>
          <span>~{Math.max(1, Math.ceil(markdown.split(' ').length / 200))} min read</span>
        </div>
      </div>
    </div>
  );
}
