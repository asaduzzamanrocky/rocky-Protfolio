import React, { useEffect, useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { AnalyticsService } from '../services/analyticsService';
import { RevealText, FadeUp } from './Reveal';
import { ArrowUpRight, MessageCircle, MapPin } from 'lucide-react';
import { Floater, SpinBadge, Cube, Sphere, Plus } from './Floaters';
import { ParticleWave } from './ParticleWave';

const SERVICES = ['Build a website', 'Fix a website', 'Redesign a website', 'Improve a website', 'Custom development'];

export function ContactSection() {
  const [name, setName] = useState('');
  const [service, setService] = useState(SERVICES[0]);
  const [submitError, setSubmitError] = useState('');
  const [state, handleSubmit] = useForm('mdeodpqe', {
    data: { _subject: () => `New portfolio lead from ${name} (${service})` },
  });

  useEffect(() => {
    if (state.succeeded) {
      AnalyticsService.trackEvent('contact_submit', 'Contact form sent', { service });
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 }, colors: ['#00b95a', '#2ee381', '#f2f1ec'] });
      }
    }
    const errors = state.errors?.getFormErrors();
    if (errors?.length) {
      AnalyticsService.trackEvent('contact_submit', 'Contact form failed');
      setSubmitError(errors.map((e) => e.message).join(' '));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.succeeded, state.errors]);

  return (
    <section id="contact" className="section has-floaters">
      <ParticleWave />
      <Floater pos={{ top: '8%', left: '40%' }} depth={0.9} className="muted desk"><Cube size={78} /></Floater>
      <Floater pos={{ bottom: '14%', left: '46%' }} depth={1.3} className="desk"><Sphere size={52} /></Floater>
      <Floater pos={{ top: '4%', right: '6%' }} depth={0.6} className="soft desk"><Plus size={24} /></Floater>
      <div className="wrap contact-grid">
        <div>
          <FadeUp>
            <span className="label">Contact</span>
          </FadeUp>
          <RevealText className="display contact-heading" lines={['Have a', 'website', 'problem?']} />
          <FadeUp delay={0.15}>
            <p className="lead" style={{ marginTop: '2rem' }}>
              New website, redesign, a fix or an improvement: tell me what’s going on and we’ll find the right
              solution.
            </p>
          </FadeUp>
          <FadeUp delay={0.25}>
            <div className="contact-cta-row">
              <a className="email-link" href={`mailto:${PERSONAL_INFO.email}`}>
                {PERSONAL_INFO.email}
                <span className="arrow" aria-hidden="true">↗</span>
              </a>
              <SpinBadge text="Start a project • Start a project • " icon={ArrowUpRight} href={`mailto:${PERSONAL_INFO.email}`} />
            </div>
            <div className="contact-lines">
              <a
                href={PERSONAL_INFO.links.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => AnalyticsService.trackEvent('whatsapp_click', 'Contact section')}
              >
                <span className="inline-icon"><MessageCircle size={18} /> WhatsApp: {PERSONAL_INFO.phone}</span>
              </a>
              <span className="inline-icon"><MapPin size={18} /> Based in {PERSONAL_INFO.location}, working with US, UK and Australian time zones.</span>
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.1}>
          {state.succeeded ? (
            <div className="form form-done" role="status">
              <h3 className="display">Message sent.</h3>
              <p className="muted" style={{ margin: 0 }}>
                Thanks, {name || 'there'}. I’ll reply to your email soon. For anything urgent, message me on WhatsApp.
              </p>
            </div>
          ) : (
            <form className="form" onSubmit={(e) => { setSubmitError(''); void handleSubmit(e); }} noValidate={false}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="cf-name">Your name</label>
                  <input
                    id="cf-name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Sarah Jenkins"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="cf-email">Email</label>
                  <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="sarah@company.com" />
                  <ValidationError field="email" prefix="Email" errors={state.errors} className="form-error" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="cf-service">What do you need?</label>
                <select id="cf-service" name="service" value={service} onChange={(e) => setService(e.target.value)}>
                  {SERVICES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="cf-message">About the project</label>
                <textarea
                  id="cf-message"
                  name="message"
                  required
                  placeholder="Your current site (if any), what you want to change, and your timeline."
                />
                <ValidationError field="message" prefix="Message" errors={state.errors} className="form-error" />
              </div>
              {submitError && <p className="form-error" role="alert">{submitError}</p>}
              <button type="submit" className="btn btn-primary" disabled={state.submitting}>
                {state.submitting ? 'Sending…' : 'Send message'}
              </button>
              <p className="form-note">I reply personally to every message.</p>
            </form>
          )}
        </FadeUp>
      </div>
    </section>
  );
}
