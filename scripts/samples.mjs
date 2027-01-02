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
