import React from 'react';

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-surface border-b border-border shadow-sm">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold text-xl">
          {'{ }'}
        </div>
        <h1 className="text-xl font-semibold tracking-tight">JSON Formatter</h1>
      </div>
      <div>
        <a 
          href="https://digitalheroesco.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-white shadow hover:bg-primary-hover h-9 px-4 py-2"
        >
          Built for Digital Heroes
        </a>
      </div>
    </header>
  );
}
