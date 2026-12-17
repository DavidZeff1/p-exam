import { useState, useRef, useEffect } from 'preact/hooks';
import { Problem } from './PracticeProblems.jsx';
import { readPref, writePref, level, blockers, studiedTopics } from '../study.js';
import { useLearning } from '../use-learning.js';
import { useCompletedTopics } from '../progress.js';
import { getTopic } from '../topics.js';

function Watch({ id, done }) {
  const [seconds, tick] = useState(0),
    [paused, set] = useState(false);
  useEffect(() => {
    if (done || paused) return;
    const timer = setInterval(() => {
      if (!document.hidden) tick((n) => n + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [paused, done, id]);
  return (
    <button class="problem-action" disabled={done} onClick={() => set(!paused)}>
      {String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}{' '}
      {done ? '' : paused ? 'Resume' : 'Pause'}
    </button>
  );
}
export function Deck({ items, answerFor, save, offset = 0, hideTopic = false }) {
  const [completed] = useCompletedTopics(),
    learning = useLearning(),
    studied = studiedTopics(completed, learning);
  const key = 'deck-' + items[0].id;
  const [index, move] = useState(() => {
    const stored = readPref(key, -1);
    if (Number.isInteger(stored) && items[stored]) return stored;
    const ready = items.findIndex((q) => answerFor(q) === null && !blockers(q, studied).length);
    return ready >= 0
      ? ready
      : Math.max(
          0,
          items.findIndex((q) => answerFor(q) === null),
        );
  });
  const [list, setList] = useState(false),
    [watch, showWatch] = useState(false),
    [pad, showPad] = useState(false);
  const [flags, setFlags] = useState(() => readPref('flags', {})),
    [auto, setAuto] = useState(() => readPref('auto', false));
  const [focus, setFocus] = useState(false),
    anchor = useRef(null);
  const current = items[index],
    flagged = flags[current.id],
    checked = answerFor(current) !== null;
  function go(i) {
    if (!items[i]) return;
    move(i);
    writePref(key, i);
    setList(false);
    anchor.current.focus({ preventScroll: true });
    anchor.current.scrollIntoView({ block: 'start' });
  }
  const unanswered = items
    .map((_, i) => (i + index + 1) % items.length)
    .filter((i) => i !== index && answerFor(items[i]) === null);
  const next = unanswered.find((i) => hideTopic || !blockers(items[i], studied).length) ?? unanswered[0];
  const remaining = items.filter((q) => answerFor(q) === null).length;
  useEffect(() => {
    if (!focus) return;
    document.body.classList.add('studying');
    function exit(e) {
      if (e.key === 'Escape') setFocus(false);
    }
    document.addEventListener('keydown', exit);
    return () => {
      document.body.classList.remove('studying');
      document.removeEventListener('keydown', exit);
    };
  }, [focus]);
  function flag() {
    const updated = { ...flags, [current.id]: !flagged };
    setFlags(updated);
    writePref('flags', updated);
  }
  function display(q, i) {
    const needs = blockers(q, studied);
    return (
      <div key={q.id}>
        {!hideTopic && (
          <div class="route-note">
            <strong>{level(q, studied)}</strong>{' '}
            {needs.length > 0 && (
              <>
                {' '}
                · Review first{' '}
                {needs.map((id) => (
                  <a href={'#/' + id}>{getTopic(id)?.label} </a>
                ))}
              </>
            )}
          </div>
        )}
        <Problem
          problem={q}
          number={offset + i + 1}
          initialAnswer={answerFor(q)}
          hideTopic={hideTopic}
          active={!list}
          onAnswer={(answer) => {
            save(q, answer);
            if (auto && !list && answer === q.answer && next != null) go(next);
          }}
        />
      </div>
    );
  }
  return (
    <section
      class={'deck ' + (focus ? 'focused' : '')}
      ref={anchor}
      tabIndex={-1}
      aria-label="Practice questions"
    >
      <div class="row spread">
        <b>
          {list ? 'All questions' : 'Question ' + (index + 1) + ' of ' + items.length} ·{' '}
          {items.length - remaining} checked
        </b>
        <div class="row">
          <button class="problem-action" onClick={() => setList(!list)}>
            {list ? 'One at a time' : 'List view'}
          </button>
          <button class="problem-action" onClick={() => setFocus(!focus)}>
            {focus ? 'Exit focus' : 'Focus'}
          </button>
        </div>
      </div>
      <nav class="row dots" aria-label="Jump to a question">
        {items.map((q, i) => (
          <button
            aria-label={
              'Question ' +
              (offset + i + 1) +
              (flags[q.id] ? ', flagged' : '') +
              (answerFor(q) === null
                ? ', unanswered'
                : answerFor(q) === q.answer
                  ? ', correct'
                  : ', incorrect')
            }
            aria-current={i === index && !list ? 'step' : undefined}
            class={
              'problem-action ' + (answerFor(q) === null ? '' : answerFor(q) === q.answer ? 'right' : 'miss')
            }
            onClick={() => go(i)}
          >
            {offset + i + 1}
            {flags[q.id] ? ' ⚑' : ''}
            {answerFor(q) === null ? '' : answerFor(q) === q.answer ? ' ✓' : ' ×'}
          </button>
        ))}
      </nav>
      {!list && (
        <>
          <div class="row deck-tools">
            <button aria-pressed={!!flagged} onClick={flag}>
              {flagged ? '⚑ Flagged' : 'Flag'}
            </button>
            <button aria-pressed={pad} onClick={() => showPad(!pad)}>
              Scratchpad
            </button>
            <button aria-pressed={watch} onClick={() => showWatch(!watch)}>
              Timer
            </button>
            {watch && <Watch key={current.id} id={current.id} done={checked} />}
            <label>
              <input
                type="checkbox"
                checked={auto}
                onChange={() => {
                  setAuto(!auto);
                  writePref('auto', !auto);
                }}
              />{' '}
              Advance on correct
            </label>
          </div>
          {pad && (
            <textarea
              key={current.id}
              aria-label="Scratchpad"
              placeholder="Write what you know and what you need to find. Your notes stay on this device."
              defaultValue={readPref('pad-' + current.id, '')}
              onInput={(e) => writePref('pad-' + current.id, e.currentTarget.value)}
            />
          )}
        </>
      )}
      {list ? items.map(display) : display(current, index)}
      {!list && (
        <div class="row spread">
          <button class="problem-action" disabled={!index} onClick={() => go(index - 1)}>
            ← Previous
          </button>
          <small>A–E to select · Enter to check</small>
          <button
            class="problem-action"
            disabled={!items[index + 1] && next == null}
            onClick={() => go(items[index + 1] ? index + 1 : next)}
          >
            Next →
          </button>
        </div>
      )}
      {!remaining && (
        <p role="status">
          Set complete · {items.filter((q) => answerFor(q) === q.answer).length}/{items.length} correct.{' '}
          <a href="#/review">Review your mistakes →</a>
        </p>
      )}
    </section>
  );
}
