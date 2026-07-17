




import React from 'react';
import { Section } from './Section';
import { Timeline, TimelineEntry } from './Timeline';
import { EXPERIENCE } from '../data/portfolio';

export function Experience() {
  const entries: TimelineEntry[] = EXPERIENCE.map((item) => ({
    title: item.position,
    subtitle: item.organization,
    description: item.description
  }));

  return (
    <Section
      id="experience"
      title="Professional Experience"
      eyebrow="My Journey"
      className="bg-white dark:bg-slate-900">
      
      <div className="mx-auto max-w-3xl">
        <Timeline entries={entries} />
      </div>
    </Section>);

}