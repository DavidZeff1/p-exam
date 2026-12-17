import hints from './content/method-hints.js';

export function methodHint(skills) {
  return hints[skills.join(', ')] ?? skills.join(' → ');
}

// Old sessions store verbatim prompts as answer keys and keep copies of
// solutions. Edit the shared templates at display time so both versions match.
const passages = new Map([
  [
    'This is the probability of exactly one before restricting to the union.',
    'You found the share of all claims involving exactly one event. The question only includes claims with at least one event. Divide your result by the probability of that smaller group.',
  ],
  [
    'This gives both events conditional on the union.',
    'This is the share of qualifying claims with both events. Subtract it from 1 to get the share with exactly one.',
  ],
  [
    'This includes the intersection as well as the A-only region.',
    'This counts all property damage claims. Remove claims that also involve injury, then include claims with injury alone.',
  ],
  [
    'This includes the intersection as well as the B-only region.',
    'This counts all injury claims. Remove claims that also involve property damage, then include claims with property damage alone.',
  ],
  [
    'This is the probability of none before conditioning; divide by P(not A).',
    'You found the probability that none of the events occurs. Divide by the probability that A does not occur to account for the condition.',
  ],
  [
    'This is the condition probability, not the conditional numerator divided by it.',
    'This gives the denominator. Divide the probability that none of the events occurs by this number.',
  ],
  [
    'The triple intersection must be included once with the correct sign in inclusion–exclusion.',
    'When you subtract the three pairwise overlaps, you remove the entire center. Add the center back once to find the union.',
  ],
  [
    'Inclusion–exclusion gives the union: add the three marginal probabilities, subtract the three pair intersections, and add the triple intersection.',
    'Use inclusion–exclusion to find the chance of at least one event. Add the three probabilities, subtract each pairwise overlap, then add back the overlap of all three.',
  ],
  [
    'First solve the conditional ratio, then normalize all four outcome masses.',
    'Use the conditional probability to find k. Then choose c so the four probabilities add up to 1.',
  ],
  [
    'Start with the sum of the three marginal probabilities.',
    'Start by adding the probabilities of A, B and C.',
  ],
  [
    'Multiply each class share by its corresponding renewal probability. The neither class contributes zero.',
    'Multiply the share of customers in each group by its renewal rate. Customers with neither policy cannot renew.',
  ],
  [
    'Split the sample space into its eight disjoint Venn regions. Each pair intersection includes the triple intersection.',
    'Draw three overlapping circles. Start in the center. Each pairwise overlap includes customers who have all three forms of coverage.',
  ],
  [
    'Expand the covariance using bilinearity. Cross terms involving independent errors vanish.',
    'Expand the covariance one term at a time. Terms involving independent errors are zero, so focus on the variable the two expressions share.',
  ],
  [
    'Use no-claim probabilities within each class, the complements of the supplied claim probabilities.',
    'For each class, subtract the claim probability from 1 to find the probability of no claim.',
  ],
  [
    'For independent lifetimes, device survival is the product of both component survival functions.',
    'The device lasts only if both components last. Their lifetimes are independent, so multiply their survival probabilities.',
  ],
]);

