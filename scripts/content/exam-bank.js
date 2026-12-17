// Each case has two different targets. Papers use at most one per case.
// The authoring data contains the setup, computation and plausible alternatives.
// tools/verify-cases.js computes a second key independently.
import { availableTopics } from '../topics.js';
const topics = availableTopics.filter((t) => !t.enrichment);
const bank = {};
const E = Math.exp,
  L = Math.log,
  S = Math.sqrt;
const fixed = (x) => Number(x.toFixed(4));
function pair(code, name, level, stem, setup, a, b) {
  const topicId = topics.find((t) => t.id === code)?.id;
  if (!topicId || bank[topicId]) throw Error(code);
  bank[topicId] = [a, b].map(([target, step, value, others], i) => {
    const values = [value, ...others].map(fixed);
    const answer = (Object.keys(bank).length * 3 + i * 2) % 5;
    [values[0], values[answer]] = [values[answer], values[0]];
    const choices = values.map((v) => '$' + v + '$');
    const id = 'exam:v2:' + code + ':' + i;
    return {
      id,
      topicId,
      level: 'challenge',
      family: 'case-' + code,
      difficulty: level,
      question: stem + ' ' + target + ' Round to four decimals if needed.',
      solution: [setup, step, 'The answer is ' + choices[answer] + '.'],
      skills: [name, target],
      hints: [setup, step],
      verification: { kind: 'case', code, i },
      choices,
      answer,
      feedback: Object.fromEntries(
        choices.flatMap((v, j) =>
          j === answer ? [] : [[j, 'Compare ' + v + ' with this calculation. ' + step]],
        ),
      ),
    };
  });
}
pair(
  'a1-set-functions',
  'Additive totals',
  4,
  'A fund pays the total of the bills in each nonempty batch plus a processing fee of 40. Two overlapping batches cost 340 and 250 separately. Their shared bills alone cost 110 including the fee.',
  'Remove one fee from each amount. The bill sums are 300, 210 and 70 in the overlap.',
  [
    'What would it cost to process all the bills in one batch, counting each bill once?',
    'Add the bill totals, remove the duplicate 70 and restore one fee.',
    300 + 210 - 70 + 40,
    [440, 510, 550, 590],
  ],
  [
    'What would it cost to process one batch containing only the bills that appear in exactly one of the original batches?',
    'Remove the overlap twice, then add one fee.',
    300 + 210 - 140 + 40,
    [370, 440, 450, 480],
  ],
);
pair(
  'a2-venn-diagrams',
  'Overlapping lists',
  4,
  'In a registry of 240 people, 56 appear on neither list. List A has twice as many exclusive members as B. Exactly 64 people appear on both.',
  'Of the 184 listed people, 120 occur once. Split them 2 to 1 into 80 and 40.',
  [
    'Among members of A, what fraction also belong to B?',
    'There are 80 + 64 members of A. Divide the overlap by this total.',
    64 / 144,
    [64 / 240, 64 / 184, 64 / 104, 80 / 144],
  ],
  [
    'What fraction of people outside A belong to B?',
    'Outside A are 40 B-only members and 56 unlisted people.',
    40 / 96,
    [40 / 240, 40 / 104, 56 / 96, 104 / 240],
  ],
);
pair(
  'a3-sample-space',
  'Ordered outcomes',
  4,
  'Two fair independent six-sided dice show different numbers. A clerk reports only their sum.',
  'There are 36 ordered pairs before conditioning. Removing six doubles leaves 30 equally likely pairs.',
  [
    'What is the chance the reported sum is at least ten?',
    'Sum ten permits (4,6) and its reversal. Sum eleven permits two more. Twelve requires a double.',
    4 / 30,
    [4 / 36, 5 / 30, 3 / 30, 6 / 30],
  ],
  [
    'What is the chance the reported sum is odd?',
    'Choose one of three odd faces and one of three even faces in either order. No such pair is a double.',
    18 / 30,
    [0.5, 0.3, 0.4, 0.75],
  ],
);
pair(
  'a4-events',
  'Translate event counts',
  4,
  'A monitoring log shows that 12% of days had no alert, 38% had exactly one, and 17% had at least three.',
  'These groups leave 33% of days with exactly two alerts.',
  [
    'Among days with alerts, what fraction had an even positive number below four?',
    'Exactly two qualifies. Divide by the 88% of days with alerts.',
    0.33 / 0.88,
    [0.33, 0.5, 0.83, 0.38 / 0.88],
  ],
  [
    'On a day with fewer than three alerts, what is the chance the count was positive?',
    'Counts one and two contribute 71% of days. Restrict to the 83% below three.',
    0.71 / 0.83,
    [0.71, 0.88, 0.5, 0.38 / 0.83],
  ],
);
pair(
  'a5-probability-set-function',
  'Recover atomic masses',
  4,
  'Three mutually exclusive grades exhaust all policies. The combined probability of gold and silver is 0.72. Gold is half as likely as bronze.',
  'Bronze has the remaining 0.28. Gold therefore has mass 0.14 and silver has 0.58.',
  [
    'Find the ratio of silver probability to bronze probability.',
    'Divide the two masses in the stated order.',
    0.58 / 0.28,
    [0.28 / 0.58, 2, 0.72 / 0.28, 0.58 / 0.14],
  ],
  [
    'If two policies are drawn independently, what is the chance they have different grades?',
    'Subtract the sum of the three squared masses from one.',
    1 - 0.28 ** 2 - 0.14 ** 2 - 0.58 ** 2,
    [0.42, 0.58, 0.72, 0.28 * 0.58 * 2],
  ],
);
pair(
  'a6-axioms-probability',
  'Feasible overlaps',
  4,
  'A pricing model fixes the probabilities of a late report and a disputed report at 0.78 and 0.56. The overlap is unspecified.',
  'The overlap lies between 0.78 + 0.56 − 1 and the smaller marginal, so it ranges from 0.34 to 0.56.',
  [
    'What is the greatest possible probability of exactly one problem?',
    'Use the smallest overlap in 1.34 minus twice the overlap.',
    1.34 - 2 * 0.34,
    [0.22, 0.34, 0.56, 0.78],
  ],
  [
    'What is the greatest possible probability of neither problem?',
    'Nest the smaller event inside the larger to minimize their union.',
    1 - 0.78,
    [0.34, 0.44, 0.56, 0.78],
  ],
);
pair(
  'b1-counting-principles',
  'Product rule',
  4,
  'A badge has a letter from A through E and a three-digit suffix. Repeated digits are permitted except that neighbors must differ. The first digit may be zero.',
  'After choosing the letter and first digit, each new digit has nine possible values.',
  [
    'How many badges have matching first and last digits?',
    'Choose a letter, a first digit and its neighbor. The last digit is forced.',
    5 * 10 * 9,
    [4050, 500, 400, 4500],
  ],
  [
    'How many badges use three distinct digits and a letter other than A?',
    'There are four letters and successively 10, 9 and 8 digit choices.',
    4 * 10 * 9 * 8,
    [3600, 3240, 2016, 3200],
  ],
);
pair(
  'b2-permutations',
  'Circular arrangements',
  5,
  'Seven distinct delegates sit at a round table. Rotations are equivalent and reflections are distinct. Two delegates are auditors.',
  'Fix one auditor as the reference seat. The other has six possible positions and the five remaining people have 120 orders.',
  [
    'How many arrangements put exactly one delegate between the auditors on the shorter arc?',
    'The second auditor can sit two steps clockwise or counterclockwise.',
    2 * 120,
    [120, 360, 480, 720],
  ],
  [
    'How many arrangements leave the auditors nonadjacent?',
    'Remove both neighboring seats from the six possible positions.',
    4 * 120,
    [240, 360, 600, 720],
  ],
);
pair(
  'b3-combinations',
  'Complement counts',
  4,
  'Four files are chosen uniformly from five marine, four fire and three life files.',
  'The denominator is the number of unordered samples, 12 choose 4 = 495.',
  [
    'Find the probability that all three lines are represented.',
    'The duplicated line can be marine, fire or life. Count 10×4×3 + 5×6×3 + 5×4×3 samples.',
    270 / 495,
    [120 / 495, 210 / 495, 225 / 495, 300 / 495],
  ],
  [
    'Find the probability that exactly two lines are represented.',
    'Exclude the 270 samples covering all three and the 5 + 1 samples from a single line.',
    219 / 495,
    [225 / 495, 270 / 495, 6 / 495, 213 / 495],
  ],
);
pair(
  'b4-combinatorial-probability',
  'Symmetry of ranks',
  5,
  'Ten applications are reviewed in a uniformly random order. Exactly three require escalation.',
  'The escalation positions form a uniform three-element subset of ten slots, giving 120 sets.',
  [
    'What is the probability that the first escalation occurs in slot four?',
    'Fix slot four and choose the other two from slots five through ten.',
    15 / 120,
    [0.1, 0.3, 20 / 120, 35 / 120],
  ],
  [
    'What is the probability that no two escalations are consecutive?',
    'Remove one mandatory space after each of the first two escalations. Choose three of eight compressed positions.',
    56 / 120,
    [35 / 120, 64 / 120, 70 / 120, 84 / 120],
  ],
);
pair(
  'c1-independent-events',
  'Recover independent risks',
  5,
  'Two independent alarms sound together on 12% of days. Neither sounds on 42% of days.',
  'Their probabilities sum to 0.58 + 0.12 = 0.70 and multiply to 0.12. Solving the quadratic gives 0.4 and 0.3.',
  [
    'Find the chance that only the more frequent alarm sounds.',
    'Multiply 0.4 by the other alarm’s silence probability 0.7.',
    0.4 * 0.7,
    [0.18, 0.3, 0.4, 0.46],
  ],
  [
    'Given exactly one alarm, what is the chance it is the less frequent one?',
    'The less frequent alarm alone has mass 0.18. Exactly one has mass 0.46.',
    0.18 / 0.46,
    [0.18, 0.3, 0.28 / 0.46, 0.3 / 0.7],
  ],
);
pair(
  'c2-independent-trials',
  'Stopping at a pair',
  5,
  'A test passes independently with probability 0.6 on each run. Testing stops after two consecutive passes or after four runs, whichever comes first.',
  'Stopping on run two needs PP. Stopping on run three needs FPP. These disjoint paths have probabilities 0.36 and 0.144.',
  [
    'What is the expected number of runs?',
    'Weight 2, 3 and 4 by 0.36, 0.144 and the remaining 0.496.',
    2 * 0.36 + 3 * 0.144 + 4 * 0.496,
    [2.36, 3, 3.28, 3.64],
  ],
  [
    'What is the chance the target pair is first achieved on run four?',
    'The last three outcomes must be FPP. Either first outcome works.',
    0.4 * 0.6 ** 2,
    [0.36, 0.496, 0.0576, 0.0864],
  ],
);
pair(
  'd1-mutually-exclusive',
  'Disjoint causes',
  4,
  'A device can fail by exactly one of three causes or survive. Failure has probability 0.25. The three causes have probabilities in the ratio 2 to 3 to 5.',
  'Divide the failure probability into ten equal units. The causes have masses 0.05, 0.075 and 0.125.',
  [
    'If the third cause is ruled out, how likely is survival?',
    'Restrict the denominator to one minus 0.125. All survivors remain.',
    0.75 / 0.875,
    [0.75, 0.875, 0.125, 0.8],
  ],
  [
    'For two independent devices, how likely are failures by different causes?',
    'Subtract equal-cause pairs from the probability that both fail.',
    0.25 ** 2 - 0.05 ** 2 - 0.075 ** 2 - 0.125 ** 2,
    [0.0625, 0.02375, 0.125, 0.046875],
  ],
);
pair(
  'd2-partitions',
  'Infer portfolio composition',
  5,
  'A carrier has urban, rural and suburban contracts. Rural contracts form 30%. Claim rates are 8%, 2% and 4% respectively. The overall rate is 5%.',
  'Let u be the urban fraction. Solve 0.08u + 0.006 + 0.04(0.7 − u) = 0.05 to get u = 0.4.',
  [
    'What fraction of claims come from suburban contracts?',
    'The suburban share is 0.3. Divide its 0.012 claim contribution by 0.05.',
    0.012 / 0.05,
    [0.3, 0.4, 0.12, 0.64],
  ],
  [
    'Among contracts with no claim, find the urban fraction.',
    'Urban nonclaims have mass 0.4 × 0.92. Divide by 0.95.',
    (0.4 * 0.92) / 0.95,
    [0.368, 0.4, 0.6, 0.64],
  ],
);
pair(
  'e1-addition-rule',
  'Count event multiplicities',
  5,
  'For three events the sum of the marginal probabilities is 1.32. Exactly two occur with probability 0.24 and all three occur with probability 0.10.',
  'The marginal sum counts exactly two twice and all three three times. Exactly one has mass 1.32 − 0.48 − 0.30 = 0.54.',
  [
    'What is the probability of no event?',
    'Subtract the three positive-count masses from one.',
    1 - 0.54 - 0.24 - 0.1,
    [0.08, 0.18, 0.22, 0.32],
  ],
  [
    'What is the sum of the three pairwise intersection probabilities?',
    'Every exactly-two outcome contributes once and a triple contributes three times.',
    0.24 + 0.3,
    [0.24, 0.34, 0.44, 0.64],
  ],
);
pair(
  'e2-multiplication-rule',
  'Survival chain',
  4,
  'A case passes three consecutive screens with conditional pass rates 0.8, 0.75 and 0.9 among cases reaching each screen. Only passes proceed.',
  'Of 1,000 entries, 800 pass the first, 600 the second and 540 all three.',
  [
    'Among rejected cases, what fraction failed the second screen?',
    'There are 200 second-screen failures among 460 total failures.',
    200 / 460,
    [0.2, 0.25, 0.6, 60 / 460],
  ],
  [
    'If 30% of third-screen failures are reinstated, what fraction ultimately pass?',
    'Restore 30% of the 60 last-stage failures to the 540 passes.',
    558 / 1000,
    [0.54, 0.57, 0.6, 0.678],
  ],
);
pair(
  'e3-combined-problems',
  'Redundant systems',
  5,
  'A common outage disables both servers with probability 0.1. Otherwise they fail independently with probabilities 0.2 and 0.3.',
  'Separate the outage branch from the 0.9 normal-operation branch. Both fail with probability 0.1 + 0.9 × 0.06.',
  [
    'Given both failed, how likely was a common outage?',
    'Divide the common-outage contribution by total joint failure probability.',
    0.1 / 0.154,
    [0.1, 0.154, 0.54, 0.625],
  ],
  [
    'What is the chance that exactly one server works?',
    'Only normal operation qualifies. Add the two possible single failures within it.',
    0.9 * (0.2 * 0.7 + 0.8 * 0.3),
    [0.38, 0.396, 0.504, 0.846],
  ],
);
pair(
  'f1-conditional-probability',
  'Condition twice',
  4,
  'Of 500 loans, 180 are new, 100 are late and 48 are both. A reviewer sees only loans that are new or late.',
  'The visible pool has 180 + 100 − 48 = 232 loans. Of these, 132 are new only and 52 late only.',
  [
    'Two visible loans are sampled without replacement. Find the chance both are late.',
    'There are 100 late choices first and 99 left among 231 for the second.',
    (100 * 99) / (232 * 231),
    [0.04, 0.2, 0.431, 0.25],
  ],
  [
    'A visible loan is known to have just one tag. Find the chance it is new.',
    'Use the 184 singly tagged loans as the denominator.',
    132 / 184,
    [132 / 232, 180 / 232, 0.36, 0.48],
  ],
);
pair(
  'f2-bayes-theorem',
  'Sequential evidence',
  5,
  'One account in ten is compromised. Two independent checks conditional on status each flag 80% of compromised accounts and 20% of safe accounts.',
  'Use prior odds 1 to 9. Each flag multiplies the odds by 4, and a clean result divides them by 4.',
  [
    'After two flags, what is the probability of compromise?',
    'Updated odds are 16 to 9. Divide 16 by the sum of the odds.',
    16 / 25,
    [0.8, 0.4, 0.16, 0.1],
  ],
  [
    'After one flag, what is the probability the next check is clean?',
    'Current odds are 4 to 9. Weight clean rates 0.2 and 0.8 by the current probabilities.',
    8 / 13,
    [0.2, 0.8, 0.5, 4 / 13],
  ],
);
pair(
  'f3-law-total-probability',
  'Changing class weights',
  5,
  'Thirty percent of clients start in class H. After a year, 20% of H move to L and 10% of L move to H. Claims then occur at rates 0.15 in H and 0.05 in L, depending only on the new class.',
  'The new H weight is 0.3 × 0.8 + 0.7 × 0.1 = 0.31. The new L weight is 0.69.',
  [
    'Find the overall claim rate after the moves.',
    'Weight each new class rate by its new membership.',
    0.31 * 0.15 + 0.69 * 0.05,
    [0.08, 0.075, 0.1, 0.0465],
  ],
  [
    'Given a claim, what is the probability the client changed classes?',
    'The two switch paths contribute 0.06 × 0.05 and 0.07 × 0.15. Divide by the total 0.081.',
    0.0135 / 0.081,
    [0.13, 0.31, 0.07, 0.0135],
  ],
);

