import React, { useMemo, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { RevealText, FadeUp } from './Reveal';
import { AnalyticsService } from '../services/analyticsService';
import { Floater, Ring, Plus, Cube } from './Floaters';

const CATEGORY_LABEL: Record<Project['category'], string> = {
  healthcare: 'Healthcare',
  corporate: 'Corporate',
  ecommerce: 'E-commerce',
  uiux: 'UI/UX case study',
};

const FILTERS: { id: 'all' | Project['category']; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'uiux', label: 'UI/UX' },
];

const INITIAL = 8;

export function ProjectsSection() {
  const [filter, setFilter] = useState<'all' | Project['category']>('all');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );
  const visible = showAll ? filtered : filtered.slice(0, INITIAL);

  return (
    <section id="work" className="section has-floaters">
      <Floater pos={{ top: '3%', right: '34%' }} depth={1.1} className="desk"><Ring size={70} /></Floater>
      <Floater pos={{ top: '7%', left: '42%' }} depth={0.7} className="muted desk"><Plus size={22} /></Floater>
      <Floater pos={{ bottom: '6%', left: '2%' }} depth={0.9} className="muted desk"><Cube size={64} /></Floater>
      <div className="wrap">
        <div className="section-head">
          <div>
            <FadeUp>
              <span className="label">Selected work</span>
            </FadeUp>
            <RevealText className="display heading" lines={['Live sites', 'I’ve built.']} />
          </div>

          <div className="filters" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => {
              const count = f.id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === f.id).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  className="filter"
                  aria-pressed={filter === f.id}
                  onClick={() => {
                    setFilter(f.id);
                    setShowAll(false);
                  }}
                >
                  {f.label}
                  <sup>{count}</sup>
                </button>
              );
            })}
          </div>
        </div>

        <ul className="work-list">
          {visible.map((p, i) => (
            <FadeUp as="li" key={p.id} delay={Math.min(i, 6) * 0.04} y={16}>
              <a
                className="work-row"
                href={p.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => AnalyticsService.trackEvent('project_click', p.title, { category: p.category })}
              >
                <span>
                  <span className="display work-name">{p.title}</span>
                  <span className="work-domain">{p.domain}</span>
                </span>
                <span className="work-meta">
                  <b>{CATEGORY_LABEL[p.category]}</b>
                </span>
                <span className="work-meta">{p.technologies.slice(0, 3).join(', ')}</span>
                <span className="work-go">
                  {p.category === 'uiux' ? 'View on Behance' : 'Visit site'}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3.5 10.5 10.5 3.5M5 3.5h5.5V9" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </span>
              </a>
            </FadeUp>
          ))}
        </ul>

        {filtered.length > INITIAL && (
          <div className="work-more">
            <button type="button" className="btn btn-ghost" onClick={() => setShowAll((v) => !v)}>
              {showAll ? 'Show fewer projects' : `Show all ${filtered.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
