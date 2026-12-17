import { useState } from 'preact/hooks';
import { LearningLab } from './LearningLabs.jsx';

const round = (n) => Number(n.toFixed(4));
function Range({ label, value, set, min = 1, max = 8, step = 1 }) {
  return (
    <label class="lab-slider">
      <span>
        {label}
        <strong>{value}</strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onInput={(e) => set(+e.currentTarget.value)}
      />
    </label>
  );
}
const groups = {
  'A only': [0],
  Both: [1],
  'B only': [2],
  'At least one': [0, 1, 2],
  'Exactly one': [0, 2],
  Neither: [3],
  'Outside A': [2, 3],
};
export function Regions({ counts = [30, 30, 15, 25], conditional = false }) {
  const [event, set] = useState(conditional ? 'Exactly one' : 'At least one');
  const [given, restrict] = useState(conditional);
  const total = counts.reduce((a, b) => a + b);
  const den = total - (given ? counts[3] : 0);
  const hit = (i) => groups[event].includes(i) && (!given || i !== 3);
  const n = counts.reduce((s, x, i) => s + (hit(i) ? x : 0), 0);
  const fill = (i) => (hit(i) ? '#69d1b4' : '#e0e9ef');
  return (
    <div class="experiment">
      <div class="row">
        {Object.keys(groups).map((k) => (
          <button class="problem-action" aria-pressed={k === event} onClick={() => set(k)}>
            {k}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 380 191"
        role="img"
        aria-label={'A only, both, B only, neither: ' + counts.join(', ')}
      >
        <rect x="2" y="2" width="376" height="187" rx="10" fill={given ? '#b9bfc4' : fill(3)} />
        <circle cx="140" cy="96" r="78" fill={fill(0)} />
        <circle cx="240" cy="96" r="78" fill={fill(2)} />
        <path d="M190 36.13 A78 78 0 0 1 190 155.87 A78 78 0 0 1 190 36.13" fill={fill(1)} />
        {[140, 240].map((x) => (
          <circle cx={x} cy="96" r="78" fill="none" stroke="#335466" strokeWidth="2" />
        ))}
        <g fill="#16384a" textAnchor="middle" fontSize="15">
          <text x="114" y="76">
            A only
          </text>
          <text x="265" y="76">
            B only
          </text>
          <text x="190" y="76">
            Both
          </text>
          {[114, 190, 265].map((x, i) => (
            <text x={x} y="109" fontSize="20" fontWeight="700">
              {counts[i]}
            </text>
          ))}
          <text x="323" y="176" textDecoration={given ? 'line-through' : 'none'}>
            Neither {counts[3]}
          </text>
        </g>
      </svg>
      <label>
        <input type="checkbox" checked={given} onChange={(e) => restrict(e.currentTarget.checked)} /> Given at
        least one occurs
      </label>
      <p aria-live="polite">
        <strong>
          {event} · {n} / {den} = {round(n / den)}
        </strong>{' '}
        {given
          ? 'Exclude the ' + counts[3] + ' outside both circles. Count only those inside at least one circle.'
          : 'All ' + total + ' outcomes are eligible.'}
      </p>
    </div>
  );
}
function Count({ id }) {
  const [n, set] = useState(5),
    [ordered, toggle] = useState(id.includes('permut'));
  const pairs = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) =>
      i === j || (!ordered && i > j) ? '' : String.fromCharCode(65 + i, 65 + j),
    ),
  )
    .flat()
    .filter(Boolean);
  return (
    <>
      <Range label="Available files" value={n} min={3} max={7} set={set} />
      <label>
        <input type="checkbox" checked={ordered} onChange={() => toggle(!ordered)} /> Assign distinct roles to
        the two files
      </label>
      <div class="tokens">
        {pairs.map((p) => (
          <span>{p}</span>
        ))}
      </div>
      <p>
        {ordered ? 'AB and BA are different.' : 'AB and BA describe the same pair.'} {n} × {n - 1}
        {ordered ? '' : ' ÷ 2'} = <strong>{pairs.length}</strong>.
      </p>
    </>
  );
}
function Joint() {
  const [row, set] = useState(0),
    [joint, toggle] = useState(false);
  const w = [
      [12, 6, 2],
      [5, 10, 15],
      [3, 12, 35],
    ],
    total = w[row].reduce((a, b) => a + b);
  return (
    <>
      <p>This table shows 100 observations. Select a row to focus on that group.</p>
      <table>
        <thead>
          <tr>
            <th>X ↓ / Y →</th>
            <th>0</th>
            <th>1</th>
            <th>2</th>
            <th>All</th>
          </tr>
        </thead>
        <tbody>
          {w.map((a, i) => (
            <tr class={i === row ? 'hot' : ''}>
              <td>
                <button class="problem-action" aria-pressed={i === row} onClick={() => set(i)}>
                  X = {i}
                </button>
              </td>
              {a.map((x) => (
                <td>{x}</td>
              ))}
              <td>{a.reduce((s, b) => s + b)}</td>
            </tr>
          ))}
          <tr>
            <th>All</th>
            <td>20</td>
            <td>28</td>
            <td>52</td>
            <td>100</td>
          </tr>
        </tbody>
      </table>
      <label>
        <input type="checkbox" checked={joint} onChange={() => toggle(!joint)} /> Condition on X = {row}
      </label>
      <p>
        {joint ? 'P(Y = 2 | X = ' + row + ')' : 'P(X = ' + row + ', Y = 2)'} = {w[row][2]} /{' '}
        {joint ? total : 100} = {round(w[row][2] / (joint ? total : 100))}.
      </p>
      <p>
        Row mean of Y = (1 × {w[row][1]} + 2 × {w[row][2]}) / {total} ={' '}
        {round((w[row][1] + 2 * w[row][2]) / total)}.
      </p>
    </>
  );
}
function Distribution({ id }) {
  const [n, set] = useState(6),
    [x, change] = useState(3),
    [p, setP] = useState(0.4);
  const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1)),
    C = (a, b) => (b < 0 || a < b ? 0 : fact(a) / (fact(b) * fact(a - b)));
  const poisson = id.includes('poisson'),
    negative = id.includes('negative'),
    geo = id.includes('geometric') && !id.includes('hyper'),
    hyper = id.includes('hyper'),
    uni = id.includes('uniform');
  const fixed = !poisson && !geo && !negative;
  const min = negative ? 3 : geo || uni ? 1 : 0,
    max = fixed ? n : Math.max(14, n * 3),
    k = Math.min(max, Math.max(min, x));
  const prob = (i) =>
    poisson
      ? (Math.exp(-n) * n ** i) / fact(i)
      : hyper
        ? (C(5, i) * C(7, n - i)) / C(12, n)
        : geo
          ? p * (1 - p) ** (i - 1)
          : negative
            ? C(i - 1, 2) * p ** 3 * (1 - p) ** (i - 3)
            : uni
              ? 1 / n
              : C(n, i) * p ** i * (1 - p) ** (n - i);
  const data = Array.from({ length: max - min + 1 }, (_, i) => prob(i + min)),
    peak = Math.max(...data);
  const mean = poisson
    ? n
    : hyper
      ? (n * 5) / 12
      : geo
        ? 1 / p
        : negative
          ? 3 / p
          : uni
            ? (n + 1) / 2
            : n * p;
  const variance = poisson
    ? n
    : hyper
      ? (((((n * 5) / 12) * 7) / 12) * (12 - n)) / 11
      : geo
        ? (1 - p) / p ** 2
        : negative
          ? (3 * (1 - p)) / p ** 2
          : uni
            ? (n * n - 1) / 12
            : n * p * (1 - p);
  return (
    <>
      <p>
        {poisson
          ? 'Count arrivals during one period.'
          : negative
            ? 'Stop at the third success. The last trial counts as a success.'
            : geo
              ? 'Stop on the first success. Each extra trial requires another failure.'
              : hyper
                ? 'Draw without replacement from five red and seven blue balls. Count red balls.'
                : uni
                  ? 'Each integer from 1 to n has the same probability.'
                  : 'Count successes in independent trials with equal probability. The mean is the balance point.'}
      </p>
      <div class="lab-controls">
        {!negative && !geo && (
          <Range
            label={poisson ? 'Mean arrivals' : hyper ? 'Draws' : uni ? 'Upper endpoint' : 'Trials'}
            value={n}
            set={set}
            min={2}
            max={10}
          />
        )}
        {!poisson && !uni && !hyper && (
          <Range label="Chance of success" value={p} set={setP} min={0.1} max={0.9} step={0.05} />
        )}
        <Range label="Outcome k" value={k} set={change} min={min} max={max} />
      </div>
      <div class="hist">
        {data.map((v, i) => (
          <button
            title={'P(X = ' + (i + min) + ') = ' + round(v)}
            aria-pressed={i + min === k}
            onClick={() => change(i + min)}
          >
            <span style={{ height: (100 * v) / peak + 'px' }} />
            {i + min}
          </button>
        ))}
      </div>
      <p>
        P(X = {k}) = <b>{round(prob(k))}</b> · P(X ≤ {k}) ={' '}
        {round(data.slice(0, k - min + 1).reduce((s, v) => s + v, 0))}
      </p>
      <p>
        Mean {round(mean)} · Variance {round(variance)} · SD {round(Math.sqrt(variance))}
        {!fixed && ' · The right tail continues beyond the chart.'}
      </p>
    </>
  );
}
function Continuous({ id }) {
  const [n, set] = useState(3),
    [x, move] = useState(0.5);
  const normal = id.includes('normal'),
    log = id.includes('lognormal'),
    beta = id.includes('beta'),
    gamma = id.includes('gamma'),
    order = id.includes('order');
  const f = (t) =>
    order
      ? n * t ** (n - 1)
      : beta
        ? n * (n + 1) * t ** (n - 1) * (1 - t)
        : log
          ? Math.exp(-(Math.log(t) ** 2) / 2) / (t * Math.sqrt(2 * Math.PI))
          : normal
            ? Math.exp((-t * t) / 2) / Math.sqrt(2 * Math.PI)
            : gamma
              ? (t ** 2 * Math.exp(-t)) / 2
              : Math.exp(-t);
  const a = normal && !log ? -5 : 0,
    b = order || beta ? 1 : normal && !log ? 5 : log ? 10 : 12;
  const bars = Array.from({ length: 200 }, (_, i) => f(a + ((i + 0.5) * (b - a)) / 200)),
    peak = Math.max(...bars);
  const area = (bars.slice(0, Math.round(x * 200)).reduce((s, v) => s + v, 0) * (b - a)) / 200;
  return (
    <>
      <p>
        {order
          ? 'Maximum of n independent uniform (0, 1) observations. All must be below the cutoff.'
          : beta
            ? 'Beta with shape parameters n and 2.'
            : log
              ? 'Lognormal with log mean 0 and log SD 1.'
              : normal
                ? 'Standard normal, centered at zero.'
                : gamma
                  ? 'Gamma with shape 3 and scale 1.'
                  : 'Exponential with rate 1.'}{' '}
        The shaded area measures probability.
      </p>
      {(order || beta) && <Range label="n" value={n} set={set} />}
      <svg viewBox="0 0 400 118" role="img" aria-label={'Density from ' + a + ' to ' + b}>
        {bars.map((v, i) => (
          <rect
            x={i * 2}
            width="2.1"
            height={(100 * v) / peak}
            y={115 - (100 * v) / peak}
            fill={i < x * 200 ? '#248879' : '#92aaba'}
          />
        ))}
      </svg>
      <Range label="Fraction of displayed range" value={x} set={move} min={0} max={1} step={0.01} />
      <p>
        P({a} ≤ X ≤ {round(a + x * (b - a))}) ≈ {round(Math.min(1, area))}. Approximation uses 200 strips.
      </p>
    </>
  );
}
function Tree() {
  const [p, set] = useState(0.4),
    [q, change] = useState(0.6);
  return (
    <>
      <div class="lab-controls">
        <Range label="P(A)" value={p} min={0.1} max={0.9} step={0.1} set={set} />
        <Range label="P(B | A)" value={q} min={0.1} max={0.9} step={0.1} set={change} />
      </div>
      <p>Multiply the probabilities along each path that ends in B. Add those products to find the probability of B.</p>
      <div class="paths">
        <span>A · {p}</span>
        <b>
          → B · {q}
          <br />→ no B · {round(1 - q)}
        </b>
        <span>
          {round(p * q)}
          <br />
          {round(p * (1 - q))}
        </span>
        <span>Outside A · {round(1 - p)}</span>
        <b>
          → B · 0.3
          <br />→ no B · 0.7
        </b>
        <span>
          {round((1 - p) * 0.3)}
          <br />
          {round((1 - p) * 0.7)}
        </span>
      </div>
      <p>
        P(B) = {round(p * q + (1 - p) * 0.3)}.{' '}
        {q === 0.3
          ? 'B is equally likely on either path, so the two events are independent.'
          : 'Changing the first branch changes the chance of B. Try 0.3 for independence.'}
      </p>
    </>
  );
}
export function Explore({ id }) {
  if (/^(urv-([gh]|a[23]|c1|d2)|f2-|mrv-f1)/.test(id)) return <LearningLab topicId={id} />;
  return (
    <div class="experiment">
      {id.startsWith('mrv-d') ? (
        <Continuous id={id} />
      ) : id.startsWith('mrv-') ? (
        <Joint />
      ) : id.startsWith('urv-c') ? (
        <Continuous id={id} />
      ) : id.startsWith('urv-') ? (
        <Distribution id={id} />
      ) : id.startsWith('b') ? (
        <Count id={id} />
      ) : /^(c|d2|e2|f3)/.test(id) ? (
        <Tree />
      ) : (
        <Regions />
      )}
    </div>
  );
}
