// No verificado por humano
import { KeyboardEvent, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import type { ProductApi } from "@shared/catalog/product.schema";
import { looksLikeBarcode, parseScan } from "./parseScan";
import { useAddProduct } from "./useAddProduct";
import { lineRemoved, quantityIncremented, selectionMoved } from "../sales/salesSlice";
import { selectActiveSale } from "../sales/salesSelectors";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { useProducts } from "@/features/catalog/products/useProducts";
import { useBrands } from "@/features/catalog/brands/useBrands";
import { fuzzyFilter } from "@/shared/lib/search";
import { toast } from "@/shared/feedback/toast/toast";
import { playErrorSound } from "@/shared/lib/sound";

export const useScanner = () => {
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);
    const { products, byBarcode } = useProducts();
    const { byId: brandsById } = useBrands();
    const addProduct = useAddProduct();
    const selectedId = useAppSelector((state) => selectActiveSale(state).selectedId);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const { multiplier, term } = parseScan(query);

    const results = useMemo(() => {
        if (term.length < 2) return [];
        const active = products.filter((product) => product.active);
        return fuzzyFilter(
            active,
            term,
            (product) =>
                `${product.details.name} ${brandsById.get(product.details.brandId)?.name ?? ""} ${product.details.barcodes.join(" ")}`,
            12
        );
    }, [products, brandsById, term]);

    const reset = () => {
        setQuery("");
        setActiveIndex(0);
    };

    const pick = (product: ProductApi) => {
        addProduct(product, multiplier);
        reset();
    };

    const submit = () => {
        if (!term) return;
        const byCode = byBarcode.get(term);
        if (byCode) return pick(byCode);
        if (results[activeIndex]) return pick(results[activeIndex]);
        if (looksLikeBarcode(term)) {
            playErrorSound();
            toast.error(`No existe un producto con el código ${term}`);
            reset();
            return;
        }
        toast.warning("Sin resultados");
    };

    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        const empty = query.length === 0;
        const handlers: Record<string, () => void> = {
            Enter: submit,
            Escape: reset,
            ArrowDown: () =>
                results.length > 0
                    ? setActiveIndex((index) => Math.min(index + 1, results.length - 1))
                    : dispatch(selectionMoved(1)),
            ArrowUp: () =>
                results.length > 0 ? setActiveIndex((index) => Math.max(index - 1, 0)) : dispatch(selectionMoved(-1)),
            ...(empty && selectedId
                ? {
                      "+": () => dispatch(quantityIncremented({ productId: selectedId, delta: 1 })),
                      "-": () => dispatch(quantityIncremented({ productId: selectedId, delta: -1 })),
                      Delete: () => dispatch(lineRemoved(selectedId))
                  }
                : {})
        };
        const handler = handlers[event.key];
        if (!handler) return;
        event.preventDefault();
        handler();
    };

    const createWithBarcode = () => navigate(`/catalog/products?edit=new&barcode=${term}`);

    return {
        query,
        setQuery: (value: string) => {
            setQuery(value);
            setActiveIndex(0);
        },
        multiplier,
        term,
        results,
        activeIndex,
        setActiveIndex,
        pick,
        onKeyDown,
        showCreate: looksLikeBarcode(term) && !byBarcode.has(term) && results.length === 0,
        createWithBarcode
    };
};
