// No verificado por humano
import { useEffect, useRef } from "react";
import { ScanBarcode } from "lucide-react";
import { useAppSelector } from "@/shared/store/hooks";
import { selectActiveSale } from "../sales/salesSelectors";
import { CartRow } from "./CartRow";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Kbd } from "@/shared/ui/Kbd";

export const CartTable = () => {
    const { lines, selectedId } = useAppSelector(selectActiveSale);
    const flashKey = useAppSelector((state) => state.sales.flashKey);
    const listRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        listRef.current?.querySelector("[data-selected=true]")?.scrollIntoView({ block: "nearest" });
    }, [selectedId, flashKey]);

    if (lines.length === 0) {
        return (
            <EmptyState
                icon={ScanBarcode}
                title="Carrito vacío"
                description="Escaneá un código de barras o buscá un producto por nombre para empezar la venta."
                action={
                    <div className="flex items-center gap-1.5 text-[11px] text-faint">
                        <Kbd>3*</Kbd> multiplica · <Kbd>F4</Kbd> cobrar
                    </div>
                }
            />
        );
    }

    return (
        <div className="flex min-h-0 flex-1 flex-col">
            <div className="grid h-8 shrink-0 [scrollbar-gutter:stable] overflow-hidden grid-cols-[1fr_8.5rem_7.5rem_7.5rem_2rem] items-center gap-2 border-b border-line px-3 text-[11px] font-medium tracking-wide text-faint uppercase">
                <span>Producto</span>
                <span className="text-center">Cantidad</span>
                <span className="text-right">Precio</span>
                <span className="text-right">Subtotal</span>
                <span />
            </div>
            <div ref={listRef} className="flex-1 [scrollbar-gutter:stable] overflow-y-auto">
                {lines.map((line) => (
                    <div key={line.productId} data-selected={line.productId === selectedId}>
                        <CartRow
                            key={line.productId === selectedId ? `${line.productId}-${flashKey}` : line.productId}
                            line={line}
                            flash={line.productId === selectedId}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
