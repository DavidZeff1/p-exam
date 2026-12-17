// Independent key in syllabus order. Enumerate small samples and integrate
// directly where possible, instead of importing the case authoring formulas.
import { availableTopics } from '../scripts/topics.js';
const core = availableTopics.filter((t) => !t.enrichment);
export function caseKey({ integral: I, binomial: B, choose: C }) {
  const mix = (a, p) => a.reduce((s, v, i) => s + v * p[i], 0);
  const dice = Array.from({ length: 36 }, (_, i) => [1 + (i % 6), 1 + Math.floor(i / 6)]).filter(
    ([x, y]) => x !== y,
  );
  const four = B(4, 0.2),
    trigger = four.slice(2).reduce((s, x) => s + x);
  const grade = [0.14, 0.58, 0.28],
    powers = [0.05, 0.075, 0.125];
  const unequal = (a) => a.reduce((s, x, i) => s + x * a.reduce((t, y, j) => (i === j ? t : t + y), 0), 0);
  const paths = Array.from({ length: 16 }, (_, i) => i.toString(2).padStart(4, '0')).map((path) => {
    const n = path.replaceAll('0', '').length;
    return [path.includes('11') ? path.indexOf('11') + 2 : 5, 0.6 ** n * 0.4 ** (4 - n)];
  });
  const limited = (b, d) => I((x) => x - d, d, b) / b;
  const gamma = (t) => 4 * t * t * Math.exp(-2 * t);
  const keys = [
    [340 + 250 - 110, 340 + 250 - 2 * 110 + 40],
    [4 / 9, 5 / 12],
    [dice.filter(([x, y]) => x + y >= 10).length / 30, dice.filter(([x, y]) => (x + y) % 2).length / 30],
    [33 / 88, 1 - 12 / 83],
    [58 / 28, unequal(grade)],
    [0.22 + 0.44, 0.22],
    [50 * 9, 4 * 720],
    [(720 * 2) / 6, 720 - 240],
    [1 - (C(9, 4) + C(8, 4) + C(7, 4) - 6) / 495, (C(9, 4) + C(8, 4) + C(7, 4) - 12) / 495],
    [C(6, 2) / 120, C(8, 3) / 120],
    [0.4 - 0.12, (0.3 - 0.12) / (0.58 - 0.12)],
    [
      paths.reduce((s, [n, p]) => s + Math.min(4, n) * p, 0),
      paths.filter(([n]) => n === 4).reduce((s, [, p]) => s + p, 0),
    ],
    [0.75 / (0.75 + 0.05 + 0.075), unequal(powers)],
    [12 / 50, 368 / 950],
    [1 - (1.32 - 2 * 0.24 - 3 * 0.1) - 0.24 - 0.1, 1.32 - 0.88 + 0.1],
    [(800 - 600) / (1000 - 540), 0.6 * (0.9 + 0.1 * 0.3)],
    [100 / 154, 0.28 + 0.37 - 2 * 0.154],
    [4950 / 26796, 132 / (132 + 52)],
    [0.064 / (0.064 + 0.036), (0.016 + 0.144) / 0.26],
    [0.3 * 0.13 + 0.7 * 0.06, 135 / 810],
    [mix([9, 1, 0, 4], [0.1, 0.2, 0.4, 0.3]), 1 / 6],
    [2 + (0.75 - 0.25) / 0.25, I((x) => (x * x) / 8, 0, 2) + I((x) => x / 4, 2, 5)],
    [1 - 20 / 85, (6 * 35 + 10 * 20) / 55 - 3],
    [
      Array.from({ length: 20 }, (_, i) => Math.min(i + 1, 12)).reduce((s, v) => s + v) / 20,
      1 - unequal([...Array(11).fill(0.05), 0.45]),
    ],
    [four[2] / trigger, mix([0, 0, 2, 3, 4], four) / trigger],
    [0.25 * (0.75 ** 2 + 0.75 ** 3 + 0.75 ** 4), 0.25 + 2 * 0.75 * 0.25 + 3 * 0.75 ** 2],
    [B(3, 0.4)[1] * 0.4, 2 * (1 / 0.4 ** 2 - 1 / 0.4)],
    [[2, 3, 4].reduce((s, n) => s + C(4, n) * C(8, 5 - n), 0) / 736, (4 * 56 + 3 * 280) / (7 * 336)],
    [Math.exp(-4) - Math.exp(-5), 4 + 4 * 4 + 4 * 5],
    [30 * 0.8 - 10, (I((t) => 10 - t, 0, 10) + I((t) => t - 10, 10, 30)) / 30],
    [
      Math.log(2) / (1 / 6 + 1 / 12),
      I((t) => 1 - (1 - Math.exp(-t / 6)) * (1 - Math.exp(-t / 12)), 0, 400, 160),
    ],
    [I(gamma, 1, 2), I((x) => x * x * gamma(x), 0, 40, 100)],
    [I((x) => 12 * x ** 3 * (1 - x) ** 2, 0, 1) / 0.4, I((x) => 24 * x * x * (1 - x) ** 3, 0, 1)],
    [1 - 0.158655 - 0.066807, 0.158655],
    [57 / 31, 17 / 49],
    [Math.pow(9 / 16, 1 / 3), I((x) => (3 * x) / 0.875, 0.5, 1)],
    [(21 - 3 + 5) / 6, 3.5 - 2],
    [13 + 4 * 5 - 4, 13 - 9],
    [5 - (5 - 3), I((x) => x / 50, 8, 10)],
    [36 + 81 - 108, (36 + 81 + 108) / 4],
    [Math.hypot(24, 16), Math.sqrt(256 / 9)],
    [Math.sqrt(9 * 3600) / 400, 180 / 0.4 - 360],
    [0.3 * 150 + 0.2 * 400 - 75, (0.3 * 50 + 0.2 * 300) / 0.5],
    [
      (420 - 240) / 0.9 + 500,
      (I((x) => 0.6 * (x - 100), 100, 500) + I((x) => 240 + 0.9 * (x - 500), 500, 1000)) / 1000,
    ],
    [I((t) => Math.exp(-t / 500), 0, 500 * Math.log(4)), 500 * (Math.log(8) - Math.log(4))],
    [1000 - 750, limited(1000, 200) - limited(800, 200)],
    [200 + ((0.85 - 0.7) * 400) / 0.3, (0.3 * (I((x) => x, 200, 400) + 400 * 200)) / 400],
    [200 / 400, 0.55 * 500 - 100],
    [0.4 * 10000 + 0.24 * 200 ** 2, Math.sqrt(25 * (0.4 * 10000 + 0.24 * 200 ** 2))],
    [I((x) => (x - 0.5) / 2, 0.5, 2), I(() => 0.5, 1, 2) / I((x) => x, 1, 2)],
    [I((y) => 0.5 + y, 0.5, 1), I((y) => y * (0.5 + y), 0, 1)],
    [1 * 4 + 4 * 4 + 9, 3 * 1],
    [0.5 * (18 + 400) + 0.5 * (54 + 400), 1 - 36 / 436],
    [12 / 24, 16 - 9],
    [
      B(4, 0.4)
        .slice(0, 2)
        .reduce((a, b) => a + b),
      20 + Math.sqrt(Math.sqrt(0.5 * 80 ** 4)),
    ],
    [1 - 2 * 0.158655, 10 + Math.hypot(6, 8) * 1.645],
    [(9 - 1) / (4 + 9 - 2), (4 * 9 - 1) / (4 + 9 - 2)],
    [0.066807 * 2, 144 * (30 + 2 * 2.326)],
  ];
  if (keys.length !== core.length) throw Error('Incomplete case key');
  return Object.fromEntries(core.map((t, i) => [t.id, keys[i]]));
}
