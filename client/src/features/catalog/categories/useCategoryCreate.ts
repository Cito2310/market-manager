// No verificado por humano
import { useMemo } from "react";
import type { Category } from "@shared/catalog/category.schema";
import { useCategories } from "./useCategories";
import { useCreateCategoryMutation } from "./categoriesApi";
import { onSuccess } from "@/shared/api/mutations";
import { getCategoryPath } from "./categoryTree";
import { CreateOption, CreateResolver } from "@/shared/ui/ComboBox/useComboBox";
import { normalizeText } from "@/shared/lib/search";
import { titleCase } from "@/shared/lib/format";
import { toast } from "@/shared/feedback/toast/toast";

const segmentsOf = (category: Category, byId: Map<string, Category>): string[] => {
    const segments: string[] = [];
    let current: Category | undefined = category;
    while (current && segments.length < 50) {
        segments.unshift(normalizeText(current.name));
        current = current.parentId ? byId.get(current.parentId) : undefined;
    }
    return segments;
};

const endsWith = (segments: string[], suffix: string[]) =>
    suffix.length <= segments.length &&
    suffix.every((part, index) => segments[segments.length - suffix.length + index] === part);

export const useCategoryCreate = (): CreateResolver => {
    const { categories, byId } = useCategories();
    const [createCategory, { isLoading: creating }] = useCreateCategoryMutation();
    const paths = useMemo(
        () => categories.map((category) => ({ id: category._id, segments: segmentsOf(category, byId) })),
        [categories, byId]
    );

    return (query: string): CreateOption | null => {
        const parts = query.split("/").map((part) => part.trim());
        const name = parts.pop() ?? "";
        if (!name) return null;
        const parentParts = parts.filter(Boolean);
        const blocked = (label: string, hint: string): CreateOption => ({
            label,
            hint,
            disabled: true,
            create: () => {}
        });
        const display = titleCase(name.toLowerCase());

        let parentId: string | null = null;
        if (parentParts.length > 0) {
            const wanted = parentParts.map(normalizeText);
            const matches = paths.filter((path) => endsWith(path.segments, wanted));
            const parentLabel = parentParts.map((part) => titleCase(part.toLowerCase())).join(" / ");
            if (matches.length === 0) return blocked(`Añadir «${display}»`, `No existe «${parentLabel}»`);
            if (matches.length > 1)
                return blocked(`Añadir «${display}»`, `Hay varias «${parentLabel}», escribí más ruta`);
            parentId = matches[0].id;
        }

        const where = parentId ? `en ${getCategoryPath(parentId, byId)}` : "como sección";
        const label = `Añadir categoría «${display}» ${where}`;
        const exists = categories.some(
            (category) => category.parentId === parentId && normalizeText(category.name) === normalizeText(name)
        );
        if (exists) return blocked(label, "Ya existe");
        if (name.length < 2) return blocked(label, "Mínimo 2 letras");
        if (name.length > 50) return blocked(label, "Máximo 50 letras");
        if (creating) return blocked(label, "Creando…");

        return {
            label,
            disabled: false,
            create: (done) =>
                onSuccess(createCategory({ name, parentId }), (category) => {
                    toast.success("Categoría creada");
                    done(category._id);
                })
        };
    };
};
