


import React from 'react';
import { motion } from 'framer-motion';

export interface TimelineEntry {
  title: string;
  subtitle: string;
  description?: string;
  badge?: string;
}

interface TimelineProps {
  entries: TimelineEntry[];
}

export function Timeline({ entries }: TimelineProps) {
  return (
    <ol className="relative ml-3 border-l-2 border-slate-200 dark:border-slate-700">
      {entries.map((entry, i) =>
      <motion.li
        key={`${entry.title}-${i}`}
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45, delay: i * 0.08 }}
        className="mb-8 ml-6 last:mb-0">
        
          <span
          className="absolute -left-[9px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-primary dark:border-slate-900 dark:bg-accent"
          aria-hidden="true" />
        
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-secondary dark:text-white">
                {entry.title}
              </h3>
              {entry.badge &&
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-primary/20 dark:text-accent">
                  {entry.badge}
                </span>
            }
            </div>
            <p className="mt-1 text-sm font-medium text-primary dark:text-accent">
              {entry.subtitle}
            </p>
            {entry.description &&
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {entry.description}
              </p>
          }
          </div>
        </motion.li>
      )}
    </ol>);

}