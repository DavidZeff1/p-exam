import { methodHint } from '../language.js';
import { markSupport } from '../support.js';
import { useState, useEffect, useMemo } from 'preact/hooks';
import { core, skillRows, readPref, writePref, blockers, studiedTopics } from '../study.js';
import { useLearning } from '../use-learning.js';
import { getTopic, navStructure } from '../topics.js';
import { loadProblems } from '../problems.js';
import { generateVariant } from '../variants.js';
import { shuffle } from '../exam.js';
import { methodDrills } from '../content/method-drills.js';
import teaching from '../content/teaching.js';
import { RichText } from './RichText.jsx';
import { ReasoningCheck } from './LessonOpening.jsx';

const percent = (x, n) => (n ? Math.round((100 * x) / n) + '%' : '—');
export function Dashboard({ completed }) {
  const state = useLearning(),
    rows = skillRows(state);
  const entries = Object.values(state.questions),
    due = entries.filter((e) => e.due <= Date.now()).length;
  const weak = entries.filter((e) => !e.attempts.at(-1).correct || e.attempts.at(-1).assisted).length;
  const next = core.find((t) => !completed.includes(t.id));
  const placement = next && readPref('diagnostic-' + next.id, null);
  const jump = placement?.score === 5 && next && core.indexOf(next) >= 6;
  const exam = readPref('exam-report', null);
  const steps = [
    ...(weak || due
      ? [
          [
            due
              ? 'Retry ' + due + (due === 1 ? ' question due for review' : ' questions due for review')
              : weak === 1
                ? 'Revisit your last difficult question'
                : 'Revisit ' + weak + ' difficult questions',
            '#/review',
            Math.min(8, due || weak) * 4,
          ],
        ]
      : []),
    ...(next
      ? [
          ...(!jump ? [[next.label, '#/' + next.id, 15]] : []),
          [
            jump ? 'Try ' + next.label + ' challenges' : 'Try the chapter questions',
            '#/' + next.id + '/questions',
            12,
          ],
        ]
      : [['Take a timed practice exam', '#/exam', 180]]),
    ['Practice choosing a method', '#/methods', 5],
  ];
  return (
    <section class="plan">
      <div class="row spread">
        <span>EXAM P · TODAY</span>
        <span>
          {completed.filter((id) => core.some((t) => t.id === id)).length} / 58 lessons marked complete
        </span>
      </div>
      <h1 class="page-title">
        {due
          ? 'Start with a review'
          : weak
            ? 'Try a difficult question again'
            : next
              ? 'Your next lesson'
              : 'Test your exam pace'}
      </h1>
      <a class="start" href={steps[0][1]}>
        {steps[0][0]} · ~{steps[0][2]} min →
      </a>
      <ol start={2}>
        {steps.slice(1).map(([title, url, time]) => (
          <li>
            <a href={url}>{title}</a> <small>~{time} min</small>
          </li>
        ))}
      </ol>
      <p>
        Times are estimates. Check off a lesson when you finish reading. To see how much you remember, try
        the questions again without help when they come up for review.
      </p>
      {exam && (
        <p>
          <b>Last practice exam · {exam.right}/30</b> · {exam.firstRight}/{exam.first} correct on new cases.{' '}
          {exam.flags} flagged. <a href="#/exam">Open exam review</a>
        </p>
      )}
      {rows.length > 0 && (
        <>
          <div class="scroll-table">
            <table>
              <thead>
                <tr>
                  <th>Area</th>
                  <th>Correct without help</th>
                  <th>Avg time</th>
                  <th>Correct on scheduled reviews</th>
                </tr>
              </thead>
              <tbody>
                {navStructure.map((cat) => {
                  const group = rows.filter((r) => getTopic(r.topicId)?.categoryId === cat.id);
                  const sum = (key) => group.reduce((s, r) => s + r[key], 0),
                    n = sum('n');
                  return (
                    <tr>
                      <th>{cat.title}</th>
                      <td>{percent(sum('right'), n)}</td>
                      <td>{n ? Math.round(sum('seconds') / n) + 's' : '—'}</td>
                      <td>{percent(sum('retained'), sum('delayed'))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Skills rows={rows} />
        </>
      )}
    </section>
  );
}
export function Skills({ rows }) {
  if (!rows.length) return null;
  return (
    <details>
      <summary>Skills to review first</summary>
      {rows.map((r) => (
        <p class="skill">
          <a href={'#/' + r.topicId}>{r.label}</a>{' '}
          <span>
            {r.n ? r.right + '/' + r.n + ' correct without help' : 'No attempts without help yet'} ·{' '}
            {r.help} with help ·{' '}
            {r.delayed
              ? r.retained + '/' + r.delayed + ' correct on review'
              : 'No scheduled reviews taken yet'}
          </span>
        </p>
      ))}
    </details>
  );
}
function pickCheck(q) {
  const order = shuffle(q.choices.map((_, i) => i));
  return { ...q, choices: order.map((i) => q.choices[i]), answer: order.indexOf(q.answer) };
}
export function Diagnostic({ id }) {
  const [items, setItems] = useState([]),
    [answers, record] = useState([]),
    [busy, set] = useState(false),
    [error, fail] = useState(false);
  const key = 'diagnostic-' + id,
    previous = readPref(key, null);
  async function begin() {
    set(true);
    fail(false);
    try {
      const bank = await loadProblems(id);
      const ready = bank.filter(
        (q) =>
          q.level !== 'challenge' &&
          !blockers(q, new Set(core.slice(0, core.findIndex((t) => t.id === id) + 1).map((t) => t.id)))
            .length,
      );
      const list = shuffle(ready).slice(0, 3);
      const seed = Math.floor(Math.random() * 1e6);
      for (let i = 0; list.length < 4 && i < 80; i++) {
        const v = generateVariant(id, seed + i);
        if (list.every((it) => it.question !== v.question)) list.push(v);
      }
      const qs = [pickCheck(teaching[id].check), ...list.map(pickCheck)];
      if (qs.length < 5) {
        const alternatives = shuffle(core.filter((t) => t.id !== id));
        for (const field of ['method', 'trap', 'setup']) {
          if (qs.length === 5) break;
          qs.push(
            pickCheck({
              question:
                teaching[id].scenario +
                (field === 'trap' ? ' What should you watch for?' : ' How would you start?'),
              choices: [
                teaching[id][field],
                ...alternatives.splice(0, 2).map((t) => teaching[t.id][field]),
              ],
              answer: 0,
              explanation: teaching[id].intuition,
            }),
          );
        }
      }
      record([]);
      setItems(qs);
    } catch {
      fail(true);
    } finally {
      set(false);
    }
  }
  const q = items[answers.length];
  const score = items.filter((v, i) => answers[i] === v.answer).length;
  const suggestion = (n) =>
    n === 5
      ? 'Try a chapter question without hints'
      : n >= 3
        ? 'Review your mistakes, then try a practice question'
        : 'Start with the lesson';
  function choose(i) {
    if (q.id) markSupport(q.id);
    if (answers.length + 1 === items.length)
      writePref(key, { score: score + Number(i === q.answer), total: items.length });
    record([...answers, i]);
  }
  return (
    <details class="diagnostic">
      <summary>
        Already familiar with this topic? Try five questions
        {previous ? ' · Last ' + previous.score + '/' + previous.total : ''}
      </summary>
      {!items.length && (
        <p>
          Answer without hints to decide where to start. This optional check won’t affect your practice
          scores.
        </p>
      )}
      {error && <p role="alert">Could not load the questions. Try again.</p>}
      {q ? (
        <div class="reasoning-check">
          <b>
            {answers.length + 1} of {items.length}
          </b>
          <p>
            <RichText text={q.question} />
          </p>
          <div class="micro-choices">
            {q.choices.map((c, i) => (
              <button class="problem-action" onClick={() => choose(i)}>
                <RichText text={c} />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          {items.length > 0 && (
            <>
              <strong>
                {score}/{items.length} · {suggestion(score)}
              </strong>
              {items.map(
                (it, i) =>
                  answers[i] !== it.answer && (
                    <div class="repair">
                      <p>
                        <RichText text={it.question} />
                      </p>
                      <p>
                        Correct answer · <RichText text={it.choices[it.answer]} />
                      </p>
                      {(it.solution ?? [it.explanation]).map((s) => (
                        <p>
                          <RichText text={s} />
                        </p>
                      ))}
                    </div>
                  ),
              )}
              {score === 5 ? (
                <a href={'#/' + id + '/questions'}>Go to challenges →</a>
              ) : (
                <button
                  class="problem-action"
                  onClick={(e) => {
                    e.currentTarget.closest('details').open = false;
                    document.querySelector(score >= 3 ? '#practice' : '.lesson-opening')?.scrollIntoView();
                  }}
                >
                  {suggestion(score)}
                </button>
              )}
            </>
          )}
          <button class="problem-action" disabled={busy} onClick={begin}>
            {busy ? 'Loading…' : items.length ? 'Check again' : 'Start check'}
          </button>
        </>
      )}
    </details>
  );
}

export function Methods({ completed }) {
  const state = useLearning(),
    [all, setAll] = useState(false),
    [version, more] = useState(0);
  const studied = studiedTopics(completed, state);
  const [cases, load] = useState([]);
  useEffect(() => {
    let live = true;
    import('../content/challenges.js')
      .then(({ default: bank }) => {
        if (live) load(core.flatMap((t) => bank[t.id]));
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  const drills = useMemo(() => {
    const topics = core.filter((t) => all || studied.has(t.id));
    if (!topics.length) topics.push(core[0]);
    const pool = methodDrills.filter((d) => topics.some((t) => t.id === d.topicId));
    for (const { id } of topics) {
      const entry = teaching[id];
      pool.push(entry.check);
      const others = shuffle(core.filter((t) => t.id !== id && teaching[t.id].method !== entry.method));
      pool.push({
        question: entry.scenario + ' Choose the best starting point.',
        choices: [entry.method, ...others.slice(0, 2).map((t) => teaching[t.id].method)],
        answer: 0,
        explanation: entry.intuition,
      });
      pool.push({
        question: entry.scenario + ' What should you watch for?',
        choices: [entry.trap, ...others.slice(2, 4).map((t) => teaching[t.id].trap)],
        answer: 0,
        explanation: entry.setup,
      });
    }
    // Plans are drawn from disjoint skill lists. Never show the answer
    // or an intermediate number while choosing the method.
    const unique = new Map();
    for (const q of cases) {
      if (!all && (!studied.has(q.topicId) || blockers(q, studied).length)) continue;
      if (unique.has(q.family)) continue;
      unique.set(q.family, q);
      const alternatives = shuffle(
        cases.filter(
          (other) =>
            other.topicId !== q.topicId &&
            other.family !== q.family &&
            !other.skills.some((v) => q.skills.includes(v)),
        ),
      );
      const plans = [...new Set(alternatives.map((o) => methodHint(o.skills)))];
      pool.push({
        question: q.question.replace(/Round your answer.*/, '') + ' How would you solve this?',
        answer: 0,
        choices: [methodHint(q.skills), ...plans.slice(0, 2)],
        explanation: q.solution[0],
      });
    }
    return shuffle(pool).map(pickCheck);
  }, [version, all, completed, state, cases]);
  const [i, move] = useState(0);
  return (
    <>
      <h1 class="page-title">Choose the method</h1>
      <p>
        Choose how you would start. Look for what you already know, what you need to find and when the
        experiment stops. You can skip the arithmetic.
      </p>
      <div class="row">
        <label>
          <input
            type="checkbox"
            checked={all}
            onChange={() => {
              setAll(!all);
              move(0);
            }}
          />{' '}
          Include the full syllabus
        </label>
        <span>
          {i + 1} / {drills.length}
        </span>
      </div>
      <ReasoningCheck
        key={version + ':' + i + ':' + all + ':' + drills.length}
        title="Choose the best answer"
        check={drills[i] ?? drills[0]}
      />
      <div class="row">
        <button
          class="problem-action primary-action"
          onClick={() => {
            if (i + 1 === drills.length) {
              more(version + 1);
              move(0);
            } else move(i + 1);
          }}
        >
          {i + 1 === drills.length ? 'Shuffle and restart' : 'Next question →'}
        </button>
        <a href="#/review">Back to review</a>
      </div>
    </>
  );
}
