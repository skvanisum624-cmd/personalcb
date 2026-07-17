




import React from 'react';
import { ArrowUpIcon } from 'lucide-react';
import { NAV_LINKS, FOOTER_TEXT } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate-500 dark:text-slate-400">{FOOTER_TEXT}</p>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-4">
            {NAV_LINKS.map((link) =>
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-500 transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-slate-400 dark:hover:text-accent">
              
                {link.label}
              </a>
            )}
          </nav>
          <a
            href="#hero"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-primary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-slate-800 dark:text-slate-400 dark:hover:text-accent">
            
            <ArrowUpIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>);

}