import React from 'react';

export default function Footer() {
  return (
    <footer className="py-6 px-6 text-center text-sm text-foreground/70 bg-surface border-t border-border shadow-inner mt-auto">
      <div className="flex flex-col items-center justify-center gap-1">
        <p>Built by <span className="font-semibold text-foreground">Divyansh Mishra</span></p>
        <a href="mailto:divyanshm.code@gmail.com" className="hover:text-primary transition-colors hover:underline">
          divyanshm.code@gmail.com
        </a>
      </div>
    </footer>
  );
}
