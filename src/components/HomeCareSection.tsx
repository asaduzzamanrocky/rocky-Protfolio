import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ClipboardList, ExternalLink, HeartHandshake, Smartphone, UserPlus } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { ThemeMode } from '../types';
import { AnalyticsService } from '../services/analyticsService';

interface HomeCareSectionProps {
  theme: ThemeMode;
}

// Care-sector projects shown in the showcase, in display order.
const HOME_CARE_PROJECT_IDS = [
  'alliance-home-health',
  'aabe-healthcare',
  'prestige-homecare',
  'alisam-care',
  'rahma-home-health',
  'nadeer-home-health',
  'moringa-care',
  'clear-view-living',
  'open-path-care',
  'nourish-care',
];

const careProjects = HOME_CARE_PROJECT_IDS
  .map((id) => PROJECTS.find((p) => p.id === id))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

const outcomes = [
  {
    title: 'More client inquiries',
    description: 'A simple care-needs form and click-to-call on every page, so families reach you instead of the next agency.',
    icon: HeartHandshake,
  },
  {
    title: 'More caregiver applications',
    description: 'A careers page with an application form that works on a phone, so you can keep hiring.',
    icon: UserPlus,
  },
  {
    title: 'Easy referrals',
    description: 'A dedicated referral page that case managers and discharge planners can use in under a minute.',
    icon: ClipboardList,
  },
  {
    title: 'Trust at first glance',
    description: 'Services explained in plain language, a calm modern design, and a fast, mobile-friendly site.',
    icon: Smartphone,
  },
];

const reviewMessage = encodeURIComponent(
  "Hi Rocky, I run a home care agency and I'd like a free review of our website."
);
const reviewLink = `https://wa.me/${PERSONAL_INFO.phoneRaw}?text=${reviewMessage}`;

export const HomeCareSection: React.FC<HomeCareSectionProps> = () => {
  return (
    <section id="home-care" className="py-16 sm:py-20 relative text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10 space-y-3"
        >
          <span className="font-mono text-xs font-bold text-[#00b95a] tracking-widest uppercase block">
            Home Care Websites
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            Websites that help home care agencies get{' '}
            <span className="text-[#00b95a]">more clients and caregivers</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            I've designed and built websites for {careProjects.length} care agencies in the US and Australia,
            covering home health, senior care, disability and community support. I know what families,
            caregivers and case managers look for when they land on your site.
          </p>
        </motion.div>

        {/* What the website does for the agency */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12">
          {outcomes.map(({ title, description, icon: Icon }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-2xl border border-white/10 bg-[#1e1e1e] p-5 hover:border-[#00b95a]/40 transition-colors"
            >
              <Icon className="w-6 h-6 text-[#00b95a] mb-3" />
              <h3 className="font-display font-bold text-base text-white mb-1.5">{title}</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>

        {/* Care agency websites I've built */}
        <div className="mb-10">
          <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-4">
            Care agency websites I've built
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {careProjects.map((project) => (
              <a
                key={project.id}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  AnalyticsService.trackEvent('project_click', `Home care showcase: ${project.title}`, {
                    projectId: project.id,
                    domain: project.domain,
                    category: project.category,
                  })
                }
                className="group rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 flex items-center justify-between gap-3 hover:border-[#00b95a]/40 hover:bg-white/[0.06] transition-all"
              >
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm text-white group-hover:text-[#00b95a] transition-colors truncate">
                    {project.title}
                  </p>
                  <p className="text-xs font-mono text-slate-500 truncate">{project.domain}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-[#00b95a] shrink-0 transition-colors" />
              </a>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-[#00b95a]/30 bg-gradient-to-br from-[#00b95a]/10 via-transparent to-transparent p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <div className="space-y-1.5">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
              Run a home care agency?
            </h3>
            <p className="text-sm text-slate-400 max-w-xl">
              Send me your website link and I'll record a free 5-minute video showing what's stopping families
              and caregivers from contacting you, and how to fix it.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={reviewLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => AnalyticsService.trackEvent('whatsapp_click', 'Home care free review')}
              className="px-6 py-3 rounded-full bg-[#00b95a] hover:bg-[#00984a] text-white text-xs font-bold tracking-wide uppercase flex items-center justify-center gap-2 shadow-lg shadow-[#00b95a]/30 transition-all"
            >
              <span>Get a free review</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold tracking-wide uppercase flex items-center justify-center gap-2 transition-all"
            >
              Email me instead
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
