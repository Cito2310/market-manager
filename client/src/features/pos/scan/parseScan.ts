// No verificado por humano
export type ParsedScan = { multiplier: number; term: string };

const MULTIPLIER = /^(\d+(?:[.,]\d+)?)\s*[*xX]\s*(.*)$/;

export const parseScan = (input: string): ParsedScan => {
    const match = input.trim().match(MULTIPLIER);
    if (!match) return { multiplier: 1, term: input.trim() };
    return { multiplier: Number(match[1].replace(",", ".")), term: match[2].trim() };
};

export const looksLikeBarcode = (term: string): boolean => /^\d{4,14}$/.test(term);
