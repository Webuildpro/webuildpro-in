/** Real teaching and student-project media. Each course page shows the three items closest to its subject. */
export interface CourseMedia {
  file: string;
  /** Images have no video. */
  video?: { duration: string; sound?: boolean };
  title: string;
  text: string;
  alt: string;
}

export const MAIN_VIDEO = { file: 'hands-on-course-session-v2', poster: 'hands-on-course-session-poster', duration: 'PT33S' };

export const courseMedia = {
  led: {
    file: 'student-finger-controlled-led-demo',
    video: { duration: 'PT6S' },
    title: 'Image processing project: finger-controlled LED',
    text: 'The student changes LED brightness by moving his fingers. The laptop camera tracks them, and the code drives the hardware.',
    alt: 'Student controlling LED brightness with finger movements tracked by a laptop camera',
  },
  home: {
    file: 'student-iot-home-automation-demo',
    video: { duration: 'PT5S' },
    title: 'IoT home automation project',
    text: 'The student switches a light on and off from the app on his phone.',
    alt: 'Student turning an LED on and off from a phone app in an IoT home automation project with an LCD and sensor',
  },
  explain: {
    file: 'student-explaining-project-whiteboard',
    video: { duration: 'PT9S' },
    title: 'A student explains his own project',
    text: 'He takes us through the block diagram of his complete project on the whiteboard. That is the best preparation for a viva or interview.',
    alt: 'Student explaining the block diagram of his project on a whiteboard',
  },
  instructor: {
    file: 'instructor-real-time-system-demo',
    video: { duration: 'PT15S', sound: true },
    title: 'Instructor demo',
    text: 'Showing how a real-time system works before students build one. Press play for sound.',
    alt: 'WEBUILDPRO instructor demonstrating a real-time system with the hardware on the table',
  },
  circuit: {
    file: 'student-plant-monitoring-circuit',
    title: 'Circuit by an online student',
    text: 'After the lessons, the student designed this plant monitoring circuit on their own.',
    alt: 'Plant monitoring circuit built by an online student: Arduino Uno with soil moisture sensor, keypad, LCD, buzzer and motors',
  },
} satisfies Record<string, CourseMedia>;

export type MediaKey = keyof typeof courseMedia;

export const mediaFor: Record<string, MediaKey[]> = {
  hub: ['home', 'led', 'explain', 'instructor', 'circuit'],
  'embedded-systems-course-in-bangalore': ['home', 'explain', 'led'],
  'iot-course-in-bangalore': ['home', 'circuit', 'explain'],
  'pcb-design-course-in-bangalore': ['circuit', 'explain', 'home'],
  'robotics-arduino-course-in-bangalore': ['instructor', 'led', 'circuit'],
  'full-stack-development-course-in-bangalore': ['home', 'explain', 'instructor'],
  'python-machine-learning-course-in-bangalore': ['led', 'instructor', 'explain'],
};
