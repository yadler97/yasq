const normalizeSearchText = (value: string) =>
  value
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, ' ')
    .trim();

export function matchesSearch(query: string, ...searchableValues: string[]) {
  const searchTerms = normalizeSearchText(query).split(/\s+/).filter(Boolean);
  if (searchTerms.length === 0) return true;

  const searchableTerms = normalizeSearchText(searchableValues.join(' ')).split(/\s+/).filter(Boolean);
  return searchTerms.every(term =>
    searchableTerms.some(searchableTerm =>
      term.length === 1 ? searchableTerm === term : searchableTerm.includes(term)
    )
  );
}
