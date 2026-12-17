import { useState } from 'preact/hooks';
import teaching from '../content/teaching.js';
import { RichText } from './RichText.jsx';
import { Explore } from './Explore.jsx';
export function ReasoningCheck({ check, title = 'Check your reasoning' }) {
  const [selected, setSelected] = useState(null),
    [checked, setChecked] = useState(false);
  return (
    <section class="reasoning-check">
      <h3>{title}</h3>
      <p>
        <RichText text={check.question} />
      </p>
      <div class="micro-choices">
        {check.choices.map((choice, index) => (
          <button
            type="button"
            class={`problem-action ${checked && index === check.answer ? 'micro-correct' : ''}`}
            aria-pressed={selected === index}
            onClick={() => {
              setSelected(index);
              setChecked(false);
            }}
          >
            <RichText text={choice} />
          </button>
        ))}
      </div>
      <button
        type="button"
        class="problem-action"
        disabled={selected === null}
        onClick={() => setChecked(true)}
      >
        Check reasoning
      </button>
      {checked && (
        <p role="status">
          {selected === check.answer ? 'Correct. ' : 'That’s incorrect. '}
          <RichText text={check.explanation} />
        </p>
      )}
    </section>
  );
}
export function LessonOpening({ topicId }) {
  const entry = teaching[topicId];
  return (
    <>
      <section class="lesson-opening" data-topic={topicId}>
        <h2>The main idea</h2>
        <p class="lesson-scenario">{entry.scenario}</p>
        <p>{entry.intuition}</p>
        <div class="method-note">
          <h3>How to start</h3>
          <p>{entry.method}</p>
          <p>
            <strong>Remember</strong> · {entry.trap}
          </p>
        </div>
        <ReasoningCheck check={entry.check} />
      </section>
      <Explore id={topicId} />
    </>
  );
}
