"use client";

import React, { useState, useEffect } from 'react';
import { formatJson, minifyJson, syntaxHighlight } from '@/utils/jsonUtils';

export default function JsonFormatter() {
  const [input, setInput] = useState<string>('{\n  "hello": "world",\n  "status": true,\n  "count": 42\n}');
  const [output, setOutput] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    handleFormat(input);
  }, []);

  const handleFormat = (val: string) => {
    if (!val.trim()) {
      setOutput('');
      setError(null);
      return;
    }
    const { result, error } = formatJson(val);
    setOutput(result);
    setError(error);
  };

  const handleMinify = () => {
    if (!input.trim()) return;
    const { result, error } = minifyJson(input);
    setOutput(result);
    setError(error);
    if (!error) setInput(result); // optionally update input too
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setError(null);
  };

  const handleCopy = () => {
    if (!output || error) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setInput(val);
    handleFormat(val);
  };

  const handleFormatClick = () => {
    handleFormat(input);
    if (!error && output) setInput(output);
  };

  return (
    <div className="flex flex-col h-full flex-1 gap-4 p-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-lg bg-surface border border-border shadow-sm">
        <div className="flex items-center gap-2">
          <button 
            onClick={handleFormatClick}
            className="px-4 py-2 text-sm font-medium rounded-md bg-primary text-white hover:bg-primary-hover transition-colors shadow-sm"
          >
            Format
          </button>
          <button 
            onClick={handleMinify}
            className="px-4 py-2 text-sm font-medium rounded-md bg-surface-hover text-foreground hover:bg-border transition-colors border border-border shadow-sm"
          >
            Minify
          </button>
          <button 
            onClick={handleClear}
            className="px-4 py-2 text-sm font-medium rounded-md text-red-400 hover:bg-red-400/10 transition-colors border border-transparent hover:border-red-400/20"
          >
            Clear
          </button>
        </div>
        <div className="flex items-center gap-2">
          {error && <span className="text-sm text-red-400 font-medium px-2 py-1 bg-red-400/10 rounded">{error}</span>}
          <button 
            onClick={handleCopy}
            disabled={!output || !!error}
            className="px-4 py-2 text-sm font-medium rounded-md bg-surface-hover text-foreground hover:bg-border transition-colors border border-border disabled:opacity-50 disabled:cursor-not-allowed shadow-sm flex items-center gap-2"
          >
            {copied ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Copied!
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                Copy Output
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex flex-col md:flex-row flex-1 gap-6 min-h-[500px]">
        {/* Input */}
        <div className="flex-1 flex flex-col rounded-lg border border-border bg-surface overflow-hidden shadow-sm focus-within:ring-1 focus-within:ring-primary transition-shadow">
          <div className="px-4 py-2 border-b border-border bg-surface-hover/50 text-xs font-semibold text-foreground/70 uppercase tracking-wider">
            Input JSON
          </div>
          <textarea
            className="flex-1 w-full p-4 bg-transparent text-foreground font-mono text-sm resize-none outline-none focus:ring-0"
            value={input}
            onChange={handleChange}
            placeholder="Paste your JSON here..."
            spellCheck="false"
          />
        </div>

        {/* Output */}
        <div className="flex-1 flex flex-col rounded-lg border border-border bg-[#0f111a] overflow-hidden shadow-sm relative">
          <div className="px-4 py-2 border-b border-border bg-surface-hover/50 text-xs font-semibold text-foreground/70 uppercase tracking-wider flex justify-between items-center">
            <span>Formatted Output</span>
          </div>
          <div className="flex-1 p-4 overflow-auto">
            {error ? (
              <div className="text-red-400 font-mono text-sm whitespace-pre-wrap">
                {error}
              </div>
            ) : (
              <pre 
                className="font-mono text-sm whitespace-pre-wrap break-words outline-none"
                dangerouslySetInnerHTML={{ __html: syntaxHighlight(output) }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
