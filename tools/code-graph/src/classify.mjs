// No verificado por humano
const fileName = (id) => id.split("/").pop();

const RULES = [
    [(id) => id.startsWith("shared/"), "schema"],
    [(id) => /\.routes\.ts$/.test(id), "route"],
    [(id) => /\.controller\.ts$/.test(id), "controller"],
    [(id) => /\.model\.ts$/.test(id), "model"],
    [(id) => id.includes("/middlewares/"), "middleware"],
    [(id) => /(^|\/)(main|App|index)\.tsx?$/.test(id), "entry"],
    [(id) => /Page\.tsx$/.test(id), "page"],
    [(id) => id.endsWith(".tsx"), "component"],
    [(id) => /^use[A-Z]/.test(fileName(id)), "hook"],
    [(id) => /Slice\.ts$/.test(id), "slice"],
    [(id) => /(Api|api)\.ts$/.test(id) || id.includes("/shared/api/"), "api"],
    [(id) => id.includes("/store/"), "store"],
    [(id) => id.startsWith("server/src/config/") || id.startsWith("server/src/scripts/"), "config"]
];

export const fileKind = (id, exports) => {
    const rule = RULES.find(([test]) => test(id));
    if (rule) return rule[1];
    if (exports.length > 0 && exports.every((item) => item.kind === "type")) return "type";
    return "util";
};

const LAYER_DIRS = new Set(["components", "hooks"]);

const GROUP_PREFIXES = [
    ["client/src/features/", 2],
    ["client/src/shared/", 1],
    ["server/src/features/", 2],
    ["server/src/", 1],
    ["shared/", 1]
];

export const fileGroup = (id) => {
    const [prefix, depth] = GROUP_PREFIXES.find(([start]) => id.startsWith(start)) ?? ["", 0];
    const dirs = id.slice(prefix.length).split("/").slice(0, -1);
    const label = dirs
        .slice(0, depth)
        .filter((dir) => !LAYER_DIRS.has(dir))
        .join("/");
    const base = prefix.includes("/shared/") ? "shared" : "";
    return [base, label].filter(Boolean).join("/") || (id.startsWith("shared/") ? "common" : "app");
};

export const fileProject = (id) => id.split("/")[0];
