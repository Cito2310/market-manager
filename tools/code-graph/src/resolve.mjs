// No verificado por humano
import { posix } from "node:path";

const ALIASES = [
    ["@/", "client/src/"],
    ["@shared/", "shared/"]
];

const CANDIDATES = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"];

const toBase = (from, spec) => {
    const alias = ALIASES.find(([prefix]) => spec.startsWith(prefix));
    if (alias) return alias[1] + spec.slice(alias[0].length);
    if (spec.startsWith(".")) return posix.normalize(posix.join(posix.dirname(from), spec));
    return null;
};

export const resolveImport = (from, spec, known) => {
    if (/\.(css|svg|png|json)$/.test(spec)) return {};
    const base = toBase(from, spec);
    if (base === null)
        return { external: spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0] };
    const stripped = base.replace(/\.js$/, "");
    const match = CANDIDATES.map((ext) => stripped + ext).find((path) => known.has(path));
    return match ? { file: match } : { missing: base };
};
