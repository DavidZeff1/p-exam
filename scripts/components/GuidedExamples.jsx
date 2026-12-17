import { useEffect, useMemo, useState } from 'preact/hooks';
import { generateVariant } from '../variants.js';
import teaching from '../content/teaching.js';
import { RichText } from './RichText.jsx';
import { loadSectionProblems, loadProblems } from '../problems.js';
import { getTopicSection } from '../sections.js';
import { markSupport } from '../support.js';
import { prerequisites } from '../study.js';
import { getTopic } from '../topics.js';
import { methodHint } from '../language.js';
import { Regions } from './Explore.jsx';
import { Problem } from './PracticeProblems.jsx';
import { DifficultyBadge } from './DifficultyBadge.jsx';
export function GuidedExamples({ topicId }) {
  const [version, setVersion] = useState(0);
  const seed = [...topicId].reduce((total, char) => total + char.charCodeAt(0), 0) + version * 71;
  const worked = useMemo(() => generateVariant(topicId, seed), [topicId, seed]);
  const guided = useMemo(() => generateVariant(topicId, seed + 137), [topicId, seed]);
  const [bridge, setBridge] = useState(null);
  useEffect(() => {
    let live = true;
    const section = getTopicSection(topicId);
    Promise.all([loadSectionProblems(section.id), loadProblems(topicId)])
      .then(([pool, local]) => {
        const families = local.filter((q) => q.family).map((q) => q.family);
        const example = pool
          .filter((q) => q.topicId === topicId && !q.cumulative && families.includes(q.family))
          .sort((a, b) => prerequisites(a).length - prerequisites(b).length)[0];
        if (live) setBridge(example ?? local.filter((q) => q.level === 'challenge').at(-1));
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [topicId]);
  return (
    <section class="guided-examples">
      <h2>Practice step by step</h2>
      <div class="worked-example">
        <h3>
          Worked example
          <DifficultyBadge problem={worked} />
        </h3>
        <p>
          <RichText text={worked.question} />
        </p>
        <ol>
          {worked.solution.map((step, index) => (
            <li key={index}>
              <RichText text={step} />
            </li>
          ))}
        </ol>
        <p>
          <strong>Why this method?</strong> {teaching[topicId].method}
        </p>
      </div>
      <h3>Now try one</h3>
      <p>
        Write down what you need to find. Choose a rule, then do the calculation. If you get stuck, open the
        first hint.
      </p>
      <Problem key={guided.id} problem={guided} guided />
      <button type="button" class="problem-action" onClick={() => setVersion(version + 1)}>
        Try another example
      </button>
      {topicId === 'a1-set-functions' && (
        <div class="worked-example">
          <h3>Why the denominator changes</h3>
          <p>
            Of 100 customers, 60 have auto coverage (A), 45 have home coverage (B) and 30 have both. What
            fraction have exactly one?
          </p>
          <p>
            Subtract the 30 with both from each total. That leaves 30 with only auto coverage and 15 with
            only home coverage. Together they account for 45 out of 100 customers, or 45%.
          </p>
          <Regions />
          <p>
            Select “Exactly one”, then “Given at least one”. The same 45 customers qualify, but now you are
            looking only at the 75 customers with coverage. Among them, 45 out of 75 have exactly one type,
            or 60%.
          </p>
        </div>
      )}
      {bridge && (
        <details
          onToggle={(e) => {
            if (e.currentTarget.open) markSupport(bridge.id);
          }}
        >
          <summary>See a harder example with a full solution</summary>
          {prerequisites(bridge).length > 0 && (
            <p>
              Related lessons ·{' '}
              {prerequisites(bridge).map((id) => (
                <a href={'#/' + id}>{getTopic(id).label} </a>
              ))}
            </p>
          )}
          <p>
            <RichText text={bridge.question} />
          </p>
          <p>
            <strong>How to start</strong> ·{methodHint(bridge.skills)}
          </p>
          {bridge.solution.map((step, i) => (
            <details>
              <summary>
                Step {i + 1} ·{' '}
                {i === 0
                  ? 'Set up the problem'
                  : i === bridge.solution.length - 1
                    ? 'Check the answer'
                    : 'Calculate'}
              </summary>
              <RichText text={step} />
            </details>
          ))}
        </details>
      )}
    </section>
  );
}
