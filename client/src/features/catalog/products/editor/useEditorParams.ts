// No verificado por humano
import { useSearchParams } from "react-router";

export const useEditorParams = () => {
    const [params, setParams] = useSearchParams();

    const update = (patch: Record<string, string | null>) =>
        setParams(
            (current) => {
                const next = new URLSearchParams(current);
                for (const [key, value] of Object.entries(patch)) {
                    if (value === null) next.delete(key);
                    else next.set(key, value);
                }
                return next;
            },
            { replace: true }
        );

    return {
        editId: params.get("edit"),
        barcode: params.get("barcode"),
        from: params.get("from"),
        open: (id: string) => update({ edit: id, barcode: null, from: null }),
        openNew: (from?: string) => update({ edit: "new", barcode: null, from: from ?? null }),
        close: () => update({ edit: null, barcode: null, from: null })
    };
};
