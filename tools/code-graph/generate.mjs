// No verificado por humano
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { listFiles } from "./src/files.mjs";
import { analyze } from "./src/analyze.mjs";
import { resolveImport } from "./src/resolve.mjs";
import { fileGroup, fileKind, fileProject } from "./src/classify.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, "../..");
const output = join(here, "dist/index.html");

const ids = listFiles(repo);
const known = new Set(ids);
const analyzed = ids.map((id) => ({ id, ...analyze(id, readFileSync(join(repo, id), "utf8")) }));

const links = [];
const missing = [];
const nodes = analyzed.map(({ id, lines, exports, imports }) => {
    const packages = new Set();
    for (const entry of imports) {
        const target = resolveImport(id, entry.spec, known);
        if (target.file) {
            const existing = links.find((link) => link.source === id && link.target === target.file);
            if (existing) {
                existing.names.push(...entry.names);
                existing.typeOnly &&= entry.typeOnly;
            } else links.push({ source: id, target: target.file, names: [...entry.names], typeOnly: entry.typeOnly });
        }
        if (target.external) packages.add(target.external);
        if (target.missing) missing.push(`${id} → ${entry.spec}`);
    }
    return {
        id,
        name: id.split("/").pop(),
        project: fileProject(id),
        group: fileGroup(id),
        kind: fileKind(id, exports),
        lines,
        exports,
        packages: [...packages].sort()
    };
});

const data = { generatedAt: new Date().toISOString(), nodes, links };
const template = readFileSync(join(here, "template.html"), "utf8");
const json = JSON.stringify(data).replace(/</g, "\\u003c");

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, template.replace("/*__GRAPH_DATA__*/null", json));
if (missing.length) console.warn(`Imports sin resolver:\n${missing.join("\n")}`);
console.log(`${nodes.length} archivos, ${links.length} imports → ${output}`);
