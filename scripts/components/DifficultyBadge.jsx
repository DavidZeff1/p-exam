import { getDifficulty } from '../difficulty.js';

export function DifficultyBadge({ problem }) {
  const score = getDifficulty(problem);
  return <span class="difficulty-badge" title="Estimated from the ideas and calculations involved. Ratings run from 1 (easiest) to 10 (hardest)."
    aria-label={`Estimated difficulty ${score} out of 10`}>Difficulty {score}/10</span>;
}
