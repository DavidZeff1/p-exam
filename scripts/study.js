import { availableTopics, getTopic } from './topics.js';
import { getDifficulty } from './difficulty.js';
import { selectReview } from './learning.js';
import { generateVariant } from './variants.js';

export const core = availableTopics.filter((t) => !t.enrichment);
export function studiedTopics(completed, state) {
  const studied = new Set([...completed, ...Object.values(state.questions).map((q) => q.topicId)]);
  if (!studied.size) studied.add(core[0].id);
  return studied;
}
// Additional concepts used by combined problems. Explicit family rules take
// precedence over wording cues. Current chapter is implicit.
const depends = {
  'atoms-normalize': [5, 17],
  'region-conditional': [1, 14, 17],
  'symmetric-difference-infer': [14, 17],
  'three-events-exactly-one': [1, 14],
  'coverage-renewal-mixture': [13, 19],
  'two-events-infer': [14, 17],
  'capped-binomial-payment': [42, 44],
  'poisson-deductible': [42],
  'first-success-given-second': [17, 26],
  'conditional-sample': [8, 17],
  'poisson-split-condition': [24, 28],
  'latent-two-years': [10, 18],
  'normal-combination-infer': [33, 55],
  'clt-binomial-correction': [24, 57],
  'clt-payment-tail': [42, 48, 57],
  'order-uniform-middle-mean': [29, 54],
};
const cues = [
  [/inclusion.exclusion|addition rule/i, 14],
  [/conditional|given that|given /i, 17],
  [/posterior|bayes/i, 18],
  [/total probability|mixture/i, 19],
  [/without replacement|combination[s]?\b/i, 8],
  [/permutation/i, 7],
  [/independen/i, 10],
  [/binomial/i, 24],
  [/geometric/i, 25],
  [/poisson/i, 28],
  [/exponential/i, 30],
  [/gamma/i, 31],
  [/normal (distribution|variable)|normally distributed/i, 33],
  [/expected (value|payment|loss)|expectation/i, 36],
  [/variance|second moment/i, 39],
  [/standard deviation/i, 40],
  [/deductible/i, 42],
  [/coinsurance/i, 43],
  [/payment cap/i, 44],
  [/order statistic/i, 54],
  [/central limit/i, 57],
];
export function prerequisites(q) {
  if (q.variant || q.starter) return [];
  if (q.topicId === 'a1-set-functions' && !q.family)
    return q.id.endsWith(':0') ? [] : [core[1].id, core[14].id];
  const concepts = [q.question, ...(q.skills ?? [])].join(' ');
  const ids = depends[q.family] ?? cues.filter(([re]) => re.test(concepts)).map(([, i]) => i);
  return [...new Set([...ids.map((i) => core[i].id), ...(q.relatedTopicIds ?? [])])].filter(
    (id) => id !== q.topicId,
  );
}
export function blockers(q, studied) {
  return prerequisites(q).filter((id) => !studied.has(id));
}
export function level(q, studied) {
  return blockers(q, studied).length ? 'Uses other lessons' : getDifficulty(q) >= 5 ? 'Challenge' : 'Ready now';
}
export function skill(q) {
  if (q.skill) return q.skill;
  if (q.family === 'symmetric-difference-infer') return 'Exactly one given at least one';
  if (q.family === 'atoms-normalize') return 'Conditional ratios and total mass';
  if (q.skills?.length) return q.skills.slice(0, 2).join(' · ');
  if (!q.variant) {
    if (/exactly one/i.test(q.question)) return 'Exactly one event';
    if (/exactly two/i.test(q.question)) return 'Exactly two events';
    if (/at most one/i.test(q.question)) return 'At most one event';
  }
  return (
    (getTopic(q.topicId)?.label ?? q.topicId).replace(/^\S+ /, '') +
    (q.variant ? ' · basics' : ' · application')
  );
}
export function skillRows(state, topicId) {
  const rows = new Map();
  for (const entry of Object.values(state.questions)) {
    if (topicId && topicId !== entry.topicId) continue;
    for (const a of entry.attempts) {
      const label = a.skill ?? getTopic(entry.topicId)?.label ?? entry.topicId;
      const key = entry.topicId + '|' + label;
      const row = rows.get(key) ?? {
        key,
        topicId: entry.topicId,
        label,
        n: 0,
        right: 0,
        retained: 0,
        delayed: 0,
        seconds: 0,
        help: 0,
      };
      if (a.assisted) row.help++;
      else {
        row.n++;
        row.right += Number(a.correct);
        row.seconds += a.seconds ?? 0;
        if (a.delayed) {
          row.delayed++;
          row.retained += Number(a.correct);
        }
      }
      rows.set(key, row);
    }
  }
  return [...rows.values()].sort((a, b) => a.right / (a.n || 1) - b.right / (b.n || 1) || b.help - a.help);
}
export function makeReview(bank, state, studied, scope = 'studied', now = Date.now(), random = Math.random) {
  const candidates = bank.filter((q) => {
    const prior = state.questions[q.id];
    if (scope === 'due') return prior?.due <= now;
    if (prior) return true;
    if (
      q.topicId === 'a1-set-functions' &&
      !q.family &&
      !q.starter &&
      !state.questions['starter:a1:4'] &&
      !studied.has('a2-venn-diagrams') &&
      scope !== 'all'
    )
      return false;
    if (scope === 'all') return true;
    return studied.has(q.topicId) && !blockers(q, studied).length && !q.id.startsWith('section:');
  });
  for (const t of core) {
    const id = 'variant:' + t.id;
    const prior = state.questions[id];
    if (scope === 'due' ? prior?.due <= now : studied.has(t.id) || scope === 'all')
      candidates.push({ ...generateVariant(t.id, Math.floor(random() * 1e6)), categoryId: t.categoryId });
  }
  const chosen = selectReview(candidates, state, 8, now, random);
  // Revisit the exact card when due. For immediate repair prefer a fresh
  // question with the same reasoning, never a generic chapter variant.
  const used = new Set(chosen.map((q) => q.id));
  return chosen.map((q) => {
    const record = state.questions[q.id];
    if (!q.family || !record || record.due <= now || record.attempts.at(-1).correct || q.cumulative) return q;
    const sibling = bank.find(
      (v) => v.family === q.family && v.topicId === q.topicId && !state.questions[v.id] && !used.has(v.id),
    );
    if (sibling) used.add(sibling.id);
    return sibling ?? q;
  });
}
export function readPref(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('p-study-' + key)) ?? fallback;
  } catch {
    return fallback;
  }
}
export function writePref(key, value) {
  try {
    localStorage.setItem('p-study-' + key, JSON.stringify(value));
  } catch {}
}