pair(
  'urv-a1-random-variables',
  'Map outcomes',
  4,
  'Net profit X takes values −2, 0, 1 and 3 with probabilities 0.1, 0.2, 0.4 and 0.3. A score is defined by $Y=(X-1)^2$.',
  'The scores in the same order are 9, 1, 0 and 4. Keep each score paired with its probability.',
  [
    'Find the mean score.',
    'Multiply each score by its mass and sum.',
    0.9 + 0.2 + 1.2,
    [1.1, 1.21, 2.1, 3.5],
  ],
  [
    'Given a positive score, find the probability that profit was negative.',
    'Only the −2 outcome qualifies among the 0.6 positive-score mass.',
    0.1 / 0.6,
    [0.1, 0.4, 0.25, 0.5],
  ],
);
pair(
  'urv-a2-pdf',
  'Piecewise area',
  5,
  'A loss has density proportional to x for 0 < x < 2 and proportional to 2 for 2 ≤ x ≤ 5, with the same multiplier and zero elsewhere.',
  'The unscaled triangle has area 2 and the rectangle has area 6. The multiplier is 1/8.',
  [
    'Find the 75th percentile.',
    'An unscaled area of 6 is required. Move 4/2 units into the rectangle.',
    4,
    [2, 3, 3.75, 4.5],
  ],
  [
    'Calculate the expected loss.',
    'The two conditional means are 4/3 and 3.5. Weight them by 1/4 and 3/4.',
    1 / 3 + 2.625,
    [2.5, 3, 3.5, 2.75],
  ],
);
pair(
  'urv-a3-cdf',
  'Left limits',
  4,
  'A discrete lifetime has CDF jumps only at 1, 3, 6 and 10. The CDF at those times is 0.15, 0.45, 0.8 and 1.',
  'Successive differences give masses 0.15, 0.30, 0.35 and 0.20.',
  [
    'Given lifetime at least 3, what is the chance it is at most 6?',
    'Include both endpoint masses and divide by the mass from 3 onward.',
    0.65 / 0.85,
    [0.35, 0.65, 0.8, 0.35 / 0.55],
  ],
  [
    'For those who survive past time 3, what is the average remaining lifetime at that point?',
    'Remaining times are 3 and 7. Divide their weighted sum by 0.55.',
    (3 * 0.35 + 7 * 0.2) / 0.55,
    [2.45, 5, 7, 3.5],
  ],
);
pair(
  'urv-b1-discrete-uniform',
  'Uniform ranks',
  4,
  'A ticket number is drawn uniformly from the integers 1 through 20. The prize is the smaller of its number and 12.',
  'Prizes 1 to 11 each have mass 1/20. Nine tickets receive 12.',
  [
    'Find the expected prize.',
    'Add 1 through 11, then nine copies of 12 and divide by 20.',
    174 / 20,
    [6, 6.5, 8.1, 10.5],
  ],
  [
    'Find the chance that two independent plays have equal prizes.',
    'Square the 11 small masses and the larger mass and add.',
    92 / 400,
    [0.05, 0.2025, 0.45, 0.0825],
  ],
);
pair(
  'urv-b2-binomial',
  'Independent counts',
  5,
  'A car has four independent sensors, each faulty with probability 0.2. An inspection triggers if at least two are faulty.',
  'Subtract the zero and one fault probabilities from one. The trigger probability is 1 − 0.8⁴ − 4 × 0.2 × 0.8³ = 0.1808.',
  [
    'Given a trigger, what is the chance exactly two are faulty?',
    'There are six possible pairs. Divide their combined probability by the trigger probability.',
    (6 * 0.04 * 0.64) / 0.1808,
    [0.1536, 0.1808, 0.0256, 0.8],
  ],
  [
    'Find the expected number of faults given a trigger.',
    'Remove the one-fault contribution from the unconditional mean 0.8, then condition.',
    (0.8 - 0.4096) / 0.1808,
    [0.8, 2, 2.4, 3.2],
  ],
);
pair(
  'urv-b3-geometric',
  'Memorylessness',
  4,
  'Independent calls each produce a sale with probability 0.25. A rep has already made six unsuccessful calls.',
  'The future waiting time starts afresh with failure probability 0.75 on each call.',
  [
    'What is the probability the first sale occurs on calls 9 through 11 inclusive?',
    'Fail twice more, then succeed at least once in the following three calls.',
    0.75 ** 2 * (1 - 0.75 ** 3),
    [0.75 ** 2, 0.75 ** 3, 1 - 0.75 ** 3, 0.25],
  ],
  [
    'At most three further calls are allowed, stopping on a sale. Find the expected number of further calls.',
    'The first is certain. Calls two and three occur after one and two failures.',
    1 + 0.75 + 0.75 ** 2,
    [1.75, 2.25, 3, 4],
  ],
);
pair(
  'urv-b4-negative-binomial',
  'Failures before a target',
  5,
  'Submissions are accepted independently with probability 0.4. A project ends on its fourth acceptance. Two acceptances occurred in the first five submissions.',
  'The project now needs two more successes. Model only the remaining submissions.',
  [
    'Find the probability that submission nine ends the project.',
    'Choose one success among the next three and require success on the fourth.',
    3 * 0.4 ** 2 * 0.6 ** 2,
    [0.0576, 0.3456, 0.2592, 0.4],
  ],
  [
    'What is the variance of the total number of submissions given this history?',
    'The first five are fixed. Add two independent geometric variances.',
    (2 * 0.6) / 0.16,
    [3.75, 5, 10, 15],
  ],
);
pair(
  'urv-b5-hypergeometric',
  'Finite samples',
  5,
  'A box contains 4 damaged and 8 sound parts. Five are sampled uniformly without replacement.',
  'There are 792 equally likely samples. Exactly zero damaged has 56 samples and exactly one has 4 × 70 = 280.',
  [
    'Given a damaged part was found, what is the chance at least two were found?',
    'Remove both low counts from the numerator and only zero from the denominator.',
    456 / 736,
    [456 / 792, 280 / 736, 736 / 792, 0.5],
  ],
  [
    'If the sample contains fewer than two damaged parts, find the probability the next uniformly drawn part is damaged.',
    'Weight 4/7 and 3/7 by 56/336 and 280/336.',
    19 / 42,
    [1 / 3, 4 / 7, 3 / 7, 1 / 2],
  ],
);
pair(
  'urv-b6-poisson',
  'Poisson thinning',
  5,
  'The daily number of calls follows a Poisson distribution with mean 5. Independently, each call is marked urgent with probability 0.2.',
  'Urgent and ordinary counts are independent Poisson variables with means 1 and 4 by independent classification.',
  [
    'What is the probability at least one urgent call arrives and no ordinary call arrives?',
    'Multiply the complementary urgent probability by the ordinary zero probability.',
    (1 - E(-1)) * E(-4),
    [E(-5), E(-4), E(-1), 0.2],
  ],
  [
    'Given there are exactly two urgent calls, what is the expected square of the total count?',
    'The conditional total has mean 6 and variance 4. Add the variance to the squared mean.',
    40,
    [25, 30, 36, 42],
  ],
);
pair(
  'urv-c1-continuous-uniform',
  'Distance from a target',
  4,
  'A bus comes uniformly between 8:00 and 8:30. A commuter arrives at 8:10. Let D be the absolute difference in arrival times, in minutes.',
  'Measure minutes from 8:00. The event D ≤ d is the interval from 10 − d to 10 + d clipped to [0,30].',
  [
    'Find the 80th percentile of D.',
    'The interval must be 24 minutes long. Its lower end is clipped at zero, so 10 + d = 24.',
    14,
    [8, 10, 12, 16],
  ],
  [
    'Find the expected absolute difference.',
    'Integrate distance on each side of 10. The two triangles have areas 50 and 200. Divide by 30.',
    250 / 30,
    [5, 7.5, 10, 15],
  ],
);
pair(
  'urv-c2-exponential',
  'Competing clocks',
  5,
  'Two independent pumps have exponential lifetimes with means 6 and 12 years. Both are currently operational.',
  'The chance both survive t years is the product of the survival functions, exp(−t/4).',
  [
    'Find the median time to the first failure.',
    'Set the joint survival to 0.5 and solve for time.',
    4 * L(2),
    [4, 6 * L(2), 9 * L(2), 12 * L(2)],
  ],
  [
    'Find the expected time until both have failed.',
    'The maximum plus the minimum equals the sum. Subtract the mean minimum of 4 from 18.',
    14,
    [4, 9, 12, 18],
  ],
);
pair(
  'urv-c3-gamma',
  'Gamma process',
  5,
  'Arrivals follow a Poisson process of rate 2 per hour. T is the waiting time to arrival three.',
  'T is gamma with shape 3 and rate 2. Its survival at t equals the probability of at most two arrivals by t.',
  [
    'Calculate the chance T is between one and two hours.',
    'Subtract survival at 2 from survival at 1 using Poisson means 4 and 2.',
    5 * E(-2) - 13 * E(-4),
    [5 * E(-2), 13 * E(-4), E(-2), 0.5],
  ],
  [
    'Find the second moment of T in hours squared.',
    'Add the variance 3/4 to the squared mean (3/2)².',
    3,
    [0.75, 1.5, 2.25, 4.5],
  ],
);
pair(
  'urv-c4-beta',
  'Beta moments',
  5,
  'A policy’s claim probability P has a beta distribution with mean 0.4 and variance 0.04. Two yearly claim indicators are independent conditional on P.',
  'The second moment of P is 0.04 + 0.16 = 0.20. This is the probability of claims in both years.',
  [
    'Given a claim in year one, find the chance of a claim in year two.',
    'Divide the probability of a claim in both years by the probability of a claim in the first year.',
    0.2 / 0.4,
    [0.16, 0.2, 0.4, 0.6],
  ],
  [
    'Find the probability of a claim in exactly one year.',
    'Each order contributes E[P] − E[P²]. Add both orders.',
    2 * (0.4 - 0.2),
    [0.2, 0.24, 0.48, 0.6],
  ],
);
pair(
  'urv-c5-normal',
  'Symmetry and scale',
  5,
  'A normal reading has 15.8655% of its mass below 40 and the same fraction above 64. Use Φ(−1) = 0.158655 and treat these as the z = −1 and z = 1 cutoffs.',
  'The midpoint is 52 and one standard deviation is 12.',
  [
    'Using Φ(1.5) = 0.933193, find the chance the reading lies between 34 and 64.',
    'Subtract Φ(−1.5) from Φ(1).',
    0.841345 - 0.066807,
    [0.68269, 0.866386, 0.841345, 0.933193],
  ],
  [
    'For four independent readings, find the chance their average exceeds 58.',
    'The average has standard deviation 6. The threshold is one standard deviation above 52.',
    0.158655,
    [0.30854, 0.5, 0.841345, 0.02275],
  ],
);
pair(
  'urv-d1-conditional-discrete',
  'Select by severity',
  5,
  'A claim count N takes values 0, 1, 2, 3 with probabilities 0.4, 0.3, 0.2, 0.1. Each claim independently causes an audit with probability 0.5.',
  'For n claims, no audit has probability 0.5ⁿ. The probabilities of an audit together with n = 1, 2 or 3 claims are 0.15, 0.15 and 0.0875.',
  [
    'Find the expected count given at least one audit.',
    'Divide the weighted count sum by 0.3875.',
    0.7125 / 0.3875,
    [1, 1.5, 2, 2.25],
  ],
  [
    'Given no audit, find the chance of a positive count.',
    'Remove the 0.4 zero-count mass from the no-audit mass before dividing.',
    0.2125 / 0.6125,
    [0.4, 0.6, 0.2125, 0.3875],
  ],
);
pair(
  'urv-d2-conditional-continuous',
  'Truncate a density',
  5,
  'The fraction X recovered has density 3x² on (0,1). A report is filed only when X exceeds 0.5.',
  'Integration gives F(x) = x³. Reports represent 1 − 0.5³ = 0.875 of all cases.',
  [
    'Find the median recovery among reports.',
    'Set the unconditional CDF to 0.125 + 0.875/2 and take its cube root.',
    Math.cbrt(0.5625),
    [0.5625, 0.75, 0.7937, 0.875],
  ],
  [
    'Given a report, find the expected reciprocal of recovery.',
    'Integrate 3x from 0.5 to 1 and divide by 0.875.',
    1.125 / 0.875,
    [0.875, 1, 1.125, 1.5],
  ],
);
pair(
  'urv-e1-expected-value',
  'Expected net reward',
  4,
  'A fair die is rolled once. On 1 or 2 the player may pay 1 to replace the outcome with a fresh roll. The final face value is paid in cash.',
  'Replacing a roll has expected net value 3.5 − 1 = 2.5. A risk-neutral player replaces both 1 and 2.',
  [
    'Under this strategy, find expected net winnings.',
    'Average 2.5, 2.5, 3, 4, 5 and 6.',
    23 / 6,
    [3.5, 4, 25 / 6, 4.5],
  ],
  [
    'What replacement fee would make a risk-neutral player indifferent on a 2?',
    'Equate 3.5 minus the fee with keeping 2.',
    1.5,
    [0.5, 1, 2, 2.5],
  ],
);
pair(
  'urv-e2-moments',
  'Recover central moments',
  4,
  'A random amount X satisfies E[(X − 2)²] = 13 and E[(X − 4)²] = 5.',
  'Subtract the expanded equations. The second moments cancel and 4E[X] − 12 = 8 gives E[X] = 5.',
  ['Find E[X²].', 'Substitute back into the first equation to get 13 + 20 − 4.', 29, [4, 13, 25, 33]],
  [
    'Find the minimum of E[(X − c)²] over all constants c.',
    'Use c = 5. Subtract the squared bias (5 − 4)² from 5.',
    4,
    [1, 5, 9, 25],
  ],
);
pair(
  'urv-e3-mode-median-percentiles',
  'Quantile transform',
  4,
  'A loss has CDF F(x) = x²/100 on [0,10]. A policy pays the excess over 3, capped at 5.',
  'The loss quantile is 10√p. Apply the increasing payment rule, with a floor at zero and a ceiling at five.',
  [
    'Find the interquartile range of payments.',
    'At p = 0.25 payment is 2. At p = 0.75 the cap binds.',
    3,
    [2, 3.6603, 5, 6.6603],
  ],
  [
    'What fraction of payments, including zeros, equal the maximum?',
    'Losses at least 8 reach the cap. Use 1 − F(8).',
    0.36,
    [0.09, 0.25, 0.64, 0.75],
  ],
);
pair(
  'urv-f1-variance',
  'Shared random amount',
  4,
  'A random quote X has variance 9. Two reports use 2X + 5 and 3X − 1 for the same quote.',
  'Combine coefficients of the shared quote before squaring. Constants have zero variance.',
  [
    'Find the variance of the difference between reports.',
    'The coefficient difference is −1. Square it and multiply by 9.',
    9,
    [1, 36, 45, 117],
  ],
  [
    'Find the variance of their average.',
    'The average has coefficient 2.5 on X.',
    56.25,
    [22.5, 29.25, 45, 225],
  ],
);
pair(
  'urv-f2-standard-deviation',
  'Infer spread',
  4,
  'Independent X and Y have standard deviations in the ratio 3 to 4. The standard deviation of their sum is 20.',
  'Write the deviations as 3k and 4k. The sum variance is 25k² = 400, so k = 4.',
  [
    'Find the standard deviation of 2X − Y.',
    'Square the scaled deviations, add and take the square root.',
    S(24 ** 2 + 16 ** 2),
    [8, 20, 32, 40],
  ],
  [
    'Find the standard deviation of the average of nine independent copies of Y.',
    'The deviation of Y is 16. Divide by the square root of 9.',
    16 / 3,
    [16 / 9, 4, 16, 48],
  ],
);
pair(
  'urv-f3-coefficient-variation',
  'Relative dispersion',
  5,
  'Individual independent losses have mean 40 and coefficient of variation 1.5. The sum of nine losses incurs one additional fixed charge of 40.',
  'Each SD is 60. The sum has SD 180 and the charge changes only its mean, to 400.',
  ['Find the coefficient of variation after the charge.', 'Divide 180 by 400.', 0.45, [0.15, 0.5, 1.35, 1.5]],
  [
    'What total fixed charge instead of 40 would give a coefficient of variation of 0.4?',
    'The target mean is 180/0.4. Subtract the unadjusted mean 360.',
    90,
    [40, 50, 180, 450],
  ],
);
pair(
  'urv-g1-deductibles',
  'Ordinary versus franchise',
  5,
  'Loss amounts are 50, 150 or 400 with probabilities 0.5, 0.3 and 0.2. Compare an ordinary deductible of 100 with a franchise deductible of 100 that pays the whole loss above 100.',
  'Ordinary payments are 0, 50 and 300. Franchise payments are 0, 150 and 400.',
  [
    'Find the increase in expected payment per loss under the franchise.',
    'A difference of 100 occurs on half of all losses.',
    50,
    [25, 75, 100, 125],
  ],
  [
    'Find the expected ordinary payment given a positive payment.',
    'Divide 0.3 × 50 + 0.2 × 300 by 0.5.',
    150,
    [75, 100, 175, 250],
  ],
);
pair(
  'urv-g2-coinsurance',
  'Layered shares',
  5,
  'An insurer pays 60% of loss between 100 and 500 and 90% of the layer above 500. It pays nothing below 100.',
  'The middle layer contributes at most 0.60 × 400 = 240. Only excess over 500 earns the higher share.',
  [
    'A payment is 420. Recover the loss.',
    'The last layer contributes 180, requiring an additional 200 of loss.',
    700,
    [560, 600, 650, 800],
  ],
  [
    'For a uniform loss on [0,1000], find the mean payment per loss.',
    'The middle layer gives area 400 × 240/2 and the upper trapezoid gives 500 × (240 + 690)/2. Divide by 1000.',
    280.5,
    [240, 270, 300, 345],
  ],
);
pair(
  'urv-g3-benefit-limits',
  'Cap a survival curve',
  5,
  'A loss is exponential with mean 500. A policy pays the loss up to a limit L. Exactly one quarter of losses reach that limit.',
  'The cap probability is exp(−L/500) = 0.25. Thus L = 500 ln 4.',
  [
    'Find the expected payment.',
    'Integrate the survival function to L, giving 500 times one minus the cap probability.',
    375,
    [125, 250, 500, 500 * L(4)],
  ],
  [
    'Find the amount by which the limit must increase to halve the cap probability.',
    'The additional layer must multiply survival by one half.',
    500 * L(2),
    [125, 250, 500, 500 * L(4)],
  ],
);
pair(
  'urv-g4-inflation',
  'Index the deductible',
  5,
  'Loss is uniform on [0,800]. Next year all losses rise 25%. The current ordinary deductible is 200.',
  'The new loss range is [0,1000]. At deductible d the annual mean per loss is (1000 − d)² / 2000.',
  [
    'Find the new deductible preserving the current probability of a positive payment.',
    'Keep the same deductible percentile, 200/800.',
    250,
    [200, 225, 300, 400],
  ],
  [
    'If the deductible stays fixed, find the increase in mean payment per loss.',
    'Subtract the old triangle area per unit 600²/1600 from 800²/2000.',
    95,
    [56.25, 80, 100, 120],
  ],
);
pair(
  'urv-h1-loss-variable',
  'Frequency and severity',
  4,
  'There is a 70% chance of no annual loss. Otherwise the annual loss is uniform between 200 and 600.',
  'Keep the atom at zero. The positive part has mean 400 and weight 0.3.',
  [
    'Find the 85th percentile of annual loss.',
    'The 85th percentile is halfway through the upper 30% of the population.',
    400,
    [0, 120, 340, 540],
  ],
  [
    'Find the annual expectation of loss limited to 400.',
    'Within the positive part, half average 300 and half pay 400. Multiply by 0.3.',
    105,
    [90, 120, 300, 350],
  ],
);
pair(
  'urv-h2-payment-variable',
  'Policy payout atoms',
  5,
  'An ordinary deductible of 100 and a payment cap of 200 apply to a uniform loss on [0,500].',
  'Loss up to 100 gives zero. Loss from 100 to 300 gives a continuous payment. The rest produces a payment of 200.',
  [
    'Among positive payments, find the probability that the cap binds.',
    'Divide the length 200 of the capped region by the positive length 400.',
    0.5,
    [0.2, 0.4, 0.6, 0.8],
  ],
  [
    'Find the smallest payment y with cumulative probability at least 0.55.',
    'The corresponding loss quantile is 275. Subtract 100 before applying the cap.',
    175,
    [100, 110, 137.5, 200],
  ],
);
pair(
  'urv-h3-moments-loss-payment',
  'Mixture moments',
  5,
  'A policy pays zero with probability 0.6. Conditional on a positive payment the mean is 200 and standard deviation is 100.',
  'The positive second moment is 50,000. The full second moment is 20,000 and the full mean is 80.',
  [
    'Find the unconditional payment variance.',
    'Subtract 80² from 20,000.',
    13600,
    [4000, 10000, 20000, 33600],
  ],
  [
    'For 25 independent such policies find the SD of total payment.',
    'Multiply the individual variance by 25 and take the square root.',
    S(25 * 13600),
    [400, 500, 680, 1000],
  ],
);

