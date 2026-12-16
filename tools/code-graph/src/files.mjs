// No verificado por humano
import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

export const ROOTS = ["client/src", "server/src", "shared"];

const SKIP = new Set(["node_modules", "dist"]);

const isSource = (name) => /\.(ts|tsx)$/.test(name) && !name.endsWith(".d.ts");

const walk = (dir) =>
    readdirSync(dir).flatMap((name) => {
        if (SKIP.has(name)) return [];
        const full = join(dir, name);
        if (statSync(full).isDirectory()) return walk(full);
        return isSource(name) ? [full] : [];
    });

export const toId = (repo, full) => relative(repo, full).split(sep).join("/");

export const listFiles = (repo) => ROOTS.flatMap((root) => walk(join(repo, root)).map((full) => toId(repo, full)));
