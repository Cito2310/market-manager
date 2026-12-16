// No verificado por humano
import { useMemo } from "react";
import { useGetCategoriesQuery } from "./categoriesApi";
import { buildTree, flattenTree, getCategoryPath } from "./categoryTree";
import { titleCase } from "@/shared/lib/format";

export const useCategories = () => {
    const query = useGetCategoriesQuery();
    const categories = useMemo(() => query.data ?? [], [query.data]);
    const byId = useMemo(() => new Map(categories.map((category) => [category._id, category])), [categories]);
    const tree = useMemo(() => buildTree(categories), [categories]);
    const options = useMemo(
        () =>
            flattenTree(tree).map((node) => ({
                value: node._id,
                label: getCategoryPath(node._id, byId),
                display: titleCase(node.name),
                depth: node.depth
            })),
        [tree, byId]
    );
    const pathOf = (id: string | null) => getCategoryPath(id, byId);
    return { ...query, categories, byId, tree, options, pathOf };
};
