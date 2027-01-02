/**
 * Written in 2026 by The OhMyOpenSource! Authors
 *
 * To the extent possible under law, the authors have dedicated all copyright
 * and related and neighboring rights to this file to the public domain
 * worldwide. This file is distributed without any warranty. See
 * https://creativecommons.org/publicdomain/zero/1.0/.
 *
 * SPDX-License-Identifier: CC0-1.0
 */

/**
 * @file samples.mjs
 * @description Data of the application in the examples of the pages. An example
 * names it, such as `value={uploads}`, and the picture shows it.
 */

/** Files of a FileUpload, one for each state of an upload. */
export const uploads = [
  {
    file: { name: 'Notes.pdf', size: 1_840_000, type: 'application/pdf' },
    status: 'done',
  },
  {
    file: { name: 'Blackboard.jpg', size: 3_200_000, type: 'image/jpeg' },
    status: 'uploading',
    progress: 64,
  },
  {
    file: { name: 'Exercises.pdf', size: 420_000, type: 'application/pdf' },
    status: 'error',
    error: 'The server did not answer: try again',
  },
];

/**
 * Toasts as the container gives them to its items: one of each kind, and one
 * with a title and an action. Their time does not pass.
 */
export const toasts = [
  { variant: 'success', message: 'Your study plan is saved' },
  { variant: 'error', message: 'The server did not answer' },
  { variant: 'warning', message: 'The enrollment closes tomorrow' },
  { variant: 'info', message: 'The room of the lesson has changed' },
  { variant: 'neutral', message: 'You are in the group again' },
  {
    variant: 'error',
    title: 'Notes.pdf is not uploaded',
    message: 'The connection went down at 64%.',
    action: { label: 'Try again', onClick: () => {} },
  },
].map((toast, index) => ({
  ...toast,
  id: `toast-${index}`,
  duration: 4000,
  position: 'top-right',
  dismissible: true,
  paused: true,
  leaving: false,
}));

/** Exams of a student, as the rows of a table. */
export const exams = [
  ['Algorithms', 'Anna Ricci', 9, 'Open'],
  ['Databases', 'Marco Conti', 6, 'Full'],
  ['Operating systems', 'Sara Greco', 9, 'Open'],
  ['Software engineering', 'Paolo Ferri', 12, 'Open'],
  ['Statistics', 'Elena Marini', 6, 'Full'],
  ['Web development', 'Marco Conti', 6, 'Open'],
].map(([name, professor, credits, status], index) => ({
  id: index + 1,
  name,
  professor,
  credits,
  status,
}));

/** Students of a course, many more than the ones that fit in a list. */
export const students = Array.from({ length: 1000 }, (_, index) => ({
  id: index + 1,
  name: ['Giulia Serra', 'Andrea Longo', 'Chiara Fontana', 'Davide Gallo'][
    index % 4
  ],
}));
