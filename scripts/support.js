// Legacy support records have no timestamp. Keep their evidence for one day
// from migration so refreshing cannot turn a visible solution into a clean try.
const KEY = 'exam-p-support-v2';
let memory = {};
function read(now) {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
    const legacy = JSON.parse(localStorage.getItem('exam-p-support-v1'));
    if (Array.isArray(legacy)) {
      memory = Object.fromEntries(legacy.map((id) => [id, now]));
      localStorage.setItem(KEY, JSON.stringify(memory));
    }
  } catch {}
  return memory;
}
export function hasSupport(id, now = Date.now()) {
  return now - Math.max(read(now)[id] ?? -Infinity, memory[id] ?? -Infinity) < 86400000;
}
export function markSupport(id, now = Date.now()) {
  if (!id) return;
  const active = Object.entries({ ...memory, ...read(now), [id]: now }).filter(
    ([, at]) => now - at < 86400000,
  );
  memory = Object.fromEntries(active);
  try {
    localStorage.setItem(KEY, JSON.stringify(memory));
  } catch {}
}
