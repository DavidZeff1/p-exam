import { distractors } from './content/distractors.js';
import teaching from './content/teaching.js';
import { getTopic } from './topics.js';

export const intro = [
  [
    'Six files are numbered 1–6. A = {1,2,3} and B = {3,4}. How many files belong to the union?',
    4,
    'List each file once.',
    'The union contains 1, 2, 3 and 4. File 3 appears in both lists.',
    'Union',
  ],
  [
    'A covers files {1,2,4,6} and B covers {2,4,5}. How many files are in the intersection?',
    2,
    'Keep the numbers on both lists.',
    'Files 2 and 4 are on both lists.',
    'Intersection',
  ],
  [
    'Of six policies, four include theft coverage. How many are in the complement of the theft event?',
    2,
    'Start from the entire group.',
    'Remove the four covered policies from the six.',
    'Complement',
  ],
  [
    'A = {1,3,5,6} and B = {3,4,6}. How many files belong to A but not B?',
    2,
    'Cross out every B member from A.',
    'Removing 3 and 6 leaves 1 and 5.',
    'Set difference',
  ],
  [
    'A covers {1,2,3} and B covers {3,4,5}. How many files have exactly one coverage?',
    4,
    'Count a file only if it appears on one list.',
    'Keep 1, 2, 4 and 5. Exclude file 3 because it is on both.',
    'Exactly one event',
  ],
].map(([question, value, hint, why, skill], i) => ({
  id: 'starter:a1:' + i,
  topicId: 'a1-set-functions',
  skill,
  starter: true,
  difficulty: i < 3 ? 1 : 2,
  choices: [1, 2, 3, 4, 5].map(String),
  answer: value - 1,
  question,
  hints: [hint],
  solution: [hint, why],
}));

