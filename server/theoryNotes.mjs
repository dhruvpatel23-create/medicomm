import { readFileSync } from 'node:fs';
import { notesBySubject, pharmacologyClassificationCharts } from '../src/data/theoryNotes/index.js';
import { THEORY_NOTE_SAMPLE_LIMIT } from '../src/data/theoryNoteAccess.js';

const topics = JSON.parse(readFileSync(new URL('../src/data/theoryNotesTopics.json', import.meta.url), 'utf8').replace(/^\uFEFF/, ''));
const subjects = new Map();
const freeImages = new Set();
const noteImages = new Set();

// Use the directory's original order. Outlines and search results never take a trial slot.
for (const [id, rows] of Object.entries(topics)) {
  const published = new Map();
  subjects.set(id, published);
  for (const { title } of rows) {
    const note = notesBySubject[id]?.get(title);
    if (!note || published.has(title)) continue;
    const sample = published.size < THEORY_NOTE_SAMPLE_LIMIT;
    published.set(title, { note, sample });
    for (const section of note.sections) {
      for (const block of section.blocks) {
        if (!block.image) continue;
        noteImages.add(block.image);
        if (sample) freeImages.add(block.image);
      }
    }
  }
}

export function theoryNoteImageAccess(asset) {
  if (freeImages.has(asset)) return 'free';
  return noteImages.has(asset) ? 'subscriber' : 'missing';
}

export function theoryNotesResponse(params, subscribed) {
  const subjectId = params.get('subjectId');
  const published = subjects.get(subjectId);
  if (!published) return { status: 404, body: { message: 'Subject not found.' } };
  if (!params.has('title')) {
    const notes = Array.from(published, ([title, entry]) => ({ title, locked: !subscribed && !entry.sample }));
    return { status: 200, body: { notes } };
  }

  const title = params.get('title');
  const entry = published.get(title);
  if (!entry) return { status: 404, body: { message: 'Note not found.' } };
  if (!subscribed && !entry.sample) return { status: 403, body: { message: 'Subscribe to unlock this Theory Note.' } };
  const charts = subjectId === 'pharmacology' ? pharmacologyClassificationCharts[title] : undefined;
  return { status: 200, body: { note: entry.note, charts } };
}
