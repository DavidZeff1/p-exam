import { makeReview, studiedTopics, skillRows } from '../scripts/study.js';
import { sections } from '../scripts/sections.js';
import { Skills } from '../scripts/components/Plan.jsx';
import { useEffect, useState } from 'preact/hooks';
import { availableTopics, getTopic } from '../scripts/topics.js';
import { loadProblems, loadSectionProblems } from '../scripts/problems.js';

import { summarizeLearning, currentLearning } from '../scripts/learning.js';
import { markSupport } from '../scripts/support.js';
import { useLearning } from '../scripts/use-learning.js';
import { Problem } from '../scripts/components/PracticeProblems.jsx';
import { DifficultyBadge } from '../scripts/components/DifficultyBadge.jsx';
import { RichText } from '../scripts/components/RichText.jsx';
import teaching from '../scripts/content/teaching.js';
const SESSION_KEY = 'exam-p-review-session-v1';
function readSession() {
  try {
    const v = JSON.parse(localStorage.getItem(SESSION_KEY));
    return v?.version === 1 &&
      Array.isArray(v.questions) &&
      v.questions.length > 0 &&
      v.questions.length <= 8 &&
      v.questions.every(
        (q) =>
          getTopic(q.topicId) &&
          typeof q.id === 'string' &&
          typeof q.question === 'string' &&
          q.choices?.length === 5 &&
          q.choices.every((c) => typeof c === 'string') &&
          Number.isInteger(q.answer) &&
          q.answer >= 0 &&
          q.answer < 5 &&
          Array.isArray(q.solution) &&
          q.solution.every((s) => typeof s === 'string'),
      ) &&
      Array.isArray(v.answers) &&
      v.answers.length === v.questions.length &&
      v.answers.every((a) => a === null || (Number.isInteger(a) && a >= 0 && a < 5)) &&
      Number.isInteger(v.position) &&
      v.position >= 0 &&
      v.position < v.questions.length
      ? v
      : null;
  } catch {
    return null;
  }
}
export function Review({ completedTopics }) {
  const [scope, setScope] = useState('studied');
  const learning = useLearning(),
    stats = summarizeLearning(learning);
  const [bank, setBank] = useState([]),
    [error, setError] = useState(false),
    [session, setSession] = useState(readSession);
  const [filter, setFilter] = useState('needs-review');
  const studied = studiedTopics(completedTopics, learning);
  useEffect(() => {
    let cancelled = false;
    Promise.all([
      ...availableTopics.map((t) => loadProblems(t.id)),
      ...sections.map((s) => loadSectionProblems(s.id)),
    ]).then(
      (groups) => {
        if (!cancelled) setBank(groups.flat());
      },
      () => {
        if (!cancelled) setError(true);
      },
    );
    return () => {
      cancelled = true;
    };
  }, []);
  function persist(next) {
    setSession(next);
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    } catch {
      /* Session works in memory. */
    }
  }
  function start() {
    const state = currentLearning();
    const selected = makeReview(bank, state, studied, scope);
    if (selected.length)
      persist({ version: 1, questions: selected, answers: selected.map(() => null), position: 0 });
  }
  const entries = Object.entries(learning.questions);
  const due = entries.filter(([, q]) => q.due <= Date.now()).length;
  const weak = availableTopics
    .filter((t) => !t.enrichment)
    .map((t) => {
      const records = entries.filter(([, q]) => q.topicId === t.id);
      const recentMisses = records.filter(
        ([, q]) => !q.attempts.at(-1)?.correct || q.attempts.at(-1)?.assisted,
      ).length;
      return { ...t, records, recentMisses };
    })
    .filter((t) => t.recentMisses > 0)
    .sort((a, b) => b.recentMisses - a.recentMisses)
    .slice(0, 3);
  const mistakes = entries
    .filter(([, q]) => q.attempts.some((a) => !a.correct))
    .filter(([, q]) => filter === 'all' || !q.attempts.at(-1).correct || q.attempts.at(-1).assisted)
    .sort((a, b) => b[1].attempts.at(-1).at - a[1].attempts.at(-1).at);
  const completed = session?.answers.every((a) => a !== null);
  return (
    <>
      <h1 class="page-title">Review and retry</h1>
      <p class="page-subtitle">Practice across topics and revisit earlier mistakes</p>
      <p class="intro">
        Questions from different chapters appear together so you can practice choosing the right method.
        Start with the questions due for review and the ones you missed recently.
      </p>
      <dl class="learning-stats">
        <div>
          <dt>First attempts without help</dt>
          <dd>
            {stats.independent ? stats.independentCorrect + '/' + stats.independent + ' correct' : 'No attempts yet'}
          </dd>
        </div>
        <div>
          <dt>First attempts with help</dt>
          <dd>{stats.assisted}</dd>
        </div>
        <div>
          <dt>Mistakes you felt sure about</dt>
          <dd>{stats.highConfidenceMisses}</dd>
        </div>
        <div>
          <dt>Due for review</dt>
          <dd>{due}</dd>
        </div>
      </dl>
      <p>
        Opening a hint or solution counts as help. Your first result stays on record when you try again.
        {stats.questions > 0 && <> You took an average of {Math.round(stats.seconds / stats.questions)} seconds to check your first answer, including pauses.</>}
        These figures exclude answers saved before tracking began.
      </p>
      {weak.length > 0 && (
        <section class="next-review">
          <h2>Lessons to revisit</h2>
          <ul>
            {weak.map((t) => (
              <li key={t.id}>
                <a href={`#/${t.id}`}>{t.label}</a>
                <span>
                  {t.recentMisses === 1
                    ? 'Try one question again without help.'
                    : 'Try ' + t.recentMisses + ' questions again without help.'}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section class="mixed-review">
        <h2>Build a review set</h2>
        <label>
          Include{' '}
          <select value={scope} onChange={(e) => setScope(e.currentTarget.value)}>
            <option value="studied">Studied topics</option>
            <option value="due">Only due items ({due})</option>
            <option value="all">Full syllabus</option>
          </select>
        </label>
        <p>
          Up to eight questions per set. <a href="#/methods">Practice choosing a method →</a>
        </p>
        <p>
          Your first review is due in one day. A correct answer without help on or after the due date moves
          the next review to 3, 7, 14 and then 30 days later. If you miss a question or use help, it returns
          tomorrow. You can practice early, but that won’t extend the interval.
        </p>
        {error && (
          <p role="alert">
            The question bank could not load.{' '}
            <button class="problem-action" onClick={() => window.location.reload()}>
              Reload
            </button>
          </p>
        )}
        {!session && (
          <button
            class="problem-action primary-action"
            disabled={!bank.length || (scope === 'due' && !due)}
            onClick={start}
          >
            {bank.length ? 'Start review' : 'Loading question bank…'}
          </button>
        )}
        {session && (
          <>
            <div class="review-navigation">
              <p>
                {session.answers.filter((a) => a !== null).length}/{session.questions.length} checked ·
                current question {session.position + 1}
              </p>
              <div class="problem-actions">
                <button
                  class="problem-action"
                  disabled={session.position === 0}
                  onClick={() => persist({ ...session, position: session.position - 1 })}
                >
                  Previous question
                </button>
                <button
                  class="problem-action"
                  disabled={session.position === session.questions.length - 1}
                  onClick={() => persist({ ...session, position: session.position + 1 })}
                >
                  Next question
                </button>
              </div>
            </div>
            <Problem
              active
              key={session.questions[session.position].id}
              problem={session.questions[session.position]}
              number={session.position + 1}
              initialAnswer={session.answers[session.position]}
              hideTopic
              onAnswer={(answer) => {
                const answers = [...session.answers];
                answers[session.position] = answer;
                persist({ ...session, answers });
              }}
            />
            {completed && (
              <p role="status">
                Review complete · {session.questions.filter((q, i) => q.answer === session.answers[i]).length}
                /{session.questions.length} correct in this set. Your first attempts and hint use are recorded separately.
              </p>
            )}
            <details class="new-session">
              <summary>{completed ? 'Start another session' : 'Replace this review session'}</summary>
              <p>
                {completed
                  ? 'Choose more questions from your current review needs.'
                  : 'Starting a new session replaces this set. Your recorded attempts remain saved.'}
              </p>
              <button
                class="problem-action"
                disabled={!bank.length || (scope === 'due' && !due)}
                onClick={start}
              >
                Start new review
              </button>
            </details>
          </>
        )}
        <p class="understanding-note">
          This browser saves your progress when storage is available. Some questions return with new numbers.
          An immediate retry counts as practice with help. Wait 24 hours and try again from memory.
        </p>
      </section>
      <Skills rows={skillRows(learning)} />
      <section class="mistake-notebook">
        <h2>Your mistakes</h2>
        <label>
          Show
          <select value={filter} onChange={(e) => setFilter(e.currentTarget.value)}>
            <option value="needs-review">Questions to retry</option>
            <option value="all">All recorded mistakes</option>
          </select>
        </label>
        {!mistakes.length && (
          <p>
            {filter === 'all'
              ? 'When you miss a question, it will appear here with an explanation.'
              : 'You’ve reviewed the mistakes in this list. Try a mixed set to see what you remember.'}
          </p>
        )}
        {mistakes.map(([id, q]) => {
          const original = bank.find((p) => p.id === id);
          const last = q.attempts.at(-1),
            lastMiss = q.attempts.findLast((a) => !a.correct),
            topic = getTopic(q.topicId);
          const recovered = last.correct && !last.assisted;
          const source = lastMiss?.source ?? original;
          return (
            <article class="mistake-entry" key={id}>
              <h3>
                <a href={`#/${q.topicId}`}>{topic?.label ?? q.topicId}</a>
                {source && <DifficultyBadge problem={{ ...original, ...source, topicId: q.topicId }} />}
              </h3>
              {source && (
                <p>
                  <RichText text={source.question} />
                </p>
              )}
              {lastMiss?.source && (
                <p>
                  Your answer: <RichText text={source.selectedChoice} /> · Correct answer:{' '}
                  <RichText text={source.correctChoice} />
                </p>
              )}
              <p>
                Missed · {q.attempts.filter((a) => !a.correct).length} ·{' '}
                {recovered ? 'Solved without help on review' : 'Try again without help'} · review{' '}
                {new Date(q.due).toLocaleDateString()}
              </p>
              <p>
                <strong>What to check · </strong>
                <RichText
                  text={
                    lastMiss?.source?.feedback ||
                    original?.feedback?.[lastMiss.selected] ||
                    source?.solution?.[0] ||
                    teaching[q.topicId].trap
                  }
                />
              </p>
              {lastMiss?.confidence === 'high' && (
                <p>
                  You felt sure about this answer. Before you try again, explain why your method fits the question.
                </p>
              )}
              <details
                onToggle={(e) => {
                  if (e.currentTarget.open && source?.id) markSupport(source.id);
                }}
              >
                <summary>Show the key idea and worked solution</summary>

                {source?.solution && (
                  <ol>
                    {source.solution.map((step, index) => (
                      <li key={index}>
                        <RichText text={step} />
                      </li>
                    ))}
                  </ol>
                )}
              </details>
            </article>
          );
        })}
      </section>
    </>
  );
}
