import { useEffect, useMemo, useState } from 'preact/hooks';
import { generateVariant } from '../variants.js';
import teaching from '../content/teaching.js';
import { RichText } from './RichText.jsx';
import { loadSectionProblems, loadProblems } from '../problems.js';
import { getTopicSection } from '../sections.js';
import { markSupport } from '../support.js';
import { prerequisites } from '../study.js';
import { getTopic } from '../topics.js';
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
      <h2>From a worked example to your own solution</h2>
      <div class="worked-example">
        <h3>
          Read one complete example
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
      <h3>Build the next solution</h3>
      <p>Write down the setup before choosing a number. Open a hint if you get stuck.</p>
      <Problem key={guided.id} problem={guided} guided />
      <button type="button" class="problem-action" onClick={() => setVersion(version + 1)}>
        Another guided example
      </button>
      {topicId === 'a1-set-functions' && (
        <div class="worked-example">
          <h3>From files to probabilities</h3>
          <p>Of 100 customers, 60 buy A, 45 buy B and 30 buy both. How many buy exactly one?</p>
          <p>
            Take the shared 30 out of each circle. That leaves 30 on the left and 15 on the right. Exactly one
            means keeping those two groups, so the probability is 45/100.
          </p>
          <Regions />
          <p>
            Try selecting “Exactly one” and then “Given at least one”. The numerator stays 45. Only the 75
            people inside the circles are now eligible, so the result changes to 45/75.
          </p>
        </div>
      )}
      {bridge && (
        <details
          onToggle={(e) => {
            if (e.currentTarget.open) markSupport(bridge.id);
          }}
        >
          <summary>Worked challenge · combine several skills</summary>
          {prerequisites(bridge).length > 0 && (
            <p>
              Useful background ·{' '}
              {prerequisites(bridge).map((id) => (
                <a href={'#/' + id}>{getTopic(id).label} </a>
              ))}
            </p>
          )}
          <p>
            <RichText text={bridge.question} />
          </p>
          <p>
            <strong>Plan </strong>
            {bridge.skills.join(' → ')}
          </p>
          {bridge.solution.map((step, i) => (
            <details>
              <summary>
                Step {i + 1} ·{' '}
                {i === 0
                  ? 'Set up the model'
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
