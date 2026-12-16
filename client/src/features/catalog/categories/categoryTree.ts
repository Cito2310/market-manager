// No verificado por humano
import type { Category } from "@shared/catalog/category.schema";
import { titleCase } from "@/shared/lib/format";
import { normalizeText } from "@/shared/lib/search";

export type CategoryNode = Category & { children: CategoryNode[]; depth: number };

export const buildTree = (categories: Category[]): CategoryNode[] => {
    const nodes = new Map<string, CategoryNode>(
        categories.map((category) => [category._id, { ...category, children: [], depth: 0 }])
    );
    const roots: CategoryNode[] = [];
    for (const node of nodes.values()) {
        const parent = node.parentId ? nodes.get(node.parentId) : undefined;
        if (parent) parent.children.push(node);
        else roots.push(node);
    }
    const sortAndDepth = (list: CategoryNode[], depth: number) => {
        list.sort((a, b) => a.name.localeCompare(b.name));
        for (const node of list) {
            node.depth = depth;
            sortAndDepth(node.children, depth + 1);
        }
    };
    sortAndDepth(roots, 0);
    return roots;
};

export const flattenTree = (nodes: CategoryNode[]): CategoryNode[] =>
    nodes.flatMap((node) => [node, ...flattenTree(node.children)]);

export const getCategoryPath = (id: string | null, byId: Map<string, Category>): string => {
    const names: string[] = [];
    let current = id ? byId.get(id) : undefined;
    let guard = 0;
    while (current && guard++ < 50) {
        names.unshift(titleCase(current.name));
        current = current.parentId ? byId.get(current.parentId) : undefined;
    }
    return names.join(" / ");
};

export const getDescendantIds = (id: string, categories: Category[]): Set<string> => {
    const result = new Set<string>([id]);
    let added = true;
    while (added) {
        added = false;
        for (const category of categories) {
            if (category.parentId && result.has(category.parentId) && !result.has(category._id)) {
                result.add(category._id);
                added = true;
            }
        }
    }
    return result;
};

export const filterTree = (nodes: CategoryNode[], term: string): CategoryNode[] => {
    const query = normalizeText(term.trim());
    if (!query) return nodes;
    return nodes.flatMap((node) => {
        if (normalizeText(node.name).includes(query)) return [node];
        const children = filterTree(node.children, term);
        return children.length > 0 ? [{ ...node, children }] : [];
    });
};
