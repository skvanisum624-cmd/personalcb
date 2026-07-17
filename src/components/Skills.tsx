




import React from 'react';
import { motion } from 'framer-motion';
import { Section } from './Section';
import { SKILLS } from '../data/portfolio';

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      eyebrow="What I Do"
      className="bg-[#F8FAFC] dark:bg-secondary">
      
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((skill, i) =>
        <motion.div
          key={skill.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, delay: i % 3 * 0.08 }}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
          
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-semibold text-secondary dark:text-white">
                {skill.name}
              </h3>
              <span className="text-sm font-semibold text-primary dark:text-accent">
                {skill.level}%
              </span>
            </div>
            <div
            className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
            role="progressbar"
            aria-valuenow={skill.level}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${skill.name} proficiency`}>
            
              <motion.div
              className="h-full rounded-full bg-primary dark:bg-accent"
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }} />
            
            </div>
          </motion.div>
        )}
      </div>
    </Section>);

}