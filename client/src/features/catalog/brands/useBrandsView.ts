// No verificado por humano
import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { useBrands } from "./useBrands";
import { useCreateBrandMutation, useDeleteBrandMutation, useUpdateBrandMutation } from "./brandsApi";
import { useProducts } from "../products/useProducts";
import { fuzzyFilter } from "@/shared/lib/search";
import { confirm } from "@/shared/feedback/confirm/confirm";

export const useBrandsView = () => {
    const { brands, isLoading } = useBrands();
    const { products } = useProducts();
    const [createBrand] = useCreateBrandMutation();
    const [updateBrand] = useUpdateBrandMutation();
    const [deleteBrand] = useDeleteBrandMutation();
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [creating, setCreating] = useState(false);
    const [renamingId, setRenamingId] = useState<string | null>(null);

    const counts = useMemo(() => {
        const map = new Map<string, number>();
        for (const product of products) {
            if (product.active) map.set(product.details.brandId, (map.get(product.details.brandId) ?? 0) + 1);
        }
        return map;
    }, [products]);

    const visible = useMemo(
        () => (search.trim() ? fuzzyFilter(brands, search, (brand) => brand.name, 1000) : brands),
        [brands, search]
    );

    const remove = async (id: string, name: string) => {
        const ok = await confirm({
            title: "Eliminar marca",
            message: `¿Eliminar "${name}"? Solo se puede si no tiene productos asociados.`,
            confirmLabel: "Eliminar",
            danger: true
        });
        if (ok) deleteBrand(id);
    };

    return {
        isLoading,
        total: brands.length,
        visible,
        counts,
        search,
        setSearch,
        creating,
        setCreating,
        renamingId,
        setRenamingId,
        create: (name: string) => {
            setCreating(false);
            createBrand(name);
        },
        rename: (id: string, name: string) => {
            setRenamingId(null);
            updateBrand({ id, name });
        },
        remove,
        viewProducts: (id: string) => navigate(`/catalog/products?brand=${id}`)
    };
};
