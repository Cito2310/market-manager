// No verificado por humano
import { ArrowLeftRight, CalendarClock } from "lucide-react";
import { useMovementModal } from "./useMovementModal";
import { ProductPicker } from "./ProductPicker";
import { MovementTypePicker } from "./MovementTypePicker";
import { AdjustModePicker } from "./AdjustModePicker";
import { StockPreview } from "./StockPreview";
import { MOVEMENT_TYPE_META } from "../domain/movementTypes";
import { daysUntil, describeDays, fromDateInput } from "../domain/expirations";
import { Modal } from "@/shared/ui/Modal";
import { Field } from "@/shared/ui/Field";
import { FieldGroup } from "@/shared/ui/FieldGroup";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { Kbd } from "@/shared/ui/Kbd";
import { Toggle } from "@/shared/ui/Toggle";
import { formatNumber } from "@/shared/lib/format";

export const MovementModal = () => {
    const modal = useMovementModal();
    const { draft } = modal;
    const isSet = draft.type === "adjustment" && draft.mode === "set";

    return (
        <Modal
            open={modal.open}
            onClose={modal.close}
            width="max-w-lg"
            title={
                <span className="flex items-center gap-2">
                    <ArrowLeftRight size={15} className="text-accent" /> Movimiento de stock
                </span>
            }
            footer={
                <>
                    <div className="mr-auto w-44">
                        <Toggle checked={modal.keepOpen} onChange={modal.setKeepOpen} label="Seguir cargando" />
                    </div>
                    <Button variant="ghost" onClick={modal.close}>
                        Cancelar
                    </Button>
                    <Button type="submit" form="movement-form" variant="primary" disabled={!modal.canSubmit}>
                        {MOVEMENT_TYPE_META[draft.type].action} <Kbd>↵</Kbd>
                    </Button>
                </>
            }
        >
            <form id="movement-form" onSubmit={modal.submit} className="flex flex-col gap-4 p-4">
                <FieldGroup label="Producto">
                    <ProductPicker value={draft.productId} onChange={modal.setProductId} />
                </FieldGroup>
                <FieldGroup label="Tipo de movimiento">
                    <MovementTypePicker value={draft.type} onChange={modal.setType} />
                </FieldGroup>
                {draft.type === "adjustment" && <AdjustModePicker value={draft.mode} onChange={modal.setMode} />}
                <div className="grid grid-cols-2 gap-3">
                    <Field
                        label={isSet ? "Stock contado" : "Cantidad"}
                        error={modal.error ?? undefined}
                        hint={modal.product && `Disponible: ${formatNumber(modal.available)} ${modal.unit}`}
                        className={draft.type === "purchase" ? "" : "col-span-2"}
                    >
                        <Input
                            id="movement-quantity"
                            autoFocus={Boolean(draft.productId)}
                            value={draft.quantity}
                            onChange={(event) => modal.setQuantity(event.target.value)}
                            inputMode="decimal"
                            placeholder="0"
                            suffix={modal.unit}
                            invalid={Boolean(modal.error)}
                            className="[&_input]:text-base [&_input]:font-semibold"
                        />
                    </Field>
                    {draft.type === "purchase" && (
                        <Field
                            label="Vencimiento (opcional)"
                            hint={draft.expirationDate && describeDays(daysUntil(fromDateInput(draft.expirationDate) as Date))}
                        >
                            <Input
                                type="date"
                                icon={<CalendarClock size={14} />}
                                value={draft.expirationDate}
                                onChange={(event) => modal.setExpirationDate(event.target.value)}
                            />
                        </Field>
                    )}
                </div>
                {modal.product && (
                    <StockPreview
                        stock={modal.stock}
                        delta={modal.delta}
                        result={modal.result}
                        resultLevel={modal.resultLevel}
                        unit={modal.unit}
                    />
                )}
            </form>
        </Modal>
    );
};
