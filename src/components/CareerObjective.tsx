




import React from 'react';
import { motion } from 'framer-motion';
import { TargetIcon } from 'lucide-react';
import { CAREER_OBJECTIVE } from '../data/portfolio';

export function CareerObjective() {
  return (
    <section id="career" className="bg-white py-16 sm:py-20 dark:bg-slate-900">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-primary p-8 text-center shadow-lg sm:p-12 dark:bg-primary/90">
          
          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-white">
            <TargetIcon className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            {CAREER_OBJECTIVE.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-blue-50">
            {CAREER_OBJECTIVE.description}
          </p>
        </motion.div>
      </div>
    </section>);

}