'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { trackEvent } from '@/lib/analytics';
import { submitLead, LEAD_ERROR } from '@/lib/submitLead';

const WHO = ['Company / Industry', 'Startup', 'R&D Lab / Institute', 'College / University', 'NGO / Trust / Foundation', 'CSR Team', 'Individual / Inventor', 'Student (MS / masters abroad)', 'Study-abroad consultant', 'Other'];
const SERVICES = [
  'Rapid Prototype',
  'Fast / Instant Prototype',
  'PCB Design & Assembly',
  'IoT Product Development',
  'Industrial Automation',
  'Robotics Development',
  'Drone Development',
  'End-to-end Prototype',
  'College Workshop',
  'Technical Seminar / Guest Lecture',
  'Corporate Training / Tech Talk',
  'Faculty Development Programme',
  'CSR Project',
  'MS Abroad Profile Project',
  'Research Paper Mentorship',
  'Consultant Partnership',
  'Other',
];

interface Props {
  /** Pre-selected service for the page the form sits on. */
  defaultService: string;
  sourcePage: string;
}

export default function IndustrialEnquiryForm({ defaultService, sourcePage }: Props) {
  const [f, setF] = useState({ name: '', phone: '', email: '', userType: '', branch: defaultService, college: '', message: '', deadline: '', honeypot: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState('');

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (f.honeypot) return;
    const errs: Record<string, string> = {};
    if (!f.name.trim()) errs.name = 'Required';
    if (f.phone.replace(/\D/g, '').length < 10) errs.phone = 'Enter a valid phone / WhatsApp number';
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errs.email = 'Enter a valid email';
    if (!f.userType) errs.userType = 'Required';
    if (!f.message.trim()) errs.message = 'Tell us a little about what you want built';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setServerError('');
    setLoading(true);
    const ok = await submitLead('/api/contact', { ...f, sourcePage });
    setLoading(false);
    if (!ok) { setServerError(LEAD_ERROR); return; }
    setDone(true);
    trackEvent('industrial_form_submit', { page: sourcePage, service: f.branch, userType: f.userType });
  };

  const ic = (k: string) => `input-base w-full px-4 py-3 text-sm ${errors[k] ? 'border-primary' : ''}`;

  if (done) {
    return (
      <div className="bg-card border border-primary/40 rounded p-8 text-center">
        <Icon name="CheckCircleIcon" size={36} className="text-primary mx-auto mb-3" />
        <p className="font-semibold text-foreground mb-2">Requirement received.</p>
        <p className="text-sm text-muted-foreground">An engineer will call or WhatsApp you within one working day. Need it faster? Call +91 95382 08573.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate aria-label="Industrial prototype enquiry form" className="bg-card border border-border rounded p-6">
      <input type="text" name="website" value={f.honeypot} onChange={set('honeypot')} className="hidden" tabIndex={-1} aria-hidden="true" autoComplete="off" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-1.5" htmlFor="ie-name">Your name *</label>
          <input id="ie-name" type="text" autoComplete="name" value={f.name} onChange={set('name')} className={ic('name')} />
          {errors.name && <p className="text-xs text-primary mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-1.5" htmlFor="ie-phone">Phone / WhatsApp *</label>
          <input id="ie-phone" type="tel" autoComplete="tel" inputMode="tel" value={f.phone} onChange={set('phone')} className={ic('phone')} />
          {errors.phone && <p className="text-xs text-primary mt-1">{errors.phone}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-1.5" htmlFor="ie-email">Work email</label>
          <input id="ie-email" type="email" autoComplete="email" value={f.email} onChange={set('email')} className={ic('email')} />
          {errors.email && <p className="text-xs text-primary mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-1.5" htmlFor="ie-company">Company / organisation</label>
          <input id="ie-company" type="text" autoComplete="organization" value={f.college} onChange={set('college')} className="input-base w-full px-4 py-3 text-sm" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-1.5" htmlFor="ie-who">You are *</label>
          <select id="ie-who" value={f.userType} onChange={set('userType')} className={`${ic('userType')} cursor-pointer`}>
            <option value="">Select…</option>
            {WHO.map((w) => <option key={w}>{w}</option>)}
          </select>
          {errors.userType && <p className="text-xs text-primary mt-1">{errors.userType}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-1.5" htmlFor="ie-service">What do you need?</label>
          <select id="ie-service" value={f.branch} onChange={set('branch')} className="input-base w-full px-4 py-3 text-sm cursor-pointer">
            {SERVICES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div className="mb-4">
        <label className="block text-xs font-medium text-muted-foreground mb-1.5" htmlFor="ie-msg">What should it do? *</label>
        <textarea id="ie-msg" rows={4} value={f.message} onChange={set('message')} placeholder="The problem, rough size, where it will run, how many units, and anything you already have (sketch, drawing, code, old prototype)." className={`${ic('message')} resize-none`} />
        {errors.message && <p className="text-xs text-primary mt-1">{errors.message}</p>}
      </div>
      <div className="mb-6">
        <label className="block text-xs font-medium text-muted-foreground mb-1.5" htmlFor="ie-date">When do you need the first working unit?</label>
        <input id="ie-date" type="date" value={f.deadline} onChange={set('deadline')} className="input-base w-full px-4 py-3 text-sm" />
      </div>
      {serverError && (
        <p className="text-sm text-primary mb-4">
          {serverError}{' '}
          <a href="https://wa.me/919538208573" target="_blank" rel="noopener noreferrer" className="underline">WhatsApp us instead</a>
        </p>
      )}
      <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60">
        {loading ? 'Sending…' : <><Icon name="PaperAirplaneIcon" size={16} />Send requirement — quote in 24 hours</>}
      </button>
      <p className="text-xs text-muted-foreground mt-3 text-center">NDA available before you share drawings. We reply within one working day.</p>
    </form>
  );
}
