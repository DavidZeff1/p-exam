import { LessonOpening } from '../scripts/components/LessonOpening.jsx';
export function SetFunctions() {
  return (
    <>
      <h1 class="page-title">A.1 Set Functions</h1>
      <p class="page-subtitle">Probability Fundamentals</p>

      <LessonOpening topicId="a1-set-functions" />

      <section class="definition-block">
        <h2>One example for all eight ideas</h2>
        <p>Six customers have policies with an insurer. Let A stand for customers with auto coverage
        and B for customers with home coverage. Each customer has an ID from 1 to 6.</p>
        <ul>
          <li>Customers 1, 2 and 3 have auto coverage (A).</li>
          <li>Customers 3, 4 and 5 have home coverage (B).</li>
          <li>Customer 6 has travel coverage only.</li>
        </ul>
        <p>Customer 3 belongs to both groups. Watch what happens to that customer as the shaded region changes.</p>
        <h2>Universal set (U or S)</h2>
        <div class="definition">
          <p>The universal set contains everyone or everything you are considering.</p>
        </div>
        <div class="intuition">
          <p>The rectangle includes all six customers, even customer 6. In probability, the set of all possible outcomes is called the sample space.</p>
        </div>
        <div class="visual">
          <svg viewBox="0 0 200 150" class="set-diagram">
            <rect x="10" y="10" width="180" height="130" fill="#e3f2fd" stroke="#1976d2" stroke-width="2" rx="5"/>
            <text x="100" y="80" text-anchor="middle" class="set-label">U (Universal Set)</text>
          </svg>
        </div>
      </section>

      <section class="definition-block">
        <h2>Union (A ∪ B)</h2>
        <div class="definition">
          <p>A union includes everyone in either group, including anyone in both.</p>
          <p class="formula">A ∪ B = {'{'}x : x ∈ A or x ∈ B{'}'}</p>
        </div>
        <div class="intuition">
          <p>Customers 1 through 5 have at least one of the two types of coverage. Count customer 3 once. In probability, “or” includes people with both.</p>
        </div>
        <div class="visual">
          <svg viewBox="0 0 200 150" class="set-diagram">
            <rect x="5" y="5" width="190" height="140" fill="#fafafa" stroke="#ccc" stroke-width="1" rx="3"/>
            <circle cx="75" cy="75" r="50" fill="#bbdefb" stroke="#1976d2" stroke-width="2" opacity="0.7"/>
            <circle cx="125" cy="75" r="50" fill="#bbdefb" stroke="#1976d2" stroke-width="2" opacity="0.7"/>
            <text x="55" y="75" text-anchor="middle" class="set-label-small">A</text>
            <text x="145" y="75" text-anchor="middle" class="set-label-small">B</text>
            <text x="100" y="140" text-anchor="middle" class="set-caption">A ∪ B (shaded region)</text>
          </svg>
        </div>
      </section>

      <section class="definition-block">
        <h2>Intersection (A ∩ B)</h2>
        <div class="definition">
          <p>An intersection includes only people who belong to both groups.</p>
          <p class="formula">A ∩ B = {'{'}x : x ∈ A and x ∈ B{'}'}</p>
        </div>
        <div class="intuition">
          <p>Only customer 3 has both types of coverage. This is the overlap between the circles.</p>
        </div>
        <div class="visual">
          <svg viewBox="0 0 200 150" class="set-diagram">
            <rect x="5" y="5" width="190" height="140" fill="#fafafa" stroke="#ccc" stroke-width="1" rx="3"/>
            <circle cx="75" cy="75" r="50" fill="none" stroke="#1976d2" stroke-width="2"/>
            <circle cx="125" cy="75" r="50" fill="none" stroke="#1976d2" stroke-width="2"/>
            <clipPath id="clipA">
              <circle cx="75" cy="75" r="50"/>
            </clipPath>
            <circle cx="125" cy="75" r="50" fill="#4caf50" opacity="0.6" clip-path="url(#clipA)"/>
            <text x="55" y="55" text-anchor="middle" class="set-label-small">A</text>
            <text x="145" y="55" text-anchor="middle" class="set-label-small">B</text>
            <text x="100" y="140" text-anchor="middle" class="set-caption">A ∩ B (green region)</text>
          </svg>
        </div>
      </section>

      <section class="definition-block">
        <h2>Complement (A′ or Aᶜ)</h2>
        <div class="definition">
          <p>The complement of A contains everyone in the universal set who falls outside A.</p>
          <p class="formula">A′ = {'{'}x ∈ U : x ∉ A{'}'}</p>
        </div>
        <div class="intuition">
          <p>Customers 4, 5 and 6 have no auto coverage. Customer 6 belongs here because the complement includes everyone outside A.</p>
        </div>
        <div class="visual">
          <svg viewBox="0 0 200 150" class="set-diagram">
            <rect x="5" y="5" width="190" height="140" fill="#ffcdd2" stroke="#c62828" stroke-width="1" rx="3"/>
            <circle cx="100" cy="75" r="45" fill="#fafafa" stroke="#1976d2" stroke-width="2"/>
            <text x="100" y="80" text-anchor="middle" class="set-label-small">A</text>
            <text x="30" y="30" text-anchor="middle" class="set-label-small">A′</text>
            <text x="100" y="140" text-anchor="middle" class="set-caption">A′ (red region)</text>
          </svg>
        </div>
      </section>

      <section class="definition-block">
        <h2>Set Difference (A \ B or A − B)</h2>
        <div class="definition">
          <p>Start with A and remove anyone who also belongs to B.</p>
          <p class="formula">A \ B = {'{'}x : x ∈ A and x ∉ B{'}'} = A ∩ B′</p>
        </div>
        <div class="intuition">
          <p>Begin with customers 1, 2 and 3. Remove customer 3 because that customer also has home coverage. Customers 1 and 2 remain.</p>
        </div>
        <div class="visual">
          <svg viewBox="0 0 200 150" class="set-diagram">
            <rect x="5" y="5" width="190" height="140" fill="#fafafa" stroke="#ccc" stroke-width="1" rx="3"/>
            <clipPath id="clipB">
              <circle cx="125" cy="75" r="50"/>
            </clipPath>
            <circle cx="75" cy="75" r="50" fill="#ff9800" stroke="#e65100" stroke-width="2" opacity="0.6"/>
            <circle cx="125" cy="75" r="50" fill="#fafafa" stroke="#1976d2" stroke-width="2"/>
            <circle cx="75" cy="75" r="50" fill="none" stroke="#e65100" stroke-width="2"/>
            <text x="50" y="75" text-anchor="middle" class="set-label-small">A\B</text>
            <text x="145" y="75" text-anchor="middle" class="set-label-small">B</text>
            <text x="100" y="140" text-anchor="middle" class="set-caption">A \ B (orange region)</text>
          </svg>
        </div>
      </section>

      <section class="definition-block">
        <h2>Symmetric Difference (A △ B)</h2>
        <div class="definition">
          <p>The symmetric difference includes everyone who belongs to exactly one group.</p>
          <p class="formula">A △ B = (A \ B) ∪ (B \ A) = (A ∪ B) \ (A ∩ B)</p>
        </div>
        <div class="intuition">
          <p>Customers 1 and 2 have auto coverage only. Customers 4 and 5 have home coverage only. These four customers have exactly one of the two types of coverage.</p>
        </div>
        <div class="visual">
          <svg viewBox="0 0 200 150" class="set-diagram">
            <rect x="5" y="5" width="190" height="140" fill="#fafafa" stroke="#ccc" stroke-width="1" rx="3"/>
            <circle cx="75" cy="75" r="50" fill="#ce93d8" stroke="#7b1fa2" stroke-width="2" opacity="0.6"/>
            <circle cx="125" cy="75" r="50" fill="#ce93d8" stroke="#7b1fa2" stroke-width="2" opacity="0.6"/>
            <clipPath id="clipAA">
              <circle cx="75" cy="75" r="50"/>
            </clipPath>
            <circle cx="125" cy="75" r="50" fill="#fafafa" clip-path="url(#clipAA)"/>
            <text x="50" y="75" text-anchor="middle" class="set-label-small">A</text>
            <text x="150" y="75" text-anchor="middle" class="set-label-small">B</text>
            <text x="100" y="140" text-anchor="middle" class="set-caption">A △ B (purple regions)</text>
          </svg>
        </div>
      </section>

      <section class="definition-block">
        <h2>Empty Set (∅)</h2>
        <div class="definition">
          <p>The empty set has no members.</p>
          <p class="formula">∅ = {'{'}{'}'}</p>
        </div>
        <div class="intuition">
          <p>Which customers have auto coverage and also lack auto coverage? No one can meet both conditions, so A ∩ A′ = ∅.</p>
        </div>
      </section>

      <section class="definition-block">
        <h2>Disjoint sets and mutually exclusive events</h2>
        <div class="definition">
          <p>Two sets are disjoint if they share no members. Events with this property are called mutually exclusive. In the diagram, let C and D be the two groups with just one type of coverage.</p>
          <p class="formula">C ∩ D = ∅</p>
        </div>
        <div class="intuition">
          <p>The original groups A and B overlap at customer 3. To get two disjoint groups, compare customers with only auto coverage (1 and 2) with customers with only home coverage (4 and 5).</p>
        </div>
        <div class="visual">
          <svg viewBox="0 0 200 150" class="set-diagram">
            <rect x="5" y="5" width="190" height="140" fill="#fafafa" stroke="#ccc" stroke-width="1" rx="3"/>
            <circle cx="55" cy="75" r="40" fill="#a5d6a7" stroke="#388e3c" stroke-width="2" opacity="0.7"/>
            <circle cx="145" cy="75" r="40" fill="#90caf9" stroke="#1976d2" stroke-width="2" opacity="0.7"/>
            <text x="55" y="80" text-anchor="middle" class="set-label-small">C</text>
            <text x="145" y="80" text-anchor="middle" class="set-label-small">D</text>
            <text x="100" y="140" text-anchor="middle" class="set-caption">Disjoint sets (no overlap)</text>
          </svg>
        </div>
      </section>

      <section class="key-properties">
        <h2>Four rules for combining sets</h2>
        <p>The letters below can represent any sets.</p>
        <div class="properties-grid">
          <div class="property">
            <h3>Commutative</h3>
            <p>You can swap the order of the sets.</p>
            <p>A ∪ B = B ∪ A</p>
            <p>A ∩ B = B ∩ A</p>
          </div>
          <div class="property">
            <h3>Associative</h3>
            <p>When the operation stays the same, you can regroup the sets.</p>
            <p>(A ∪ B) ∪ C = A ∪ (B ∪ C)</p>
            <p>(A ∩ B) ∩ C = A ∩ (B ∩ C)</p>
          </div>
          <div class="property">
            <h3>Distributive</h3>
            <p>Apply the outside operation to each set in the parentheses.</p>
            <p>A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)</p>
            <p>A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)</p>
          </div>
          <div class="property">
            <h3>De Morgan’s laws</h3>
            <p>To take the complement, switch “or” and “and” and take the complement of each set.</p>
            <p>(A ∪ B)′ = A′ ∩ B′</p>
            <p>(A ∩ B)′ = A′ ∪ B′</p>
          </div>
        </div>
      </section>
    </>
  )
}
