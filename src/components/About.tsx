


import React from 'react';
import { motion } from 'framer-motion';
import { MapPinIcon, BriefcaseIcon, GraduationCapIcon } from 'lucide-react';
import { Section } from './Section';
import { ABOUT_PARAGRAPHS } from '../data/portfolio';

const HIGHLIGHTS = [
{ icon: MapPinIcon, label: 'Kaluthavalai, Batticaloa, Sri Lanka' },
{ icon: BriefcaseIcon, label: 'Development Officer' },
{ icon: GraduationCapIcon, label: 'Software Engineering Student' }];


export function About() {
  return (
    <Section id="about" title="About Me" eyebrow="Who I Am" className="bg-white dark:bg-slate-900">
      <div className="grid gap-10 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="space-y-4 md:col-span-2">
          
          {ABOUT_PARAGRAPHS.map((p, i) =>
          <p key={i} className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {p}
            </p>
          )}
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-3">
          
          {HIGHLIGHTS.map(({ icon: Icon, label }) =>
          <li
            key={label}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-800/50">
            
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20 dark:text-accent">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-secondary dark:text-slate-200">
                {label}
              </span>
            </li>
          )}
        </motion.ul>
      </div>
    </Section>);

}