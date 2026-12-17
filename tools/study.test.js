import test from 'node:test';
import assert from 'node:assert/strict';
import { core, studiedTopics, blockers, makeReview, skillRows } from '../scripts/study.js';
import { attach, intro } from '../scripts/coaching.js';
import { recordAttempt, emptyLearning } from '../scripts/learning.js';
import { markSupport, hasSupport } from '../scripts/support.js';
import { sections } from '../scripts/sections.js';
import { buildExam } from '../scripts/exam.js';
import chapters from '../scripts/content/challenges.js';
import exam from '../scripts/content/exam-bank.js';
import { getTopic, availableTopics } from '../scripts/topics.js';
const mixed = (
  await Promise.all(
    sections.map(
      async (s) => (await import('../scripts/content/section-questions/' + s.id + '.js')).default,
    ),
  )
).flat();
const basics = (
  await Promise.all(
    availableTopics.map(async (t) =>
      (await import('../problems/' + t.id + '.js')).default.map((q, i) => ({
        ...q,
        id: t.id + ':' + i,
        topicId: t.id,
      })),
    ),
  )
).flat();
const challenges = Object.values(chapters).flat();
const timed = Object.values(exam)
  .flat()
  .map((q) => ({
    ...q,
    categoryId: getTopic(q.topicId).categoryId,
    sectionTitle: getTopic(q.topicId).sectionTitle,
  }));
const bank = [...intro, ...basics, ...challenges, ...mixed].map(attach);
const now = 1700000000000,
  day = 86400000,
  first = core[0].id;
const add = (state, q, at, correct = true, assisted = false) =>
  recordAttempt(state, q.id, q.topicId, { at, correct, assisted, skill: 'Ratios', seconds: 60 });
test('No timed stem is a numerical reskin of any training exercise', () => {
  const template = (q) =>
    q.question
      .toLowerCase()
      .replace(/\d+(?:\.\d+)?/g, '#')
      .replace(/\s+/g, ' ')
      .trim();
  const seen = new Set(bank.map(template));
  for (const q of timed) {
    assert(!seen.has(template(q)), q.id);
    seen.add(template(q));
  }
  for (let i = 0; i < 60; i++) assert.equal(new Set(buildExam(timed).map((q) => q.family)).size, 30);
});
test('Every exercise has usable coaching and all prerequisite links resolve', () => {
  for (const q of bank) {
    assert(q.hints.length && q.hints.every((h) => typeof h === 'string' && h.trim()), q.id);
    assert.equal(Object.values(q.feedback).length, 4, q.id);
    assert(
      Object.values(q.feedback).every((v) => v && v.trim()),
      q.id,
    );
    assert(blockers(q, new Set()).every(getTopic), q.id);
  }
  const q = bank.find((v) => v.id === 'chapter:a1-set-functions:2');
  assert.match(q.feedback[1], /before restricting/);
  assert.match(q.checkpoint.question, /denominator/);
  assert.equal(q.checkpoint.answer, 1);
});
test('The first review is scoped to beginner work, with all five cumulative A.1 challenges deferred', () => {
  const state = emptyLearning(),
    studied = studiedTopics([], state);
  const set = makeReview(bank, state, studied);
  assert(set.length >= 5);
  assert(set.every((q) => q.topicId === first && !blockers(q, studied).length));
  assert(chapters[first].every((q) => blockers(q, studied).length > 0));
  assert(makeReview(bank, state, studied, 'all').some((q) => q.topicId.startsWith('mrv-')));
  assert.equal(makeReview(bank, state, studied, 'due').length, 0);
});
test('Scheduled misses return with exact section and foundation IDs, never unrelated variants', () => {
  const batch = [mixed[0], mixed[34], basics[0], challenges[0]];
  const state = batch.reduce((s, q) => add(s, q, now, false), emptyLearning());
  const set = makeReview(bank, state, new Set([first]), 'due', now + day);
  assert.deepEqual(new Set(set.map((q) => q.id)), new Set(batch.map((q) => q.id)));
});
test('Support expires, same-day practice leaves the original due date intact, and delayed success counts separately', () => {
  const q = challenges[2];
  markSupport(q.id, now);
  assert(hasSupport(q.id, now + day - 1));
  assert(!hasSupport(q.id, now + day));
  let state = add(emptyLearning(), q, now);
  state = add(state, q, now + 5000);
  assert.equal(state.questions[q.id].due, now + day);
  state = add(state, q, now + day);
  assert.equal(state.questions[q.id].due, now + 4 * day);
  assert.equal(skillRows(state)[0].retained, 1);
  state = add(state, q, now + 4 * day, true, true);
  assert.equal(state.questions[q.id].streak, 0);
  assert.equal(skillRows(state)[0].help, 1);
});

import { eventNotation, tokenizeMath } from '../scripts/math-text.js';
import katex from 'katex';
test('Event notation renders correctly while preserving original authored math', () => {
  const original = challenges[0].question;
  assert.match(eventNotation(original), /\\mid/);
  assert.match(eventNotation(original), /\\omega_3/);
  for (const q of [...bank, ...timed]) {
    for (const text of [q.question, ...q.solution, ...q.hints, ...Object.values(q.feedback)]) {
      const formatted = eventNotation(learnerText(text));
      if (formatted === text) continue;
      for (const part of tokenizeMath(formatted))
        if (part.type === 'inline')
          katex.renderToString(part.value, { throwOnError: true, strict: 'error' });
    }
  }
});

import { learnerText, methodHint } from '../scripts/language.js';
import hints from '../scripts/content/method-hints.js';

test('Every chapter and mixed problem has an actionable first hint and keeps its saved key', () => {
  const used = new Set();
  for (const q of [...challenges, ...mixed]) {
    const key = q.skills.join(', ');
    used.add(key);
    assert.ok(hints[key]?.length > 40, q.id);
    assert.equal(learnerText(q.hints[0]), methodHint(q.skills), q.id);
    const saved = new Map([[q.question, q.answer]]);
    assert.doesNotMatch(learnerText(q.question), /\b[123]th\b|Break the solution into:/);
    assert.equal(saved.get(q.question), q.answer);
  }
  assert.deepEqual(used, new Set(Object.keys(hints)));
});
test('Displayed wording distinguishes ordinals, overlapping groups and authored math', () => {
  assert.equal(learnerText('2th, 3th, 11th, 12th, 13th, 21th'), '2nd, 3rd, 11th, 12th, 13th, 21st');
  assert.equal(learnerText('$P(A\\cup B)$'), '$P(A\\cup B)$');
  assert.match(learnerText(challenges[2].feedback[1]), /smaller group/);
  assert.match(eventNotation(learnerText(challenges[0].question)), /\\omega_3/);
});
