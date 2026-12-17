import { intro, attach } from './coaching.js';

import { getTopic } from './topics.js';
const modules = import.meta.glob('../problems/*.js');
const sectionModules = import.meta.glob('./content/section-questions/*.js');
// Authoring/audit metadata is not needed in saved browser sessions.
function studyQuestion({ verification, designBasis, ...problem }) {
  if (verification?.kind === 'symmetric-difference') {
    const { a, b, both } = verification;
    problem.regions = [a - both, both, b - both, 1 - a - b + both].map((x) => Math.round(1000 * x));
  }
  return problem;
}
export async function loadSectionProblems(sectionId) {
  const load = sectionModules[`./content/section-questions/${sectionId}.js`];
  if (!load) throw new Error(`No mixed question set for ${sectionId}`);
  return (await load()).default.map(studyQuestion).map(attach);
}
export async function loadProblems(topicId) {
  const load = modules[`../problems/${topicId}.js`];
  if (!load) throw new Error(`No practice set for ${topicId}`);
  const [foundation, challenges] = await Promise.all([load(), import('./content/challenges.js')]);
  const basics = foundation.default.map((problem, index) => ({
    ...problem,
    id: `${topicId}:${index}`,
    topicId,
  }));
  const starters = topicId === 'a1-set-functions' ? intro : [];
  return [...starters, ...basics, ...challenges.default[topicId].map(studyQuestion)].map(attach);
}

export async function loadExamBank() {
  const { default: bank } = await import('./content/exam-bank.js');
  return Object.entries(bank).flatMap(([topicId, problems]) => {
    const topic = getTopic(topicId);
    return problems.map((problem) => ({
      ...studyQuestion(problem),
      categoryId: topic.categoryId,
      sectionTitle: topic.sectionTitle,
      enrichment: topic.enrichment,
    }));
  });
}
