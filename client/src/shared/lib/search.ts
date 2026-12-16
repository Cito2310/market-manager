export const normalizeText = (value: string): string =>
    value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

const matchScore = (query: string, haystack: string): number => {
    const tokens = normalizeText(query).split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return 1;
    const text = normalizeText(haystack);
    let score = 0;
    for (const token of tokens) {
        const index = text.indexOf(token);
        if (index === -1) return 0;
        score += (index === 0 || text[index - 1] === " " ? 3 : 1) + 1 / (2 + index);
    }
    return score;
};

export const fuzzyFilter = <T>(items: T[], query: string, toText: (item: T) => string, limit = 50): T[] =>
    items
        .map((item) => ({ item, score: matchScore(query, toText(item)) }))
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(({ item }) => item);
