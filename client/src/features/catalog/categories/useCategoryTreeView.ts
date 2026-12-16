// No verificado por humano
import { DragEvent, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { useCategories } from "./useCategories";
import { useCreateCategoryMutation, useDeleteCategoryMutation, useUpdateCategoryMutation } from "./categoriesApi";
import { onSuccess } from "@/shared/api/mutations";
import { filterTree, getDescendantIds } from "./categoryTree";
import { useProducts } from "../products/useProducts";
import { confirm } from "@/shared/feedback/confirm/confirm";
import { toast } from "@/shared/feedback/toast/toast";

export type TreeEditing = { mode: "rename"; id: string } | { mode: "create"; parentId: string | null } | null;

export const ROOT_DROP = "__root__";

export const useCategoryTreeView = () => {
    const { tree, categories, byId, isLoading } = useCategories();
    const { products } = useProducts();
    const [createCategory] = useCreateCategoryMutation();
    const [updateCategory] = useUpdateCategoryMutation();
    const [deleteCategory] = useDeleteCategoryMutation();
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
    const [search, setSearch] = useState("");
    const [editing, setEditing] = useState<TreeEditing>(null);
    const [dragId, setDragId] = useState<string | null>(null);
    const [dropId, setDropId] = useState<string | null>(null);

    const counts = useMemo(() => {
        const direct = new Map<string, number>();
        for (const product of products) {
            if (!product.active) continue;
            direct.set(product.details.categoryId, (direct.get(product.details.categoryId) ?? 0) + 1);
        }
        const total = new Map<string, number>();
        for (const category of categories) {
            let sum = 0;
            for (const id of getDescendantIds(category._id, categories)) sum += direct.get(id) ?? 0;
            total.set(category._id, sum);
        }
        return total;
    }, [products, categories]);

    const searching = search.trim() !== "";
    const visibleTree = useMemo(() => filterTree(tree, search), [tree, search]);

    const toggle = (id: string) =>
        setCollapsed((current) => {
            const next = new Set(current);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });

    const startCreate = (parentId: string | null) => {
        if (parentId) setCollapsed((current) => new Set([...current].filter((id) => id !== parentId)));
        setEditing({ mode: "create", parentId });
    };

    const commitCreate = (parentId: string | null, name: string) => {
        setEditing(null);
        onSuccess(createCategory({ name, parentId }), () => toast.success("Categoría creada"));
    };

    const commitRename = (id: string, name: string) => {
        setEditing(null);
        const category = byId.get(id);
        if (category) updateCategory({ id, body: { name, parentId: category.parentId } });
    };

    const remove = async (id: string) => {
        const ok = await confirm({
            title: "Eliminar categoría",
            message: `¿Eliminar "${byId.get(id)?.name}"? Solo se puede si no tiene subcategorías ni productos.`,
            confirmLabel: "Eliminar",
            danger: true
        });
        if (ok) deleteCategory(id);
    };

    const move = (id: string, parentId: string | null) => {
        const category = byId.get(id);
        if (!category || category.parentId === parentId) return;
        if (parentId && getDescendantIds(id, categories).has(parentId)) {
            toast.error("No podés mover una categoría dentro de sí misma");
            return;
        }
        onSuccess(updateCategory({ id, body: { name: category.name, parentId } }), () =>
            toast.success("Categoría movida")
        );
    };

    const dragHandlers = (targetId: string) => ({
        onDragOver: (event: DragEvent) => {
            if (!dragId || dragId === targetId) return;
            event.preventDefault();
            event.stopPropagation();
            setDropId(targetId);
        },
        onDragLeave: () => setDropId((current) => (current === targetId ? null : current)),
        onDrop: (event: DragEvent) => {
            event.preventDefault();
            event.stopPropagation();
            if (dragId) move(dragId, targetId === ROOT_DROP ? null : targetId);
            setDragId(null);
            setDropId(null);
        }
    });

    return {
        tree: visibleTree,
        isLoading,
        isEmpty: categories.length === 0,
        noResults: searching && visibleTree.length === 0,
        search,
        setSearch,
        counts,
        isOpen: (id: string) => searching || !collapsed.has(id),
        toggle,
        expandAll: () => setCollapsed(new Set()),
        collapseAll: () => setCollapsed(new Set(categories.map((category) => category._id))),
        editing,
        setEditing,
        startCreate,
        commitCreate,
        commitRename,
        remove,
        dragId,
        dropId,
        startDrag: (id: string) => setDragId(id),
        endDrag: () => {
            setDragId(null);
            setDropId(null);
        },
        dragHandlers,
        viewProducts: (id: string) => navigate(`/catalog/products?category=${id}`)
    };
};

export type CategoryTreeView = ReturnType<typeof useCategoryTreeView>;
