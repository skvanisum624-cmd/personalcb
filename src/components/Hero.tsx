

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, MailIcon } from 'lucide-react';
import { HERO } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#F8FAFC] pt-28 pb-16 sm:pt-32 sm:pb-24 dark:bg-secondary">
      
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}>
          
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mb-4 inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary dark:bg-primary/20 dark:text-accent">
            
            Available for IT opportunities
          </motion.span>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-secondary sm:text-5xl dark:text-white">
            {HERO.title}
          </h1>
          <p className="mt-4 text-base font-semibold text-primary sm:text-lg dark:text-accent">
            {HERO.subtitle}
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {HERO.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-secondary">
              
              About Me
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-accent dark:hover:text-accent dark:focus-visible:ring-offset-secondary">
              
              <MailIcon className="h-4 w-4" aria-hidden="true" />
              Contact
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="flex justify-center md:justify-end">
          
          <div className="relative">
            <div
              className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-3xl bg-primary/10 dark:bg-primary/20"
              aria-hidden="true" />
            
            <img
              src={HERO.avatar}
              alt="Portrait of Ms. Saravani Kalaivani"
              className="h-64 w-64 rounded-3xl border-4 border-white object-cover shadow-xl sm:h-80 sm:w-80 dark:border-slate-800"
              loading="eager" />
            
          </div>
        </motion.div>
      </div>
    </section>);

}