export function learnerText(source) {
  if (source.startsWith('Break the solution into: ')) {
    const key = source.slice('Break the solution into: '.length, -1);
    return hints[key] ?? 'Review these ideas first. ' + key + '.';
  }
  if (passages.has(source)) return passages.get(source);
  // Reuse the original math verbatim in these two longer prompts.
  if (source.includes('$')) {
    const values = source.match(/\$[0-9.]+\$/g) ?? [];
    if (
      values.length === 3 &&
      source.startsWith('An insurer classifies each auto claim according to whether')
    )
      return `An auto claim may involve injury, property damage, both or neither. The probability of at most one of these is ${values[0]}. The probability of neither is ${values[1]}, and the probability of injury is ${values[2]}. What is the probability of property damage?`;
    if (
      values.length === 5 &&
      source.startsWith(
        'A homeowners insurer offers three optional endorsements: flood, earthquake, and identity theft.',
      )
    )
      return `An insurer offers flood, earthquake and identity theft coverage. For a random customer, the chance of having neither flood nor earthquake coverage is ${values[0]}. For neither flood nor identity theft it is ${values[1]}, and for neither earthquake nor identity theft it is ${values[2]}. The chance of having no coverage among these three is ${values[3]}, and the chance of all three is ${values[4]}. What is the probability of exactly two?`;
    return source;
  }
  return source
    .replace(
      'A probability set function assigns masses c, 2c, kc, and (k+1)c to four exhaustive disjoint outcomes ω1, ω2, ω3, ω4.',
      'There are four possible outcomes ω1, ω2, ω3, ω4. Their probabilities are c, 2c, kc, and (k+1)c, respectively.',
    )
    .replace(
      'The conditional ratio is k/(2+k)=',
      'Only outcomes ω2 and ω3 remain. The chance of ω3 among them is kc/(2c + kc). Cancel c to get k/(2 + k) = ',
    )
    .replace('; solving gives k=', '. Solving for k gives k = ')
    .replace('Normalize the four masses: ', 'The four probabilities must add up to 1. Substitute k into ')
    .replace('Normalize the probabilities: ', 'The probabilities must add up to 1. Set ')
    .replace(
      'Three coverage events A, B, C satisfy ',
      'Let A, B and C represent three types of coverage. The insurer reports ',
    )
    .replace(
      'First recover P(A∩B∩C)',
      'Multiply the probability of A and B by the probability of C given both. This gives P(A∩B∩C)',
    )
    .replace(
      'The probability of none is ',
      'Subtract the union from 1. The probability that none occurs is ',
    )
    .replace('The probability of not A is ', 'The probability that A does not occur is ')
    .replace(
      'None is contained in not A, so the requested conditional probability is ',
      'Every case with no events also satisfies the condition that A does not occur. Divide the first probability by the second to get ',
    )
    .replace(
      'A claim may involve property damage A, bodily injury B, both, or neither.',
      'A claim can involve property damage (A), bodily injury (B), both or neither.',
    )
    .replace(
      'Given that at least one of A and B occurs, calculate the probability that exactly one occurs.',
      'Among claims involving at least one of these events, what fraction involve exactly one?',
    )
    .replace(
      'The union has probability ',
      'Subtract the probability of neither event from 1. The probability of at least one event is ',
    )
    .replace(
      'Exactly one has probability ',
      'Adding the two totals counts the overlap twice. Remove both copies to keep only claims with exactly one event. This gives ',
    )
    .replace(
      'Divide by the union probability to obtain ',
      'Divide by the probability of at least one event. Among the qualifying claims, the fraction with exactly one event is ',
    )
    .replace(
      'A homeowners portfolio offers endorsements A, B, and C.',
      'Homeowners can add three optional coverages, called endorsements A, B and C.',
    )
    .replace(
      'The requested region or disjoint union of regions has probability ',
      'Add the probabilities of the regions that meet the condition to get ',
    )
    .replace(
      'The disjoint class shares are auto-only ',
      'Subtract the overlap from each total to form four groups. Their shares are auto only ',
    )
    .replace('The observed history likelihoods are ', 'The probabilities of this sequence of claims are ')
    .replace(
      'The H posterior is ',
      'After accounting for the observed claims, the probability of class H is ',
    )
    .replace(
      'Divide numerator by condition probability: ',
      'Divide by the probability of the given event to get ',
    )
    .replace(
      'System operation includes exactly two operating components and all three.',
      'The system works if exactly two components work or all three work.',
    )
    .replace('The condition probability is ', 'The probability of the given event is ')
    .replace(
      'Both the zero atom and the cap atom are excluded.',
      'Exclude payments of zero and payments exactly at the cap.',
    )
    .replace(/Payment has mass ([\d.]+) at zero\./, 'The probability of a zero payment is $1.')
    .replace('Insurer payment is ', 'The insurer pays ')
    .replace('Calculate insurer payment', 'Calculate the insurer’s payment')
    .replace('Calculate expected ', 'Calculate the expected ')
    .replace('Calculate the probability policy ', 'Calculate the probability that policy ')
    .replace('Calculate the probability at least ', 'Calculate the probability that at least ')
    .replace(
      'A set function assigns to a collection of claims the sum of their amounts.',
      'A set function adds the amounts of all claims in a group.',
    )
    .replace(
      'Three disjoint exhaustive events',
      'Three events that cannot overlap and cover all possible outcomes',
    )
    .replaceAll('A intersection B', 'A∩B')
    .replaceAll('A union B', 'A∪B')
    .replaceAll('<=', '≤')
    .replaceAll('>=', '≥')
    .replace(
      /Given no (\d+th) arrival by hour (\d+), calculate the probability it is still absent at hour (\d+)\./,
      'Given that the $1 arrival occurs after hour $2, what is the probability it occurs after hour $3?',
    )
    .replace(/\b(\d+)th\b/g, (word, n) => {
      if (n % 100 >= 11 && n % 100 <= 13) return word;
      return n + (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th');
    })
    .replace('Round your answer to four decimal places.', 'Round to four decimal places.')
    .replace(
      /Round to four (?:decimals|decimal places) (?:when|if) needed\./,
      'If needed, round to four decimal places.',
    );
}