const rules = [
  [
    /exactly one|symmetric.difference/i,
    'Count the overlap zero times. Adding both totals counts the overlap twice, so remove it twice for two events.',
  ],
  [/at least one/i, 'The complement of at least one is zero. Check which group forms the denominator.'],
  [
    /without replacement/i,
    'The population shrinks on each draw. For unordered samples divide favorable combinations by all possible samples.',
  ],
  [
    /variance/i,
    'Keep the square of the mean separate from the mean of the square. Variance is the difference.',
  ],
  [/standard deviation/i, 'Compute variance first. Convert to the original units by taking its square root.'],
  [
    /given |condition/i,
    'Restrict to the given event first. Divide the qualifying mass by the entire remaining mass.',
  ],
  [
    /deductible|insurer|payment/i,
    'Write a payment for each possible loss before averaging. Check the contract for zero payments and caps.',
  ],
  [/density/i, 'Probability is area. Check the endpoints and integrate over the allowed interval.'],
  [/expected|expectation/i, 'Weight each possible contribution by its probability before adding.'],
];
export function feedback(q, i) {
  const specific = distractors[q.id]?.[i];
  if (specific) return specific;
  const text = q.feedback?.[i];
  if (text && Object.values(q.feedback).filter((v) => v === text).length === 1) return text;
  const choice = q.choices[i],
    actual = q.choices[q.answer];
  const num = (x) => Number(String(x).replaceAll('$', ''));
  const x = num(choice),
    y = num(actual);
  if (q.id === 'a1-set-functions:1')
    return [
      '0.15 is the mass of neither component. Property damage includes both property-only and shared claims.',
      'This is the mass of both components, since at most one has probability 0.80. Add property-only claims.',
      '0.30 is bodily injury alone. Find the property-only region outside bodily injury and add the overlap.',
      '0.35 counts property-only claims. Include the 0.20 overlap too.',
      null,
    ][i];
  if (q.id === 'a1-set-functions:2')
    return [
      'Check the triple intersection. The two pairwise groups have already removed those people twice.',
      'This subtracts both pairs from the auto total. Add back the 10% shared by all three.',
      null,
      'Check that the 10% triple overlap is restored only once.',
      'This is the probability of auto plus at least one other policy. Subtract it from the auto total.',
    ][i];
  if (q.id === 'a1-set-functions:0')
    return [
      '0.15 counts only medical coverage. Add the cancellation-only group too.',
      'Find the two disjoint groups separately. Remove 0.30 from each coverage total.',
      '0.30 is the overlap. Exactly one excludes everyone in that region.',
      null,
      '0.75 counts everyone with either policy. Remove the customers with both.',
    ][i];
  if (q.id === 'chapter:a1-set-functions:0')
    return [
      'This is c, the mass of the first atom. Multiply by k + 1 for the last one.',
      'Check whether you used the mass of the third atom. The fourth has one extra unit.',
      'Substitute the implied value of k into the conditional ratio and check the sum.',
      'Use the conditional ratio to recover k before normalizing.',
      'Include all four weights in the total, including the extra unit in the last atom.',
    ][i];
  const cue =
    q.hints?.[0] && !q.hints[0].startsWith('Break the solution')
      ? q.hints[0]
      : (rules.find(([re]) => re.test(q.question))?.[1] ?? q.solution[0]);
  if (q.starter)
    return (
      (x < y ? 'Look for a missing file. ' : 'Look for a file counted twice or outside the event. ') + cue
    );
  if (q.id.startsWith('a1-set-functions:') && q.id !== 'a1-set-functions:0') {
    const key = q.id.split(':').at(-1);
    if (key === '1' && x === 0.2)
      return 'This is the probability of both components. The property-damage event also includes property-only claims.';
    if (key === '3' && x === 0.45)
      return 'This counts exactly one. Remove those outcomes, the triple and the none group from the full population.';
  }
  const direction = Number.isFinite(x + y) && x !== y ? (x > y ? 'too high' : 'too low') : null;
  if (direction && x > 0 && x < 1 && Math.abs(x + y - 1) < 0.00006 && /probability/i.test(q.question))
    return 'This is the complementary probability. Which outcomes does the question keep? ' + cue;
  const setup = q.solution[0];
  return (
    (direction
      ? 'Your value ' + choice + ' is ' + direction + '. '
      : 'Recheck ' + choice + ' against the requested quantity. ') +
    (setup !== cue && !q.variant && !q.starter ? setup : cue)
  );
}
export function repair(q) {
  if (q.family === 'symmetric-difference-infer')
    return {
      question: 'Given at least one, which group belongs in the denominator?',
      choices: ['All claims', 'Everyone in the union', 'Only people with exactly one'],
      answer: 1,
      explanation:
        'The condition removes the neither group. The numerator keeps only the two non-overlapping parts.',
    };
  if (/exactly one/i.test(q.question) && !/(three|third)/i.test(q.question))
    return {
      question: 'How many times does the overlap count in exactly one of two events?',
      choices: ['Zero times', 'Once', 'Twice'],
      answer: 0,
      explanation: 'Both events occurring disqualifies the outcome.',
    };
  if (q.family === 'atoms-normalize')
    return {
      question: 'Which masses sum to one in the original sample space?',
      choices: ['Only the two conditioned outcomes', 'All four disjoint outcomes', 'Only the last outcome'],
      answer: 1,
      explanation: 'Conditioning changes the denominator for that ratio. The original total is still one.',
    };
  if (q.variant) return teaching[q.topicId]?.check;
  return null;
}
export function attach(q) {
  const feedbackMap = Object.fromEntries(
    q.choices.flatMap((_, i) => (i === q.answer ? [] : [[i, feedback(q, i)]])),
  );
  const hints =
    q.id === 'a1-set-functions:0'
      ? [
          'Draw the two overlapping circles. Keep only the two outer parts.',
          'Subtract the shared 30% from each group before adding.',
        ]
      : (q.hints ?? [
          rules.find(([re]) => re.test(q.question))?.[1] ?? teaching[q.topicId].method,
          q.solution[0],
        ]);
  return {
    ...q,
    categoryId: getTopic(q.topicId)?.categoryId,
    feedback: feedbackMap,
    hints,
    checkpoint: repair(q),
  };
}
