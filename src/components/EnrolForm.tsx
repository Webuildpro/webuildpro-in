'use client';
import React, { useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import { submitLead, LEAD_ERROR } from '@/lib/submitLead';
import { COURSE_MODES, COURSE_OPTIONS, PROGRAMME_OPTIONS, programmeTrack } from '@/lib/data/course-options';

const TRACKS = ['Embedded Systems & IoT', 'Drone Technology', 'Robotics & Automation', 'AI / ML & Computer Vision', 'PCB Design', 'Not sure yet, advise me'];
const BRANCHES = ['CSE / ISE / AI-ML / BCA / MCA', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Other'];
const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Diploma', 'M.Tech', 'Graduated', 'Working Professional'];

const EMPTY = { name: '', phone: '', email: '', college: '', branch: '', year: '', track: '', note: '', website: '' };

/** Paid course enquiry. Posts to the existing internship endpoint and sheet. */
export default function EnrolForm({ course = '', page }: { course?: string; page: string }) {
  const [form, setForm] = useState({ ...EMPTY, programme: 'Course only', course, mode: COURSE_MODES[0] as string });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');

  const wantsInternship = form.programme !== 'Course only';
  const wantsCourse = form.programme !== 'Internship only';

  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { value } = e.target;
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.website) return;
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!/^[6-9]\d{9}$/.test(form.phone)) errs.phone = 'Enter a valid 10-digit Indian mobile number';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address';
    if (!form.college.trim()) errs.college = 'Required';
    if (!form.branch) errs.branch = 'Required';
    if (!form.year) errs.year = 'Required';
    if (wantsCourse && !form.course) errs.course = 'Required';
    if (wantsInternship && !form.track) errs.track = 'Required';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus('sending');
    const ok = await submitLead('/api/internship', {
      name: form.name,
      phone: form.phone,
      email: form.email,
      college: form.college,
      branch: form.branch,
      year: form.year,
      track: programmeTrack(form.programme, form.course, form.track),
      duration: wantsInternship ? 'Flexible' : 'Course batch',
      startDate: '',
      mode: form.mode,
      motivation: form.note,
      source: page,
      honeypot: form.website,
    });
    setStatus(ok ? 'done' : 'failed');
    if (ok) trackEvent('course_form_submit', { page, programme: form.programme, course: form.course });
  };

  const cls = (f: string) => `input-base w-full px-4 py-3 text-sm ${errors[f] ? 'border-primary' : ''}`;
  const label = 'block text-xs font-medium text-muted-foreground mb-1.5';
  const err = (f: string) => errors[f] && <p className="text-xs text-primary mt-1" role="alert">{errors[f]}</p>;

  const input = (f: 'name' | 'phone' | 'email' | 'college', text: string, type: string, autoComplete?: string) => (
    <div>
      <label className={label} htmlFor={`e-${f}`}>{text} *</label>
      <input id={`e-${f}`} type={type} value={form[f]} onChange={set(f)} className={cls(f)} autoComplete={autoComplete} maxLength={f === 'phone' ? 10 : undefined} />
      {err(f)}
    </div>
  );
  const select = (f: 'programme' | 'course' | 'track' | 'branch' | 'year' | 'mode', text: string, options: readonly string[], placeholder = true) => (
    <div>
      <label className={label} htmlFor={`e-${f}`}>{text} *</label>
      <select id={`e-${f}`} value={form[f]} onChange={set(f)} className={`${cls(f)} cursor-pointer`}>
        {placeholder && <option value="">Select…</option>}
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {err(f)}
    </div>
  );

  if (status === 'done') {
    return (
      <div className="text-center py-8" role="status">
        <h3 className="font-bold text-foreground text-lg mb-2">Enquiry received.</h3>
        <p className="text-muted-foreground text-sm mb-6">We will confirm the batch, timing and final fee within 24 hours, usually on WhatsApp.</p>
        <a href="https://wa.me/919538208573" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex px-6 py-3 text-sm font-semibold">Message us on WhatsApp</a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate aria-label="Course enquiry form" className="space-y-4">
      <input type="text" name="website" value={form.website} onChange={set('website')} className="hidden" tabIndex={-1} aria-hidden="true" autoComplete="off" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {select('programme', 'I want to join', PROGRAMME_OPTIONS, false)}
        {select('mode', 'Mode', COURSE_MODES, false)}
        {wantsCourse && select('course', 'Course', COURSE_OPTIONS)}
        {wantsInternship && select('track', 'Internship track', TRACKS)}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {input('name', 'Full name', 'text', 'name')}
        {input('phone', 'Phone / WhatsApp', 'tel', 'tel-national')}
        {input('email', 'Email', 'email', 'email')}
        {input('college', 'College or company', 'text')}
        {select('branch', 'Branch', BRANCHES)}
        {select('year', 'Year of study', YEARS)}
      </div>
      <div>
        <label className={label} htmlFor="e-note">What do you want to learn or build? (optional)</label>
        <textarea id="e-note" rows={3} value={form.note} onChange={set('note')} className="input-base w-full px-4 py-3 text-sm resize-none" />
      </div>
      {status === 'failed' && (
        <p className="text-sm text-primary" role="alert">
          {LEAD_ERROR} <a href="https://wa.me/919538208573" target="_blank" rel="noopener noreferrer" className="underline">WhatsApp us instead</a>
        </p>
      )}
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full py-3.5 text-sm font-semibold disabled:opacity-60">
        {status === 'sending' ? 'Sending…' : 'Get batch dates and final fee'}
      </button>
      <p className="text-xs text-muted-foreground text-center">All courses and internships are paid programmes. You see the full fee before you pay.</p>
    </form>
  );
}
