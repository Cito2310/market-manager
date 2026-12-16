// No verificado por humano
import { Scale } from "lucide-react";
import { useWeightModal } from "./useWeightModal";
import { Modal } from "@/shared/ui/Modal";
import { Button } from "@/shared/ui/Button";
import { formatMoney, formatNumber } from "@/shared/lib/format";

export const WeightModal = () => {
    const modal = useWeightModal();

    return (
        <Modal
            open={modal.product !== null}
            onClose={modal.close}
            title={
                <span className="flex items-center gap-2">
                    <Scale size={15} className="text-info" /> Producto pesable
                </span>
            }
            width="max-w-sm"
        >
            <form onSubmit={modal.submit} className="flex flex-col gap-4 p-4">
                <div>
                    <p className="text-sm font-medium capitalize">{modal.product?.details.name}</p>
                    <p className="text-xs text-faint">{formatMoney(modal.product?.sell.salePrice ?? 0)} / kg</p>
                </div>
                <div className="flex items-stretch gap-2">
                    <input
                        autoFocus
                        value={modal.value}
                        onChange={(event) => modal.setValue(event.target.value)}
                        inputMode="decimal"
                        placeholder="0,000"
                        className="tabular h-14 min-w-0 flex-1 rounded-md border border-line bg-primary-alt px-3 text-right text-2xl font-semibold outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                    />
                    <Button className="h-14 w-14 text-base" onClick={modal.toggleUnit}>
                        {modal.unit}
                    </Button>
                </div>
                <div className="flex items-center justify-between rounded-md bg-secondary px-3 py-2.5 text-[13px]">
                    <span className="text-muted">{formatNumber(modal.kilograms)} kg</span>
                    <span className="tabular text-base font-semibold">{formatMoney(modal.subtotal)}</span>
                </div>
                <Button type="submit" variant="primary" size="lg" disabled={modal.kilograms <= 0}>
                    Agregar al carrito
                </Button>
            </form>
        </Modal>
    );
};
