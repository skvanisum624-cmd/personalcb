



import React from 'react';
import { Section } from './Section';
import { Timeline, TimelineEntry } from './Timeline';
import { EDUCATION } from '../data/portfolio';

export function Education() {
  const entries: TimelineEntry[] = EDUCATION.map((item) => ({
    title: item.institution,
    subtitle: item.program,
    badge: item.status
  }));

  return (
    <Section
      id="education"
      title="Education"
      eyebrow="My Learning"
      className="bg-[#F8FAFC] dark:bg-secondary">
      
      <div className="mx-auto max-w-3xl">
        <Timeline entries={entries} />
      </div>
    </Section>);

}