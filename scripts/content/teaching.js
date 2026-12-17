export default {
  "a1-set-functions": {
    "scenario": "Three claims are worth 200 each. Why might one report show 3 and another show 600?",
    "intuition": "One person counts the claims. The other adds their amounts. Each rule takes a set of claims and returns one number. We call that rule a set function.",
    "method": "Identify the set first. Then ask what the rule measures.",
    "trap": "A count, a dollar total and a probability measure different things. Only the probability must stay between 0 and 1 in these examples.",
    "check": {
      "question": "Must every set function give a value between 0 and 1?",
      "choices": [
        "Yes, every set function is a probability.",
        "Yes. A set can only contain one outcome.",
        "No. A function that totals claim amounts can exceed 1."
      ],
      "answer": 2,
      "explanation": "Adding the three claim amounts gives 600. A probability must lie between 0 and 1, but a total can be much larger."
    },
    "setup": "Write down the members of the set. Apply the rule once to the whole set."
  },
  "a2-venn-diagrams": {
    "scenario": "A customer buys both home and auto insurance. Which part of a Venn diagram represents that customer?",
    "intuition": "Each circle represents a group. The overlap contains everyone who belongs to both. Each customer occupies exactly one region of the diagram.",
    "method": "Shade the regions that match the wording before adding any numbers.",
    "trap": "Adding both circle totals counts the overlap twice.",
    "check": {
      "question": "Where would you shade A but not B?",
      "choices": [
        "Inside the overlap.",
        "Inside A and outside B.",
        "Outside both circles."
      ],
      "answer": 1,
      "explanation": "Start with the entire circle for A. Remove its overlap with B. The remaining region is A ∩ Bᶜ."
    },
    "setup": "Fill in the overlap first. Subtract it from each circle total to find the two exclusive groups."
  },
  "a3-sample-space": {
    "scenario": "You record yes or no for each of two policies, depending on whether it had a claim. How many different records are possible?",
    "intuition": "The sample space lists every possible result. If you keep track of which policy had a claim, a claim on the first policy alone differs from a claim on the second alone.",
    "method": "Decide what counts as one complete outcome and list all possibilities.",
    "trap": "Listing outcomes does not make them equally likely.",
    "check": {
      "question": "For each of two policies, record whether it had a claim. How many outcomes are possible?",
      "choices": [
        "Four.",
        "Two.",
        "Three."
      ],
      "answer": 0,
      "explanation": "The four records are no/no, no/yes, yes/no and yes/yes. The middle two differ because the claim belongs to a different policy."
    },
    "setup": "Use one position for each policy. Write yes or no in each position and check that every possible result appears once."
  },
  "a4-events": {
    "scenario": "What does “at least one claim” include?",
    "intuition": "An event is the set of outcomes that meet a condition. One, two and three claims all qualify. Only zero claims fails the condition.",
    "method": "Translate the words into a list or inequality before calculating.",
    "trap": "“At least one” includes exactly one. “More than one” excludes it.",
    "check": {
      "question": "Which event is the complement of “at least one claim”?",
      "choices": [
        "No claims.",
        "Exactly one claim.",
        "Two claims."
      ],
      "answer": 0,
      "explanation": "The phrase “at least one” covers every positive count. The only count left is zero."
    },
    "setup": "Write the event and its opposite. If the opposite is easier to count, subtract its probability from 1."
  },
  "a5-probability-set-function": {
    "scenario": "How can you combine the probabilities of two events without counting anyone twice?",
    "intuition": "Probability assigns a number to each event. For events that cannot happen together, you can add their probabilities because the groups share no outcomes.",
    "method": "Check whether the events overlap before adding their probabilities.",
    "trap": "Two events can be independent and still happen together.",
    "check": {
      "question": "When can you add P(A) and P(B) to find P(A ∪ B) without making a correction?",
      "choices": [
        "Whenever A and B are independent.",
        "Whenever both probabilities are positive.",
        "When A and B are disjoint."
      ],
      "answer": 2,
      "explanation": "Disjoint events have no overlap. More generally, the sum works whenever P(A ∩ B) = 0."
    },
    "setup": "For two overlapping events, add their probabilities and subtract the probability of both once."
  },
  "a6-axioms-probability": {
    "scenario": "A table gives a probability for every possible outcome. How can you tell whether the table makes sense?",
    "intuition": "Each probability must be nonnegative. When the rows cover all possible outcomes and no outcome appears twice, the probabilities must add to 1.",
    "method": "Check the individual entries, then check that the rows cover every outcome exactly once.",
    "trap": "Each entry can look reasonable on its own even when the total exceeds 1.",
    "check": {
      "question": "The only possible outcomes have probabilities 0.2, 0.3 and 0.6. Is this a valid model?",
      "choices": [
        "Yes. Each entry is between zero and one.",
        "No. They sum to 1.1.",
        "Yes. There are three outcomes."
      ],
      "answer": 1,
      "explanation": "Each number is between 0 and 1, but together they add up to 1.1. The probabilities of all possible outcomes must add up to 1."
    },
    "setup": "For a missing entry, subtract the sum of the known probabilities from 1. Check that the result is between 0 and 1."
  },
  "b1-counting-principles": {
    "scenario": "A customer can choose one of three deductibles and one of two coverage levels. How many policies can you offer?",
    "intuition": "Each deductible can go with either coverage level. That gives two choices for each of three starting points, or six policies.",
    "method": "Multiply the number of choices at each stage when every earlier choice leaves the same number of options.",
    "trap": "A restriction can change how many choices remain.",
    "check": {
      "question": "You can pair each of three deductibles with either of two coverage levels. How many policies can you offer?",
      "choices": [
        "Five.",
        "Nine.",
        "Six."
      ],
      "answer": 2,
      "explanation": "Each deductible gives you two options. That makes 2 + 2 + 2 = 6 policies."
    },
    "setup": "Draw a branch for each first choice. If the branches have different numbers of endings, count each branch separately and add."
  },
  "b2-permutations": {
    "scenario": "Five people apply for president and treasurer. How many ways can you fill the two roles?",
    "intuition": "There are five choices for president. Once you choose a president, four people remain for treasurer. Swapping the two people changes the result.",
    "method": "Use a permutation when the positions have different roles or the order matters.",
    "trap": "Allowing one person to fill both roles would change the count.",
    "check": {
      "question": "If the president and treasurer trade roles, does the assignment change?",
      "choices": [
        "No. The same people are selected.",
        "Yes. The roles are different.",
        "Only if the people have different ages."
      ],
      "answer": 1,
      "explanation": "The people stay the same, but each person now has a different job. Order matters when you fill distinct roles."
    },
    "setup": "Write one space for each role and multiply the number of choices left for each space."
  },
  "b3-combinations": {
    "scenario": "Five people volunteer for a two-person committee. How many different committees can you form?",
    "intuition": "Choosing Ana then Ben gives the same committee as choosing Ben then Ana. Counting both orders would count each pair twice.",
    "method": "Use a combination when only group membership matters.",
    "trap": "An ordered list counts the same group once for every possible arrangement.",
    "check": {
      "question": "Do the lists A, B, C and C, A, B describe different committees if everyone has the same role?",
      "choices": [
        "Yes. Every ordering is a different committee.",
        "No. Membership is the same.",
        "Only if selection is without replacement."
      ],
      "answer": 1,
      "explanation": "You can list three people in 3 × 2 × 1 = 6 orders. All six lists describe the same committee."
    },
    "setup": "Count ordered selections, then divide by the number of ways to arrange the selected members."
  },
  "b4-combinatorial-probability": {
    "scenario": "If you draw two files at random, how likely are you to find exactly one error?",
    "intuition": "Count all possible pairs. Then count pairs with one incorrect file and one correct file. The fraction works because every pair has the same chance of selection.",
    "method": "Divide the number of favorable outcomes by the total number of equally likely outcomes.",
    "trap": "A numerator that counts ordered draws cannot be compared directly with a denominator that counts unordered pairs.",
    "check": {
      "question": "Can you count the favorable pairs in order and the possible pairs without regard to order?",
      "choices": [
        "No. Both counts must use the same rule.",
        "Yes. The division always corrects for order.",
        "Yes, if the numerator is smaller."
      ],
      "answer": 0,
      "explanation": "Count pairs the same way in both places. Otherwise a pair like AB and BA could count twice in the numerator and only once in the denominator."
    },
    "setup": "Choose one counting rule for both totals. For exactly one error, choose one file from each group."
  },
  "c1-independent-events": {
    "scenario": "If you know a customer bought auto insurance, does that change the chance they bought home insurance?",
    "intuition": "Two events are independent when learning that one happened leaves the chance of the other unchanged. This gives a direct test using their overlap.",
    "method": "Compare the probability of both events with the product of their separate probabilities.",
    "trap": "Events that cannot happen together are dependent if each has a positive probability.",
    "check": {
      "question": "Two independent events each have probability 0.5. Can they be disjoint?",
      "choices": [
        "Yes. Independent events cannot occur together.",
        "No. Their intersection must have probability 0.25.",
        "Yes. Their union must have probability 1."
      ],
      "answer": 1,
      "explanation": "Independence gives P(A ∩ B) = 0.5 × 0.5 = 0.25. Disjoint events would have an overlap of zero."
    },
    "setup": "Multiply the two individual probabilities. Compare the result with the given probability of both events."
  },
  "c2-independent-trials": {
    "scenario": "How likely is at least one claim across several independent policies?",
    "intuition": "The opposite outcome is often easier to calculate. Every policy must have no claim. Independence lets you multiply those individual probabilities.",
    "method": "For at least one success in independent trials, start with the chance of no successes.",
    "trap": "Adding the individual claim probabilities counts some outcomes more than once.",
    "check": {
      "question": "Each of n independent policies has a claim with probability p. What is the chance that none has a claim?",
      "choices": [
        "1 − pⁿ",
        "n × (1 − p)",
        "(1 − p)ⁿ"
      ],
      "answer": 2,
      "explanation": "Each policy has probability 1 − p of avoiding a claim. Independence lets you multiply that probability by itself n times."
    },
    "setup": "Find the chance that each trial fails. Multiply those chances, then subtract the product from 1."
  },
  "d1-mutually-exclusive": {
    "scenario": "Can a single die roll be both odd and even?",
    "intuition": "No outcome belongs to both groups. We call events like these mutually exclusive, or disjoint.",
    "method": "Look for a single outcome that would satisfy both conditions. If none exists, the events are disjoint.",
    "trap": "If two disjoint events each have positive probability, knowing one happened rules out the other.",
    "check": {
      "question": "Two disjoint events each have a positive probability. Are they independent?",
      "choices": [
        "Yes. Disjoint means independent.",
        "No.",
        "Always, if their probabilities are equal."
      ],
      "answer": 1,
      "explanation": "Once one event occurs, the other becomes impossible. Knowing the first event occurred changes the probability of the second."
    },
    "setup": "For disjoint events, the probability of both is zero. Add their probabilities to find the chance of either."
  },
  "d2-partitions": {
    "scenario": "Most customers are low risk. How much should a small high-risk group affect the overall claim rate?",
    "intuition": "A partition divides the population into groups. Every customer belongs to exactly one group. Larger groups contribute more customers to the overall rate.",
    "method": "Weight each group’s claim rate by its share of the population.",
    "trap": "A simple average gives a small group as much influence as a large one.",
    "check": {
      "question": "How do you combine claim rates for risk groups of different sizes?",
      "choices": [
        "Weight each rate by its class probability.",
        "Take their unweighted average.",
        "Add the rates directly."
      ],
      "answer": 0,
      "explanation": "Multiply each claim rate by the fraction of customers in that group. Add the results so that larger groups carry more weight."
    },
    "setup": "Multiply each group’s share by its claim rate. Add the results and check that the group shares total 1."
  },
  "e1-addition-rule": {
    "scenario": "How many customers have home insurance, auto insurance or both?",
    "intuition": "Adding the two totals counts customers with both policies twice. Subtracting the overlap once leaves each qualifying customer in the total once.",
    "method": "Use the addition rule when either event, including both, satisfies the question.",
    "trap": "“Exactly one” excludes the overlap entirely. “At least one” includes it.",
    "check": {
      "question": "Why do you subtract P(A ∩ B) when you calculate P(A ∪ B)?",
      "choices": [
        "It was counted twice.",
        "It is impossible.",
        "It must be independent."
      ],
      "answer": 0,
      "explanation": "A customer with both policies appears once in each total. Subtract the overlap once to count that customer exactly once."
    },
    "setup": "Add the two probabilities. Subtract the overlap once for at least one or twice for exactly one."
  },
  "e2-multiplication-rule": {
    "scenario": "What is the chance that a claim is filed and then approved?",
    "intuition": "Only filed claims can be approved. Start with the chance of filing, then use the approval rate among filed claims.",
    "method": "Multiply the probability of the first event by the probability of the second given the first.",
    "trap": "The overall approval rate can differ from the approval rate within a particular group.",
    "check": {
      "question": "If P(A) > 0, which formula always gives P(A ∩ B)?",
      "choices": [
        "P(A) × P(B given A)",
        "P(A) × P(B)",
        "P(A) + P(B)"
      ],
      "answer": 0,
      "explanation": "First find the fraction in A. Then take the fraction of that group that also belongs to B."
    },
    "setup": "Follow one path at a time. Write down which outcomes remain possible at the second step."
  },
  "e3-combined-problems": {
    "scenario": "A claim can reach approval through two different review processes. How do you combine them?",
    "intuition": "Calculate the chance of reaching approval along each path. If each claim follows just one path, you can add those probabilities.",
    "method": "Multiply along a path and add the probabilities of the separate paths that qualify.",
    "trap": "Adding paths that overlap would count some outcomes twice.",
    "check": {
      "question": "How do you find the probability of reaching a result by any of several mutually exclusive paths?",
      "choices": [
        "Add along each route, then multiply routes.",
        "Multiply every number in the whole tree.",
        "Multiply along each route, then add route probabilities."
      ],
      "answer": 2,
      "explanation": "Multiply along each path to find its probability. Add the path probabilities because only one path can occur."
    },
    "setup": "Draw the branches, label their probabilities and circle the endings that answer the question."
  },
  "f1-conditional-probability": {
    "scenario": "Among customers with auto insurance, how many also have home insurance?",
    "intuition": "The word “among” limits the group you are looking at. Everyone in the denominator has auto insurance. Only customers with both policies belong in the numerator.",
    "method": "Use the condition to choose the denominator. Then find the part of that group that meets the other requirement.",
    "trap": "Reversing the condition changes the group you divide by.",
    "check": {
      "question": "In P(A given B), which event determines the group you start with?",
      "choices": [
        "B.",
        "A.",
        "The union of A and B."
      ],
      "answer": 0,
      "explanation": "You already know B happened. Of the outcomes in B, keep the ones in A as well. This gives P(A ∩ B) / P(B)."
    },
    "setup": "For P(A given B), divide the probability of both events by the probability of B. This requires P(B) greater than zero."
  },
  "f2-bayes-theorem": {
    "scenario": "A fraud detector flags a claim. How likely is it that the claim is fraudulent?",
    "intuition": "A flag can come from a fraudulent claim or a legitimate one. Bayes’ theorem compares true flags with all flags, including false alarms.",
    "method": "Use Bayes’ theorem when you know how often each group produces a result and want the group given that result.",
    "trap": "A detector can catch most fraud and still produce many false alarms when fraud is rare.",
    "check": {
      "question": "A screening test catches some fraud and also flags some legitimate claims. If the true and false positive rates stay fixed and fraud becomes rarer, what happens to the share of flagged claims that are fraudulent?",
      "choices": [
        "It decreases.",
        "It increases.",
        "It stays equal to sensitivity."
      ],
      "answer": 0,
      "explanation": "Fewer fraudulent claims enter the flagged group. Legitimate claims now account for a larger share of the flags."
    },
    "setup": "Multiply each group’s share by its flag rate. Divide the fraudulent flags by the total flags."
  },
  "f3-law-total-probability": {
    "scenario": "How do you find the claim rate for a portfolio with several risk groups?",
    "intuition": "Every claim comes from some group. The law of total probability adds the contributions of groups that cover the whole population without overlap.",
    "method": "Use the group sizes and their separate event rates to calculate an overall probability.",
    "trap": "A rate within one group describes only that group.",
    "check": {
      "question": "What does one risk group contribute to the overall probability of a claim?",
      "choices": [
        "P(group given claim)",
        "P(claim given group)",
        "P(claim given group) × P(group)"
      ],
      "answer": 2,
      "explanation": "Multiply the chance of being in the group by the chance of having a claim within that group."
    },
    "setup": "Multiply each group’s probability by the event rate within it. Add those products."
  },
  "urv-a1-random-variables": {
    "scenario": "How can you turn a year of claim records into a single number?",
    "intuition": "A random variable assigns a number to each possible outcome. The same record can give you a claim count, a total cost or a largest loss, depending on the rule you choose.",
    "method": "Define what X measures and list the values it can take.",
    "trap": "Different outcomes can give the same value of X.",
    "check": {
      "question": "Must a random variable assign a different number to every outcome?",
      "choices": [
        "Yes.",
        "No.",
        "Only for discrete variables."
      ],
      "answer": 1,
      "explanation": "Two customers can file claims on different dates and still have the same claim count."
    },
    "setup": "Group all outcomes that lead to the same value and add their probabilities."
  },
  "urv-a2-pdf": {
    "scenario": "Can a probability density be greater than 1?",
    "intuition": "Yes. For a continuous variable, the area under the density curve gives probability. A narrow interval can have a tall curve and still have total area 1.",
    "method": "Use a probability density function (PDF) to find the probability of an interval by integrating over it.",
    "trap": "The height of the curve at a point is a density. A single exact value has probability zero under a continuous density.",
    "check": {
      "question": "Can a probability density be greater than 1?",
      "choices": [
        "Yes, if its total area is 1.",
        "No. Height is always probability.",
        "Only if some probabilities are negative."
      ],
      "answer": 0,
      "explanation": "A uniform density on (0, 0.5) has height 2. Its area is 2 × 0.5 = 1, so it is a valid density."
    },
    "setup": "Find where the density is positive. Integrate over the part of that range that satisfies the question."
  },
  "urv-a3-cdf": {
    "scenario": "What fraction of losses are at most 500?",
    "intuition": "The cumulative distribution function (CDF) adds up the probability of every value up to and including a cutoff. At 500, it includes a loss of exactly 500.",
    "method": "Use the CDF for “at most” questions or subtract two CDF values for an interval.",
    "trap": "At a jump in the CDF, including an endpoint can change the answer.",
    "check": {
      "question": "If a < b, which probability does F(b) − F(a) give?",
      "choices": [
        "P(a < X ≤ b)",
        "P(a ≤ X ≤ b)",
        "The density at b"
      ],
      "answer": 0,
      "explanation": "F(b) includes all values up to b. Subtracting F(a) removes a and everything below it, leaving b included."
    },
    "setup": "For values above a and at most b, subtract F(a) from F(b). For values above b, subtract F(b) from 1."
  },
  "urv-b1-discrete-uniform": {
    "scenario": "A ticket number is drawn uniformly from 2 through 6. How many numbers are possible?",
    "intuition": "The five numbers are 2, 3, 4, 5 and 6. A discrete uniform distribution gives each of them the same probability.",
    "method": "Count the equally likely values, including both endpoints.",
    "trap": "Subtracting the endpoints counts gaps between integers. There is one more integer than there are gaps.",
    "check": {
      "question": "How many integers are there from 2 through 6, including both ends?",
      "choices": [
        "Five.",
        "Four.",
        "Six."
      ],
      "answer": 0,
      "explanation": "List them to check your count. There are five values, 2, 3, 4, 5 and 6. The difference 6 − 2 counts only the gaps."
    },
    "setup": "For consecutive integers from a through b, divide the number that qualify by b − a + 1."
  },
  "urv-b2-binomial": {
    "scenario": "Out of ten policies, how many will have a claim this year?",
    "intuition": "Treat each policy as a yes-or-no trial. If the policies are independent and each has the same chance of a claim, the number with claims follows a binomial distribution.",
    "method": "Look for a fixed number of independent trials, two outcomes per trial and the same success probability each time.",
    "trap": "Drawing from a finite group without replacement usually changes the chance of success from one draw to the next.",
    "check": {
      "question": "When can you use a binomial distribution to count successes?",
      "choices": [
        "Trials stop at the first success.",
        "Sampling a finite population without replacement.",
        "A fixed number of independent trials with a common success probability."
      ],
      "answer": 2,
      "explanation": "You choose the number of trials in advance. Each trial is independent and has the same chance of success."
    },
    "setup": "Choose which trials succeed. Multiply by the probability of those successes and the remaining failures."
  },
  "urv-b3-geometric": {
    "scenario": "How many calls will it take to make the first sale?",
    "intuition": "With independent calls and the same chance of a sale each time, the waiting time in calls follows a geometric distribution.",
    "method": "Use the geometric model when you stop at the first success.",
    "trap": "Some questions count only failures. Others include the successful trial.",
    "check": {
      "question": "You count trials up to and including the first success. If you succeed immediately, what is the count?",
      "choices": [
        "Zero.",
        "Two.",
        "One."
      ],
      "answer": 2,
      "explanation": "The first trial counts because it produced the success. You had one trial and zero failures."
    },
    "setup": "For a first success on call k, require k − 1 failures followed by one success."
  },
  "urv-b4-negative-binomial": {
    "scenario": "How many calls will it take to make the third sale?",
    "intuition": "The third sale ends the experiment. Earlier calls must include exactly two sales. Their positions can vary, but the last call must be a sale.",
    "method": "Use the negative binomial model to count independent trials up to a specified number of successes at a constant success rate.",
    "trap": "The last success has a fixed position, so only the earlier successes can move.",
    "check": {
      "question": "You stop as soon as you reach r successes. What must the final trial be?",
      "choices": [
        "A success.",
        "A failure.",
        "Either outcome."
      ],
      "answer": 0,
      "explanation": "Just before the last trial you had r − 1 successes. Only a success can bring the count to r."
    },
    "setup": "For success number r on trial k, place r − 1 successes in the first k − 1 trials. Require success on trial k."
  },
  "urv-b5-hypergeometric": {
    "scenario": "You inspect five files from a box without putting any back. How many contain errors?",
    "intuition": "Each draw changes the contents of the box. The hypergeometric distribution counts how many selected items have a particular property.",
    "method": "Use this model for a random sample without replacement from a finite group with a known composition.",
    "trap": "Treating the draws as independent ignores the files already removed.",
    "check": {
      "question": "Which sampling method calls for a hypergeometric model when counting successes?",
      "choices": [
        "A constant probability on independent trials.",
        "Sampling without replacement from a finite population.",
        "Waiting for a first event."
      ],
      "answer": 1,
      "explanation": "Each draw removes an item. The fraction of successes left in the population can change, so the draws are dependent."
    },
    "setup": "Choose the required number from each group. Divide the product of those counts by the number of possible samples."
  },
  "urv-b6-poisson": {
    "scenario": "A claims desk receives an average of 12 claims per year. How many might arrive in three months?",
    "intuition": "A Poisson variable counts events in a fixed interval. For a constant arrival rate, the expected count grows in proportion to the length of the interval.",
    "method": "Use a Poisson count when events occur independently at a constant average rate in a Poisson process.",
    "trap": "An annual rate and a three-month expected count have different units.",
    "check": {
      "question": "Claims arrive at a constant average rate of 12 per year. How many do you expect in three months?",
      "choices": [
        "Twelve.",
        "Thirty-six.",
        "Three."
      ],
      "answer": 2,
      "explanation": "Three months is a quarter of a year. Multiply the annual average by 3/12 to get 3 claims."
    },
    "setup": "Multiply the rate by the length of the interval in matching units. Use that result as the Poisson mean."
  },
  "urv-c1-continuous-uniform": {
    "scenario": "A bus arrives uniformly over a 30-minute period. What is the chance it arrives in the first 10 minutes?",
    "intuition": "Intervals of the same length have the same probability. The first 10 minutes cover one third of the full waiting window.",
    "method": "Use the continuous uniform model when probability depends only on interval length within a fixed range.",
    "trap": "Any part of the requested interval outside the possible range contributes zero probability.",
    "check": {
      "question": "X is uniform on (0, 10). What is P(2 < X < 5)?",
      "choices": [
        "0.3.",
        "3.",
        "0.5."
      ],
      "answer": 0,
      "explanation": "Every interval of the same length has the same probability. Divide the length 5 − 2 = 3 by the full length 10."
    },
    "setup": "Divide the length of the qualifying interval by the length of the full range."
  },
  "urv-c2-exponential": {
    "scenario": "How long will you wait for the next claim to arrive?",
    "intuition": "In a constant-rate Poisson process, the time until the next arrival follows an exponential distribution. Waiting longer than t means there were no arrivals during that time.",
    "method": "Use an exponential waiting time for the next arrival in a Poisson process.",
    "trap": "The arrival rate counts events per unit of time. The mean waiting time is its reciprocal.",
    "check": {
      "question": "An exponential waiting time has rate λ. What is its mean?",
      "choices": [
        "1/λ",
        "λ",
        "λ²"
      ],
      "answer": 0,
      "explanation": "The rate tells you how many events occur per unit of time on average. Its reciprocal gives the average time per event."
    },
    "setup": "Multiply the rate by the waiting time. The probability of waiting longer is e raised to the negative of that product."
  },
  "urv-c3-gamma": {
    "scenario": "How long will you wait for the third arrival?",
    "intuition": "In a constant-rate Poisson process, the waiting time to the third arrival is the sum of three independent exponential waiting times. That sum follows a gamma distribution.",
    "method": "For the time to arrival number r, use shape r and the process rate.",
    "trap": "Some formulas use a rate and others use a scale. These parameters are reciprocals.",
    "check": {
      "question": "A gamma distribution has scale 4. What is its rate?",
      "choices": [
        "0.25.",
        "4.",
        "16."
      ],
      "answer": 0,
      "explanation": "Rate and scale are reciprocals. Divide 1 by 4 to get 0.25."
    },
    "setup": "Identify the shape and the parameter convention. Multiply the shape by the scale or divide it by the rate to find the mean."
  },
  "urv-c4-beta": {
    "scenario": "How can you model the fraction of a loss that an insurer recovers?",
    "intuition": "A fraction ranges from 0 to 1. The two shape parameters of a beta distribution let the density concentrate near either end or in the middle.",
    "method": "Consider a beta distribution when the quantity is a continuous proportion.",
    "trap": "A percentage such as 65% must be entered as 0.65. A standard beta distribution has no point mass at either endpoint.",
    "check": {
      "question": "What values can a standard beta random variable take?",
      "choices": [
        "Between zero and one.",
        "Nonnegative integers.",
        "The whole real line."
      ],
      "answer": 0,
      "explanation": "A standard beta distribution models fractions between 0 and 1. To use a different interval, shift and scale the variable."
    },
    "setup": "For a beta mean, divide the first shape parameter by the sum of both shape parameters."
  },
  "urv-c5-normal": {
    "scenario": "Is a loss of 150 unusually large if the average loss is 100?",
    "intuition": "You also need to know how much losses vary. A z-score tells you how many standard deviations a value lies above or below its mean.",
    "method": "For a normal variable, convert the cutoff to a z-score and use the standard normal table.",
    "trap": "Divide by the standard deviation. If you are given the variance, take its square root first.",
    "check": {
      "question": "X has mean 10 and variance 4. What is the z-score for a value of 14?",
      "choices": [
        "One.",
        "Two.",
        "Four."
      ],
      "answer": 1,
      "explanation": "The standard deviation is √4 = 2. The value 14 is four units above the mean, or two standard deviations."
    },
    "setup": "Subtract the mean from the cutoff, then divide by the standard deviation. Check which side of the cutoff you need."
  },
  "urv-c6-lognormal": {
    "scenario": "A few unusually large losses pull the average far above the median. Could a lognormal model fit?",
    "intuition": "A positive variable is lognormal when its natural logarithm is normal. Working on the log scale makes normal probability calculations possible.",
    "method": "Take the natural logarithm of the cutoff before using the normal table.",
    "trap": "The average of the logarithms generally differs from the logarithm of the average.",
    "check": {
      "question": "If X is lognormal, which quantity do you convert to a z-score?",
      "choices": [
        "log X",
        "X",
        "X²"
      ],
      "answer": 0,
      "explanation": "The logarithm of X follows a normal distribution. Use the mean and standard deviation of log X to calculate the z-score."
    },
    "setup": "Use the mean and standard deviation of the logged values to calculate the z-score."
  },
  "urv-d1-conditional-discrete": {
    "scenario": "If you know a policy had a claim, how does the distribution of its claim count change?",
    "intuition": "Zero claims is no longer possible. The positive counts keep their relative probabilities, but together they now account for the entire group.",
    "method": "Keep the values that meet the condition and rescale their probabilities to total 1.",
    "trap": "Removing excluded values is only the first step. The remaining probabilities still need a new denominator.",
    "check": {
      "question": "After you condition on an event, what must the remaining probabilities add up to?",
      "choices": [
        "The original condition probability.",
        "One.",
        "Zero."
      ],
      "answer": 1,
      "explanation": "The event now includes every outcome you can still observe. Divide each remaining probability by the probability of the event so the new total is 1."
    },
    "setup": "Add the probabilities of all qualifying values. Divide each of those probabilities by that total."
  },
  "urv-d2-conditional-continuous": {
    "scenario": "You know a loss exceeds 500. How likely is it to exceed 800?",
    "intuition": "Every loss above 800 is also above 500. Compare the area above 800 with the area above 500, since only the latter group is still possible.",
    "method": "For a continuous variable, restrict the density to the allowed range and divide by the probability of that range.",
    "trap": "A condition changes which losses you consider. A deductible changes how much the insurer pays.",
    "check": {
      "question": "Suppose b > a and P(X > a) > 0. What is P(X > b given X > a)?",
      "choices": [
        "P(X > a) / P(X > b)",
        "P(X > b) / P(X > a)",
        "P(X > b) − P(X > a)"
      ],
      "answer": 1,
      "explanation": "Every value above b is already above a. Divide the probability above b by the probability above a to find the fraction that qualifies."
    },
    "setup": "Divide the area satisfying both conditions by the area satisfying the given condition."
  },
  "urv-e1-expected-value": {
    "scenario": "What would an insurer pay on average across many similar policies?",
    "intuition": "Expected value is a weighted average. Each possible payment contributes in proportion to how often it occurs. The average can fall between possible payments.",
    "method": "Use a sum for distinct outcomes or an integral for a continuous density.",
    "trap": "The most common payment can differ from the average payment.",
    "check": {
      "question": "Is E[X²] always equal to (E[X])²?",
      "choices": [
        "No.",
        "Yes.",
        "Only for continuous variables."
      ],
      "answer": 0,
      "explanation": "The difference E[X²] − (E[X])² is the variance. The two quantities are equal only when the variance is zero."
    },
    "setup": "Work out the payment for each loss first. Weight each payment by its probability or density."
  },
  "urv-e2-moments": {
    "scenario": "Why do we need the average of squared losses as well as the average loss?",
    "intuition": "Two portfolios can have the same mean and very different spreads. Squaring each loss gives unusually large losses more weight. The second moment helps measure that spread.",
    "method": "For a raw moment, raise each value to the required power before averaging.",
    "trap": "Squaring an average generally gives a different result from averaging the squares.",
    "check": {
      "question": "How do you find the variance from the first two raw moments?",
      "choices": [
        "E[X²] − E[X]",
        "(E[X])² − E[X²]",
        "E[X²] − (E[X])²"
      ],
      "answer": 2,
      "explanation": "The second raw moment is the average of the squares. Subtract the square of the average to get Var(X) = E[X²] − (E[X])²."
    },
    "setup": "Calculate the first and second raw moments. Subtract the square of the first from the second to get the variance."
  },
  "urv-e3-mode-median-percentiles": {
    "scenario": "What loss amount is large enough to cover 90% of losses?",
    "intuition": "The 90th percentile is the smallest cutoff with at least 90% of the probability at or below it. The median works the same way at 50%.",
    "method": "Use cumulative probability for a percentile. For the mode, look for the highest probability or density.",
    "trap": "The tallest point on a density curve need not split the area in half.",
    "check": {
      "question": "If the cumulative distribution function F is continuous and strictly increasing, which equation gives the 90th percentile q?",
      "choices": [
        "f(q)=0.9.",
        "E[X]=0.9.",
        "F(q)=0.9."
      ],
      "answer": 2,
      "explanation": "The 90th percentile is the point with 90% of the probability at or below it. F(q) measures exactly that probability."
    },
    "setup": "Read the CDF from left to right. Stop at the first value where it reaches or exceeds the requested probability."
  },
  "urv-f1-variance": {
    "scenario": "Two portfolios have the same average loss. Which one varies more?",
    "intuition": "Variance averages the squared distances from the mean. Squaring prevents values above and below the mean from canceling each other out.",
    "method": "Use variance to measure how widely values spread around the mean.",
    "trap": "Adding a fixed amount shifts every value equally, so it leaves the variance unchanged.",
    "check": {
      "question": "What is Var(3X + 5)?",
      "choices": [
        "9 Var(X)",
        "3 Var(X) + 5",
        "9 Var(X) + 25"
      ],
      "answer": 0,
      "explanation": "Adding 5 shifts every value equally. Multiplying by 3 triples each distance from the mean, so squared distances grow by a factor of 9."
    },
    "setup": "Find the mean of the squares and subtract the square of the mean. Check that the result is nonnegative."
  },
  "urv-f2-standard-deviation": {
    "scenario": "If losses are measured in dollars, how do you describe their spread in dollars?",
    "intuition": "Variance uses squared units. Taking its square root gives the standard deviation (SD), which has the same units as the losses.",
    "method": "Use standard deviation to express spread on the original measurement scale.",
    "trap": "Multiplying every loss by 3 triples the standard deviation and multiplies the variance by 9.",
    "check": {
      "question": "If the variance is 400, what is the standard deviation?",
      "choices": [
        "20.",
        "400.",
        "160000."
      ],
      "answer": 0,
      "explanation": "Take the square root of the variance. Since 20 × 20 = 400, the standard deviation is 20 in the original units."
    },
    "setup": "Calculate the variance first. Take its nonnegative square root."
  },
  "urv-f3-coefficient-variation": {
    "scenario": "How do you compare the spread of small auto claims with much larger property claims?",
    "intuition": "The coefficient of variation (CV) measures the standard deviation relative to a positive mean. A CV of 0.4 means the standard deviation is 40% of the mean.",
    "method": "Use the CV when the typical size differs across groups and you want to compare relative spread.",
    "trap": "Changing dollars to cents leaves the CV unchanged. Adding a fixed fee usually changes it.",
    "check": {
      "question": "If you double every positive loss, does the coefficient of variation (CV) change?",
      "choices": [
        "Yes. CV doubles.",
        "No.",
        "Yes. CV quadruples."
      ],
      "answer": 1,
      "explanation": "Both the standard deviation and the mean double. Dividing one by the other gives the same ratio."
    },
    "setup": "Divide the standard deviation by the positive mean. Use the same units for both."
  },
  "urv-g1-deductibles": {
    "scenario": "A loss is 800 and the ordinary deductible is 500. How much does the insurer pay?",
    "intuition": "The policyholder covers the first 500. The insurer pays the remaining 300. If the loss does not reach the deductible, the insurer pays zero.",
    "method": "For an ordinary deductible, subtract it from the loss and keep only a positive remainder.",
    "trap": "A franchise deductible works differently. Once the loss exceeds its threshold, the full loss may be covered.",
    "check": {
      "question": "The loss is 300 and the ordinary deductible is 500. How much does the insurer pay?",
      "choices": [
        "Negative 200.",
        "300.",
        "Zero."
      ],
      "answer": 2,
      "explanation": "The policyholder covers the first 500. The entire loss falls within the deductible, so the insurer pays zero."
    },
    "setup": "Compare the loss with the deductible. Use zero below the threshold and the excess above it."
  },
  "urv-g2-coinsurance": {
    "scenario": "A policyholder pays 20% of the covered amount. What share does the insurer pay?",
    "intuition": "The two shares must add to 100%. Here the insurer pays the remaining 80% of the amount covered by the policy.",
    "method": "Identify whose share the question gives before multiplying.",
    "trap": "A percentage of the amount above a deductible differs from the same percentage of the full loss.",
    "check": {
      "question": "The policyholder pays 20% of the covered amount. What share does the insurer pay?",
      "choices": [
        "80%.",
        "20%.",
        "100%."
      ],
      "answer": 0,
      "explanation": "The two shares add up to 100%. Subtract the policyholder’s 20% to get the insurer’s 80%."
    },
    "setup": "Apply the deductible as the contract specifies. Multiply the covered amount by the insurer’s share."
  },
  "urv-g3-benefit-limits": {
    "scenario": "What happens when the calculated payment exceeds the policy limit?",
    "intuition": "A payment cap sets the largest amount the insurer will pay. Once the cap is reached, a larger loss produces the same payment.",
    "method": "Compare the calculated payment with the cap and choose the smaller amount.",
    "trap": "A limit on the covered loss can give a different result from a limit on the final payment.",
    "check": {
      "question": "The contract caps the final payment at 3,000. Can the insurer pay more than 3,000 after coinsurance?",
      "choices": [
        "Yes, if the loss is large enough.",
        "No.",
        "Yes, if the deductible is zero."
      ],
      "answer": 1,
      "explanation": "The cap applies to the final amount. If the calculated payment is 3,500, the insurer pays only 3,000."
    },
    "setup": "Follow the contract in order. If the limit applies to the final payment, apply it after coinsurance."
  },
  "urv-g4-inflation": {
    "scenario": "If repair costs rise by 10%, will the insurer’s payments also rise by 10%?",
    "intuition": "A fixed deductible stays the same while the loss grows. On a loss of 1,000 with a deductible of 500, a 10% increase raises the payment from 500 to 600, a 20% increase.",
    "method": "Apply inflation to the amount named in the contract, then recalculate the payment.",
    "trap": "A fixed deductible or cap can change the percentage increase in the payment.",
    "check": {
      "question": "If losses rise by 10% and the deductible stays fixed, do all payments rise by 10%?",
      "choices": [
        "Always.",
        "Not generally.",
        "Only if d is positive."
      ],
      "answer": 1,
      "explanation": "With a loss of 1,000 and a deductible of 500, the payment is 500. When the loss rises to 1,100, the payment becomes 600. That is a 20% increase."
    },
    "setup": "Multiply the original loss by one plus the inflation rate. Apply the deductible, share and limit in the stated order."
  },
  "urv-h1-loss-variable": {
    "scenario": "How do you include policies with no claims when calculating average loss?",
    "intuition": "A policy with no loss contributes zero. A policy with a loss contributes the amount of that loss. The overall average depends on both the chance of a loss and its size.",
    "method": "Separate the probability of a positive loss from the average size of a positive loss.",
    "trap": "Averages across all policies include policies with no loss. Averages across positive losses exclude them.",
    "check": {
      "question": "A policy has a claim with probability p. Given a claim, the average loss is m. Otherwise the loss is zero. What is the average loss across all policies?",
      "choices": [
        "m",
        "p × m",
        "m / p"
      ],
      "answer": 1,
      "explanation": "The policies with claims contribute p × m. The others contribute (1 − p) × 0, so the overall average is p × m."
    },
    "setup": "Multiply the probability of a positive loss by the conditional mean of positive losses."
  },
  "urv-h2-payment-variable": {
    "scenario": "Can a loss be positive even when the insurer pays nothing?",
    "intuition": "Yes. A loss below a deductible costs the insurer nothing. A whole interval of different losses can therefore produce the same payment of zero.",
    "method": "Write a rule that turns each possible loss into the insurer’s payment.",
    "trap": "Even when loss amounts are continuous, payments can have positive probability at zero or at a cap.",
    "check": {
      "question": "Which losses produce a payment of zero under an ordinary deductible d?",
      "choices": [
        "Only the loss X=0.",
        "Losses at or below d.",
        "Only the loss X=d."
      ],
      "answer": 1,
      "explanation": "The insurer pays only the part above d. A loss exactly equal to d still produces a payment of zero."
    },
    "setup": "Split the loss range wherever the payment rule changes. Find the probability of each part."
  },
  "urv-h3-moments-loss-payment": {
    "scenario": "Why does the average payment rise when you leave out losses that lead to no payment?",
    "intuition": "The first average includes zeros. The second excludes them. Both use the same total paid, but the first divides it by more losses whenever some payments are zero.",
    "method": "Check whether the question asks about every loss or only positive payments.",
    "trap": "The second moment of a payment uses the square of the payment for each loss.",
    "check": {
      "question": "If Y is nonnegative and P(Y > 0) > 0, how do you find the mean among positive payments?",
      "choices": [
        "E[Y] / P(Y > 0)",
        "E[Y] × P(Y > 0)",
        "It always equals E[Y]."
      ],
      "answer": 0,
      "explanation": "Removing zero payments keeps the same total but reduces the number of payments in the average. Divide the overall mean by the fraction that are positive."
    },
    "setup": "Apply the payment rule before taking an average. For a mean per positive payment, divide the overall mean payment by the probability of a positive payment."
  },
  "mrv-a1-joint-distributions": {
    "scenario": "How likely are two claims and a total loss above 5,000 in the same year?",
    "intuition": "A joint distribution describes two quantities together. Each cell of a joint probability table gives the chance of one specific pair of values.",
    "method": "Identify the pairs that meet both conditions and add their probabilities.",
    "trap": "Multiplying two separate probabilities assumes independence unless one is already conditional.",
    "check": {
      "question": "How do you find P(X = x) in a joint probability table for X and Y?",
      "choices": [
        "Divide by the probability of Y.",
        "Multiply row and column totals.",
        "Sum over every possible Y value."
      ],
      "answer": 2,
      "explanation": "Keep X fixed at x and add the probabilities for every possible value of Y. This includes every way X can equal x."
    },
    "setup": "Mark the qualifying cells in a table. For a continuous model, draw the qualifying region before integrating."
  },
  "mrv-a2-conditional-distributions": {
    "scenario": "If you know the claim count, how does that change the possible total losses?",
    "intuition": "The known count limits you to one row or column of the joint table. The probabilities within that group must now add to 1.",
    "method": "Choose the row or column that matches the known value. Use its total as the denominator.",
    "trap": "Dividing by the wrong margin answers the reverse question.",
    "check": {
      "question": "Which probability goes in the denominator of P(X = x given Y = y)?",
      "choices": [
        "The marginal probability P(Y=y).",
        "P(X=x).",
        "The joint cell P(X=x,Y=y)."
      ],
      "answer": 0,
      "explanation": "Only outcomes with Y = y remain possible. Add their probabilities to get the total for the group you are conditioning on."
    },
    "setup": "Divide each selected cell by the total for the group you kept. The group must have positive probability."
  },
  "mrv-b1-joint-moments": {
    "scenario": "How can a table of paired values tell you the average of their product?",
    "intuition": "Each pair contributes its product times the probability of that pair. Adding all contributions gives the expected product.",
    "method": "For a joint moment, calculate the expression for each pair before averaging.",
    "trap": "Multiplying the separate means can give the wrong answer when the variables depend on each other.",
    "check": {
      "question": "Do X and Y have to be independent for you to calculate E[XY] from their joint table?",
      "choices": [
        "Yes.",
        "No.",
        "Only if X and Y are discrete."
      ],
      "answer": 1,
      "explanation": "Each cell already gives the probability of one pair. Multiply the two values by each other and by the cell probability, then add across cells."
    },
    "setup": "For each table cell, multiply its two values and its probability. Add across all cells."
  },
  "mrv-b2-conditional-variance": {
    "scenario": "Why might an entire portfolio vary more than its individual risk groups suggest?",
    "intuition": "Losses vary within each group, and average losses vary across groups. The law of total variance accounts for both sources of variation.",
    "method": "Add the weighted average of the group variances to the variance of the group means.",
    "trap": "Averaging group variances alone misses the differences between group means.",
    "check": {
      "question": "Does averaging the variances within groups always give the overall variance?",
      "choices": [
        "No. Variation in conditional means must also be included.",
        "Yes.",
        "Only when there are two groups."
      ],
      "answer": 0,
      "explanation": "Even if everyone in each group has the same loss, the group averages may differ. Include both the average within-group variance and the variance of the group means."
    },
    "setup": "List each group’s probability, mean and variance. Use the group probabilities in both parts of the calculation."
  },
  "mrv-c1-covariance": {
    "scenario": "Do large claims on one policy tend to come with large claims on another?",
    "intuition": "Covariance tracks whether two values tend to fall on the same side of their means. Correlation puts that relationship on a scale from −1 to 1 when both standard deviations are positive.",
    "method": "Use covariance to measure how two quantities move together. Use correlation to compare the strength of linear relationships.",
    "trap": "A correlation of zero can hide a curved relationship.",
    "check": {
      "question": "Does zero covariance prove that two variables are independent?",
      "choices": [
        "Yes.",
        "No.",
        "Yes, whenever both variables have finite variance."
      ],
      "answer": 1,
      "explanation": "Covariance measures linear association. For example, if X is uniform on (−1, 1) and Y = X², knowing X determines Y even though their covariance is zero."
    },
    "setup": "Subtract the product of the means from the mean of the products. For correlation, divide by both standard deviations."
  },
  "mrv-d1-order-statistics": {
    "scenario": "What is the chance that even the largest claim stays below a limit?",
    "intuition": "The largest claim stays below a limit only if every claim does. Ordering the observations turns a question about the maximum into a question about all the observations.",
    "method": "For the maximum, require every value to meet the cutoff. For the minimum, consider whether every value exceeds it.",
    "trap": "Count from the smallest value. The second largest is in position n − 1.",
    "check": {
      "question": "You have n independent observations with the same cumulative distribution function F. What is the chance that their maximum is at most x?",
      "choices": [
        "n × F(x)",
        "1 − F(x)ⁿ",
        "F(x)ⁿ"
      ],
      "answer": 2,
      "explanation": "Every observation must be at most x. Each meets that condition with probability F(x), so independence lets you multiply n copies of F(x)."
    },
    "setup": "For the kth smallest value to be at most x, at least k observations must be at most x. Count those observations."
  },
  "mrv-e1-linear-combinations": {
    "scenario": "How likely is one portfolio’s loss to exceed another’s?",
    "intuition": "Subtract the second loss from the first. The first loss is larger exactly when the difference is positive. For independent normal losses, that difference is also normal.",
    "method": "Rewrite the comparison as a sum or difference with a single cutoff.",
    "trap": "Subtracting independent variables still adds their variances. A negative coefficient becomes positive when squared.",
    "check": {
      "question": "If X and Y are independent, what is Var(X − Y)?",
      "choices": [
        "Var(X)+Var(Y).",
        "Var(X)-Var(Y).",
        "SD(X)+SD(Y)."
      ],
      "answer": 0,
      "explanation": "The coefficient of Y is −1. Squaring it gives 1, and independence makes the covariance term zero. The two variances add."
    },
    "setup": "Calculate the mean and variance of the difference, then standardize the cutoff if the difference is normal."
  },
  "mrv-e2-linear-moments": {
    "scenario": "What happens to the average and spread when a contract doubles a loss and adds a fixed fee?",
    "intuition": "Doubling each loss doubles its mean and standard deviation. The fee shifts the mean but leaves the distances between observations unchanged.",
    "method": "Use the original coefficients for the mean. Square the coefficients for each variance term.",
    "trap": "Combining dependent variables can introduce covariance terms.",
    "check": {
      "question": "Must X and Y be independent for E[X + Y] = E[X] + E[Y] to hold when both means are finite?",
      "choices": [
        "Yes.",
        "Only if the means are positive.",
        "No."
      ],
      "answer": 2,
      "explanation": "Each value contributes to the sum in full. You can average each variable separately and add the results even when the variables depend on each other."
    },
    "setup": "Calculate the mean first. For the variance, include the covariance terms unless you know they vanish."
  },
  "mrv-f1-central-limit-theorem": {
    "scenario": "Why are the average losses of large groups often easier to predict than individual losses?",
    "intuition": "When independent losses follow the same distribution and have finite variance, their average becomes less variable as the group grows. For large samples, a normal curve can approximate its distribution.",
    "method": "Use the central limit theorem to approximate a sum or average when its assumptions are reasonable.",
    "trap": "The standard deviation of a sum grows with sample size. The standard deviation of an average shrinks.",
    "check": {
      "question": "Each of n independent observations has standard deviation σ. What is the standard deviation of their average?",
      "choices": [
        "σ × √n",
        "σ / √n",
        "σ / n"
      ],
      "answer": 1,
      "explanation": "The sum has variance nσ². Dividing the sum by n divides its variance by n², giving σ²/n. Take the square root to get σ/√n."
    },
    "setup": "Decide whether the question asks for a sum or a mean. Multiply the individual standard deviation by √n for a sum or divide by √n for a mean."
  }
};
