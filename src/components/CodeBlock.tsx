import { useState, useRef, useEffect } from 'react';
import { Check, Copy, Info, Lightbulb, AlertTriangle } from 'lucide-react';
import { Highlight, themes } from 'prism-react-renderer';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  highlightLines?: number[];
  explanations?: Record<number, string>;
}

interface ExplanationBoxProps {
  type: 'info' | 'tip' | 'warning';
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const ExplanationBox = ({ type, title, children, className }: ExplanationBoxProps) => {
  const icons = {
    info: <Info className="w-5 h-5 text-blue-400" />,
    tip: <Lightbulb className="w-5 h-5 text-amber-400" />,
    warning: <AlertTriangle className="w-5 h-5 text-red-400" />
  };

  const styles = {
    info: 'border-l-4 border-blue-500 bg-blue-500/10',
    tip: 'border-l-4 border-amber-500 bg-amber-500/10',
    warning: 'border-l-4 border-red-500 bg-red-500/10'
  };

  return (
    <div className={`rounded-r-lg p-4 my-4 ${styles[type]} ${className || ''}`}>
      <div className="flex items-center gap-2 mb-2">
        {icons[type]}
        <span className="font-bold text-sm uppercase tracking-wide text-slate-200">{title}</span>
      </div>
      <div className="text-sm text-slate-300 leading-relaxed">{children}</div>
    </div>
  );
};

export const CodeBlock = ({ 
  code, 
  language = 'javascript',
  filename,
  showLineNumbers = true,
  highlightLines = [],
  explanations = {}
}: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const copyToClipboard = async () => {
    // Reset states
    setCopyError(false);
    
    // Validate code exists
    if (!code || typeof code !== 'string') {
      console.error('CodeBlock: No code provided to copy');
      setCopyError(true);
      return;
    }

    try {
      // Method 1: Modern Clipboard API (requires secure context)
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
        console.log('CodeBlock: Copied using Clipboard API');
      } 
      // Method 2: Fallback for older browsers
      else {
        const textArea = document.createElement("textarea");
        textArea.value = code;
        textArea.style.cssText = `
          position: fixed;
          left: -9999px;
          top: 0;
          opacity: 0;
          pointer-events: none;
        `;
        
        document.body.appendChild(textArea);
        
        // Select and copy
        textArea.focus();
        textArea.select();
        
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (!successful) {
          throw new Error('execCommand copy failed');
        }
        console.log('CodeBlock: Copied using fallback method');
      }

      // Success feedback
      setCopied(true);
      
      // Clear previous timeout
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      
      // Reset after 2 seconds
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch (err) {
      console.error('CodeBlock: Copy failed', err);
      setCopyError(true);
      setCopied(false);
    }
  };

  // Custom theme with better contrast and vibrant colors
  const customTheme = {
    ...themes.vsDark,
    plain: {
      color: '#e2e8f0',
      backgroundColor: '#0f172a',
      fontSize: '15px',
      fontFamily: '"JetBrains Mono", "Fira Code", "SF Mono", Monaco, "Cascadia Code", Consolas, monospace',
      lineHeight: '1.7',
    },
    styles: [
      ...themes.vsDark.styles,
      { types: ['comment'], style: { color: '#64748b', fontStyle: 'italic' as const } },
      { types: ['string'], style: { color: '#4ade80' } },
      { types: ['number'], style: { color: '#f472b6' } },
      { types: ['keyword'], style: { color: '#c084fc', fontWeight: '600' as const } },
      { types: ['function'], style: { color: '#60a5fa' } },
      { types: ['class-name', 'tag'], style: { color: '#fbbf24', fontWeight: '600' as const } },
      { types: ['operator', 'punctuation'], style: { color: '#94a3b8' } },
      { types: ['property'], style: { color: '#22d3ee' } },
      { types: ['parameter'], style: { color: '#fb923c' } },
      { types: ['builtin'], style: { color: '#a78bfa' } },
    ]
  };

  return (
    <div className="my-8 rounded-xl overflow-hidden border border-slate-700/50 bg-[#0f172a] shadow-2xl shadow-black/40">
      {/* Mac-style Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-800/80 border-b border-slate-700/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            <div className="w-3.5 h-3.5 rounded-full bg-red-500 hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20" />
            <div className="w-3.5 h-3.5 rounded-full bg-amber-500 hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20" />
            <div className="w-3.5 h-3.5 rounded-full bg-green-500 hover:bg-green-600 transition-colors shadow-lg shadow-green-500/20" />
          </div>
          {filename && (
            <span className="ml-4 text-sm font-medium text-slate-300 font-mono tracking-tight">
              {filename}
            </span>
          )}
        </div>
        
        <button
          onClick={copyToClipboard}
          type="button"
          disabled={!code}
          className={`
            flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border
            ${copied 
              ? 'bg-green-500/20 border-green-500/50 text-green-400' 
              : copyError
                ? 'bg-red-500/20 border-red-500/50 text-red-400'
                : 'bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 border-slate-600/30 hover:border-slate-500/50 active:scale-95'
            }
            ${!code ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied!</span>
            </>
          ) : copyError ? (
            <>
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Failed</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Content */}
      <Highlight theme={customTheme} code={code?.trim() || ''} language={language}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre 
            className={`${className} p-5 overflow-x-auto`} 
            style={{ 
              ...style, 
              margin: 0,
              background: 'transparent',
            }}
          >
            {tokens.map((line, i) => {
              const lineNum = i + 1;
              const isHighlighted = highlightLines.includes(lineNum);
              const hasExplanation = explanations[lineNum];

              return (
                <div key={i} className="group">
                  <div 
                    {...getLineProps({ line })} 
                    className={`table-row transition-colors duration-150 ${
                      isHighlighted 
                        ? 'bg-amber-500/15 border-l-2 border-amber-400' 
                        : 'hover:bg-slate-800/30 border-l-2 border-transparent'
                    }`}
                  >
                    {/* Line Number */}
                    {showLineNumbers && (
                      <span className={`table-cell text-right pr-5 select-none w-14 text-[13px] font-medium ${
                        isHighlighted ? 'text-amber-400' : 'text-slate-500'
                      }`}>
                        {lineNum}
                      </span>
                    )}
                    
                    {/* Code Line */}
                    <span className="table-cell py-0.5">
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </span>
                  </div>
                  
                  {/* Explanation Box */}
                  {hasExplanation && (
                    <div className="ml-16 my-2 mr-4 p-3.5 bg-gradient-to-r from-blue-500/10 to-transparent border-l-2 border-blue-400 rounded-r-lg">
                      <div className="flex items-start gap-2.5">
                        <Info className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                        <div className="text-[13px] text-slate-300 leading-relaxed">
                          <span className="text-blue-400 font-semibold text-xs uppercase tracking-wider block mb-1">
                            Line {lineNum}
                          </span>
                          {explanations[lineNum]}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </pre>
        )}
      </Highlight>
    </div>
  );
};

export const Terminal = ({ commands }: { commands: { prompt?: string; command: string; output?: string }[] }) => {
  return (
    <div className="my-8 rounded-xl overflow-hidden border border-slate-700/50 bg-[#0f172a] shadow-2xl shadow-black/40">
      {/* Header */}
      <div className="flex items-center px-4 py-3 bg-slate-800/80 border-b border-slate-700/50 backdrop-blur-sm">
        <div className="flex gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500 shadow-lg shadow-red-500/20" />
          <div className="w-3.5 h-3.5 rounded-full bg-amber-500 shadow-lg shadow-amber-500/20" />
          <div className="w-3.5 h-3.5 rounded-full bg-green-500 shadow-lg shadow-green-500/20" />
        </div>
        <span className="ml-4 text-sm font-medium text-slate-400">Terminal</span>
      </div>
      
      {/* Terminal Content */}
      <div className="p-5 font-mono text-[15px] leading-relaxed">
        {commands.map((cmd, index) => (
          <div key={index} className="mb-4 last:mb-0">
            {/* Command Line */}
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="text-green-400 font-bold select-none">➜</span>
              <span className="text-cyan-400 font-medium">{cmd.prompt || '~'}</span>
              <span className="text-slate-200">{cmd.command}</span>
            </div>
            
            {/* Output */}
            {cmd.output && (
              <div className="text-slate-400 whitespace-pre-wrap pl-6 border-l-2 border-slate-700/50 ml-1.5">
                {cmd.output}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CodeBlock;
