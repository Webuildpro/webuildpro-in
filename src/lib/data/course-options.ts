/** Shared by every enquiry form. Kept separate from courses.ts so client bundles stay small. */
export const PROGRAMME_OPTIONS = ['Course only', 'Internship only', 'Internship + Course'] as const;

export const COURSE_OPTIONS = [
  'Embedded Systems',
  'IoT',
  'PCB Design',
  'Robotics & Arduino',
  'Full Stack Development',
  'Python & Machine Learning',
  'Not sure yet, advise me',
];

export const COURSE_MODES = ['Offline (Bangalore)', 'Online'] as const;

/** One readable string for the existing "track" column, so the Google Sheet needs no new columns. */
export function programmeTrack(programme: string, course: string, track: string) {
  const parts = [programme];
  if (programme !== 'Internship only' && course) parts.push(`Course: ${course}`);
  if (programme !== 'Course only' && track) parts.push(`Internship: ${track}`);
  return parts.join(' | ');
}
