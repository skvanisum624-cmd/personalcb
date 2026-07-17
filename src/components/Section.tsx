

import React from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  id: string;
  title: string;
  eyebrow?: string;
  className?: string;
  children: React.ReactNode;
}

export function Section({ id, title, eyebrow, className = '', children }: SectionProps) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mb-10 text-center">
          
          {eyebrow &&
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary dark:text-accent">
              {eyebrow}
            </p>
          }
          <h2 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl dark:text-white">
            {title}
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-primary dark:bg-accent" />
        </motion.div>
        {children}
      </div>
    </section>);

}