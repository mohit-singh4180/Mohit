// Plain-language Q&A for each case study, generated from the case's own data (nothing new is claimed).
// Used twice: shown on the page as "Quick answers", and written into the page's FAQ structured data
// so search engines and AI assistants can quote the answers.
const clean = (s) => String(s).replace(/[.!?]+$/, '');

export default function caseFaq(w) {
  const t = clean(w.title);
  const out = [];
  if (w.short) {
    out.push({ q: `What did Mohit Singh deliver in “${t}”?`, a: `${w.short.did} ${w.short.why}` });
    out.push({ q: `What was the problem behind “${t}”?`, a: w.short.before });
  }
  if (w.decisionTable?.call) out.push({ q: `What was the hardest decision in “${t}”?`, a: w.decisionTable.call });
  if (w.results?.length) out.push({ q: `What were the results of “${t}”?`, a: `${w.results.slice(0, 3).map(clean).join('. ')}.` });
  return out;
}