pair(
  'mrv-a1-joint-distributions',
  'Joint support',
  5,
  'A point (X,Y) is uniformly distributed over the triangle 0 < y < x < 2.',
  'The support has area 2. Probabilities are areas divided by 2.',
  [
    'Find the probability that X − Y exceeds 0.5.',
    'The qualifying triangle has legs 1.5. Divide its area by 2.',
    1.5 ** 2 / 4,
    [0.25, 0.375, 0.4375, 0.75],
  ],
  [
    'Given X exceeds 1, find the chance Y is below 0.5.',
    'The conditioning area is 1.5. The favorable rectangle has area 0.5.',
    1 / 3,
    [0.25, 0.5, 0.6667, 0.75],
  ],
);
pair(
  'mrv-a2-conditional-distributions',
  'Conditional slices',
  5,
  'A joint density is proportional to x + y on the unit square and zero elsewhere.',
  'At X = 0.5 normalize the slice 0.5 + y by its integral from 0 to 1, which equals 1.',
  ['Find P(Y > 0.5 | X = 0.5).', 'Integrate 0.5 + y from 0.5 to 1.', 0.625, [0.25, 0.375, 0.5, 0.75]],
  [
    'Find E[Y | X = 0.5].',
    'Multiply the slice by y before integration. The terms integrate to 1/4 and 1/3.',
    7 / 12,
    [0.25, 0.5, 0.625, 2 / 3],
  ],
);
pair(
  'mrv-b1-joint-moments',
  'Random multiplier',
  5,
  'X and Y are independent with means 2 and 3 and variances 1 and 4 respectively. Let Z = XY.',
  'Independence gives E[Z] = 6. The second moments of X and Y are 5 and 13.',
  [
    'Find Var(Z).',
    'Factor the second moment of the product, then subtract 36.',
    5 * 13 - 36,
    [4, 13, 25, 65],
  ],
  ['Find Cov(X,Z).', 'E[X²Y] = 5 × 3. Subtract E[X]E[Z].', 15 - 12, [0, 1, 6, 15]],
);
pair(
  'mrv-b2-conditional-variance',
  'Random sample size',
  5,
  'A group has either 2 or 6 people, each size equally likely. Conditional on size, individual costs are independent with mean 10 and variance 9.',
  'For total cost the conditional means are 20 and 60, and the conditional variances are 18 and 54.',
  [
    'Calculate the total cost variance.',
    'Add the average within-group variance 36 and the between-group variance 400.',
    436,
    [36, 400, 418, 472],
  ],
  [
    'What fraction of total variance is explained by size?',
    'Divide the variance of the conditional means by total variance.',
    400 / 436,
    [36 / 436, 0.5, 0.75, 0.9],
  ],
);
pair(
  'mrv-c1-covariance',
  'Sum and difference',
  5,
  'Two amounts X and Y have variances 16 and 9. The variance of their sum is 37.',
  'Expand the sum variance. Twice the covariance equals 37 − 16 − 9 = 12.',
  [
    'Find their correlation.',
    'Divide the covariance by the product of the two standard deviations.',
    6 / 12,
    [0.25, 0.375, 0.75, 1],
  ],
  [
    'Find Cov(X + Y, X − Y).',
    'Expand both arguments. The cross-covariances cancel, leaving the difference in variances.',
    16 - 9,
    [6, 12, 13, 25],
  ],
);
pair(
  'mrv-d1-order-statistics',
  'Ranks on a unit interval',
  5,
  'Four independent bids are each uniform between 0 and 100.',
  'The count below a fixed bid b is binomial with four trials and probability b/100.',
  [
    'Find the probability the second smallest bid exceeds 40.',
    'At most one bid can be at or below 40. Add the zero and one counts.',
    0.6 ** 4 + 4 * 0.4 * 0.6 ** 3,
    [0.1296, 0.3456, 0.5248, 0.8704],
  ],
  [
    'Given all bids exceed 20, find the median of the maximum.',
    'On the restricted interval solve ((m − 20)/80)⁴ = 0.5.',
    20 + 80 * 0.5 ** 0.25,
    [60, 80, 84.0896, 90],
  ],
);
pair(
  'mrv-e1-linear-combinations',
  'Independent normal costs',
  5,
  'Independent normal variables X and Y have means 50 and 20 and standard deviations 6 and 4. Let D = X − 2Y.',
  'D is normal with mean 10 and variance 36 + 64 = 100.',
  [
    'Using Φ(1) = 0.841345, find the probability X is between 2Y and 2Y + 20.',
    'Standardize the bounds for D to −1 and 1. Use symmetry.',
    2 * 0.841345 - 1,
    [0.158655, 0.5, 0.841345, 0.9545],
  ],
  [
    'Find the value d for which P(D > d) = 0.05. Use a 95th percentile z of 1.645.',
    'Shift the normal percentile by the mean and scale it by SD.',
    10 + 16.45,
    [6.45, 16.45, 19.87, 29.6],
  ],
);
pair(
  'mrv-e2-linear-moments',
  'Minimum variance',
  6,
  'X and Y have the same mean. Their variances are 4 and 9 and their covariance is 1. A forecast is wX + (1 − w)Y.',
  'Expand the variance including twice the cross term. The result is 11w² − 16w + 9.',
  [
    'Which weight w minimizes forecast variance?',
    'Set 22w − 16 equal to zero. The quadratic opens upward.',
    8 / 11,
    [0.5, 3 / 11, 4 / 13, 9 / 13],
  ],
  [
    'Find the minimum possible forecast variance.',
    'Complete the square. The constant left over is 9 − 64/11.',
    35 / 11,
    [2.25, 36 / 13, 3.75, 4],
  ],
);
pair(
  'mrv-f1-central-limit-theorem',
  'Approximate a portfolio',
  5,
  'A portfolio contains 144 independent identically distributed losses with mean 30 and standard deviation 24. Use a normal approximation.',
  'The aggregate mean is 4320 and its SD is 288. The sample mean has SD 2.',
  [
    'Using Φ(1.5) = 0.933193, find the chance the sample mean differs from 30 by more than 3.',
    'The tolerance is 1.5 standard errors. Add both tail probabilities.',
    2 * (1 - 0.933193),
    [0.066807, 0.866386, 0.933193, 0.9545],
  ],
  [
    'Estimate the 99th percentile of the aggregate using z = 2.326.',
    'Add 2.326 aggregate SDs to the aggregate mean.',
    4320 + 2.326 * 288,
    [4375.824, 4608, 4793.76, 4992],
  ],
);
export default bank;
