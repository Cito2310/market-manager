// No verificado por humano
import { KeyboardEvent, useMemo, useState } from "react";
import { useProducts } from "@/features/catalog/products/useProducts";
import { useBrands } from "@/features/catalog/brands/useBrands";
import { formatNumber, titleCase } from "@/shared/lib/format";
import { toast } from "@/shared/feedback/toast/toast";
import { playErrorSound } from "@/shared/lib/sound";

export const useProductPicker = (onPick: (productId: string) => void) => {
    const { products, byBarcode } = useProducts();
    const { byId: brandsById } = useBrands();
    const [code, setCode] = useState("");

    const options = useMemo(
        () =>
            products
                .filter((product) => product.active)
                .map((product) => ({
                    value: product._id,
                    label: `${titleCase(product.details.name)} · ${titleCase(brandsById.get(product.details.brandId)?.name ?? "")} ${formatNumber(product.details.size)} ${product.details.sizeUnit}`
                })),
        [products, brandsById]
    );

    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        const term = code.trim();
        if (!term) return;
        const product = byBarcode.get(term);
        if (product) {
            onPick(product._id);
            setCode("");
            requestAnimationFrame(() => document.getElementById("movement-quantity")?.focus());
            return;
        }
        playErrorSound();
        toast.warning(`No hay un producto activo con el código ${term}`);
    };

    return { options, code, setCode, onKeyDown };
};
