// Small helpers to turn raw records into chart-ready arrays.

export function recordYear(r) {
  if (r.end_year) return String(r.end_year);
  if (r.start_year) return String(r.start_year);
  if (r.published) {
    const match = r.published.match(/\d{4}/);
    if (match) return match[0];
  }
  return null;
}

export function avgByField(records, groupField, valueField, topN = 12) {
  const groups = {};
  records.forEach((r) => {
    const key = r[groupField] || "Unspecified";
    if (!groups[key]) groups[key] = { sum: 0, count: 0 };
    groups[key].sum += Number(r[valueField]) || 0;
    groups[key].count += 1;
  });
  return Object.entries(groups)
    .map(([name, { sum, count }]) => ({ name, value: Number((sum / count).toFixed(2)), count }))
    .sort((a, b) => b.value - a.value)
    .slice(0, topN);
}

export function countByField(records, field, topN = 10) {
  const counts = {};
  records.forEach((r) => {
    const key = r[field] || "Unspecified";
    counts[key] = (counts[key] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, topN);
}

export function avgRelevanceByYear(records) {
  const groups = {};
  records.forEach((r) => {
    const year = recordYear(r);
    if (!year) return;
    if (!groups[year]) groups[year] = { sum: 0, count: 0 };
    groups[year].sum += Number(r.relevance) || 0;
    groups[year].count += 1;
  });
  return Object.entries(groups)
    .map(([year, { sum, count }]) => ({ year, relevance: Number((sum / count).toFixed(2)), count }))
    .filter((d) => /^\d{4}$/.test(d.year))
    .sort((a, b) => a.year.localeCompare(b.year));
}

export const CHART_COLORS = ["#f2a93b", "#4fd1c5", "#9b8cf2", "#f2617a", "#6ee7b7", "#60a5fa", "#fbbf24", "#f472b6"];
