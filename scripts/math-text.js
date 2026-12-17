// Splits text into plain-text and LaTeX segments: $inline$, $$display$$,
// and \$ for a literal dollar sign (e.g. "a deductible of \$500").
const MATH_PATTERN = /\$\$((?:\\[\s\S]|[^\\$]|\$(?!\$))+?)\$\$|\$((?:\\.|[^\\$])+)\$|\\\$/g;

export function tokenizeMath(source) {
  const segments = [];
  let lastIndex = 0;

  for (const match of source.matchAll(MATH_PATTERN)) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', value: source.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined) segments.push({ type: 'display', value: match[1] });
    else if (match[2] !== undefined) segments.push({ type: 'inline', value: match[2] });
    else segments.push({ type: 'dollar' });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < source.length) {
    segments.push({ type: 'text', value: source.slice(lastIndex) });
  }
  return segments;
}

// Format common plain-text event expressions without changing question keys
// in browser storage or interpreting arbitrary prose as math.
export function eventNotation(source) {
  if (source.includes('$')) return source;
  return source
    .replace(/P\(([ABCω1-4∩∪{}, ]+(?: given [ABCω1-4∩∪{}, ]+)?)\)(?:=(\d+)\/(\d+))?/g, (_, body, a, b) => {
      const tex = body
        .replaceAll('{', '\\{')
        .replaceAll('}', '\\}')
        .replaceAll(' given ', '\\mid ')
        .replaceAll('∩', '\\cap ')
        .replaceAll('∪', '\\cup ')
        .replace(/ω(\d)/g, '\\omega_$1');
      return '$P(' + tex + ')' + (a ? '=\\frac{' + a + '}{' + b + '}' : '') + '$';
    })
    .replace(/outcomes ω1, ω2, ω3, ω4/g, () => 'outcomes $\\omega_1,\\omega_2,\\omega_3,\\omega_4$')
    .replace(
      'probabilities are c, 2c, kc, and (k+1)c',
      () => 'probabilities are $c$, $2c$, $kc$, and $(k+1)c$',
    )
    .replace('masses c, 2c, kc, and (k+1)c', () => 'masses $c$, $2c$, $kc$, and $(k+1)c$');
}
