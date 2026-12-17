// No verificado por humano
import { Minus, Plus } from "lucide-react";
import { useAccountEntry } from "./useAccountEntry";
import { useEntryHotkeys } from "./useEntryHotkeys";
import { EntryTypePicker } from "./EntryTypePicker";
import { BalancePreview } from "./BalancePreview";
import { CustomerPicker } from "../picker/CustomerPicker";
import { CustomerAvatar } from "../components/CustomerAvatar";
import { ENTRY_META } from "../domain/entryTypes";
import { Modal } from "@/shared/ui/Modal";
import { Button } from "@/shared/ui/Button";
import { Field } from "@/shared/ui/Field";
import { Kbd } from "@/shared/ui/Kbd";
import { cn } from "@/shared/lib/cn";
import { formatMoney, titleCase } from "@/shared/lib/format";

export const AccountEntryModal = () => {
    const entry = useAccountEntry();
    useEntryHotkeys(entry.open, entry.chooseType);

    return (
        <Modal open={entry.open} onClose={entry.close} title="Movimiento de cuenta corriente" width="max-w-lg">
            <form onSubmit={entry.submit} className="flex flex-col gap-4 p-5">
                {entry.lockedCustomer && entry.customer ? (
                    <div className="flex items-center gap-3">
                        <CustomerAvatar name={entry.customer.name} />
                        <span className="text-sm font-medium">{titleCase(entry.customer.name)}</span>
                    </div>
                ) : (
                    <Field label="Cliente">
                        <CustomerPicker value={entry.customerId} onChange={entry.setCustomerId} />
                    </Field>
                )}

                <EntryTypePicker value={entry.type} onChange={entry.chooseType} />
                <p className="-mt-2 text-[11px] text-faint">{ENTRY_META[entry.type].description}</p>

                {entry.type === "adjustment" && (
                    <div className="flex gap-1 rounded-lg bg-secondary p-1">
                        {(["down", "up"] as const).map((direction) => (
                            <button
                                key={direction}
                                type="button"
                                onClick={() => entry.setDirection(direction)}
                                className={cn(
                                    "flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-[13px] transition-colors",
                                    entry.direction === direction
                                        ? "bg-primary-alt font-medium text-normal shadow-sm"
                                        : "text-muted hover:text-normal"
                                )}
                            >
                                {direction === "down" ? <Minus size={13} /> : <Plus size={13} />}
                                {direction === "down" ? "Restar deuda" : "Sumar deuda"}
                            </button>
                        ))}
                    </div>
                )}

                <div className="flex flex-col gap-1.5">
                    <div
                        className={cn(
                            "flex h-14 items-center gap-2 rounded-lg border bg-primary-alt px-4 focus-within:ring-4",
                            entry.error
                                ? "border-danger/70 focus-within:ring-danger/15"
                                : "border-line focus-within:border-accent focus-within:ring-accent/15"
                        )}
                    >
                        <span className="text-lg text-faint">$</span>
                        <input
                            id="entry-amount"
                            value={entry.amount}
                            onChange={(event) => entry.setAmount(event.target.value)}
                            inputMode="numeric"
                            placeholder="0"
                            autoComplete="off"
                            className="tabular h-full w-full bg-transparent text-2xl font-semibold outline-none placeholder:text-faint"
                        />
                        {entry.canFillBalance && (
                            <Button size="sm" onClick={entry.fillBalance} title="Cobrar todo el saldo">
                                Saldo total {formatMoney(entry.standing.balance)}
                            </Button>
                        )}
                    </div>
                    {entry.error && <span className="text-[11px] text-danger">{entry.error}</span>}
                </div>

                {entry.customer && (
                    <BalancePreview balance={entry.standing.balance} delta={entry.delta} next={entry.nextBalance} />
                )}

                <div className="flex items-center justify-between border-t border-line pt-4">
                    <span className="flex items-center gap-1.5 text-[11px] text-faint">
                        <Kbd>Alt+1..3</Kbd> tipo · <Kbd>Esc</Kbd> cancelar
                    </span>
                    <div className="flex gap-2">
                        <Button onClick={entry.close}>Cancelar</Button>
                        <Button type="submit" variant="primary" disabled={entry.pending}>
                            Registrar {ENTRY_META[entry.type].label.toLowerCase()} <Kbd>↵</Kbd>
                        </Button>
                    </div>
                </div>
            </form>
        </Modal>
    );
};
