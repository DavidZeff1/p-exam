import { getTopicSection, sectionQuestionsPath } from '../scripts/sections.js';
import { PracticeProblems } from '../scripts/components/PracticeProblems.jsx';

export function ChapterQuestions({ topic }) {
  const section = getTopicSection(topic.id);
  return (
    <>
      <h1 class="page-title">Questions · {topic.label}</h1>
      <PracticeProblems topicId={topic.id} mode="exam" />
      <details>
        <summary>How to practice and where to find official questions</summary>
        <p>
          Choose one answer from A to E. Aim for six minutes per question. Opening a hint or solution counts as help.
        </p>
        {topic.enrichment ? (
          <p class="understanding-note">
            This lesson is optional. The Exam P syllabus does not list the lognormal distribution by name.
          </p>
        ) : (
          <p class="understanding-note">
            Original SOA-style practice. Compare with{' '}
            <a
              href="https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              official SOA samples
            </a>{' '}
            and{' '}
            <a
              href="https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              solutions
            </a>
            .
          </p>
        )}
      </details>
      <p>
        <a href={`#/${sectionQuestionsPath(section.id)}`}>Practice all of section {section.letter}</a> — 40
        questions covering the whole section.
      </p>
    </>
  );
}
