// No verificado por humano
import { HandCoins, Pencil, Printer, ReceiptText, SlidersHorizontal, Trash2, UserCheck, UserX } from "lucide-react";
import type { CustomerAccountType } from "@shared/accounts/customerAccount.schema";
import type { CustomerRow } from "../domain/customerRows";
import { isOverdue } from "../domain/standing";
import { CustomerAvatar } from "../components/CustomerAvatar";
import { Badge } from "@/shared/ui/Badge";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";
import { InlineNameInput } from "@/shared/ui/InlineNameInput";
import { titleCase } from "@/shared/lib/format";

type CustomerHeaderProps = {
    row: CustomerRow;
    renaming: boolean;
    onStartRename: () => void;
    onCancelRename: () => void;
    onRename: (name: string) => void;
    onEntry: (type: CustomerAccountType) => void;
    onPrint: () => void;
    onToggleActive: () => void;
    onDelete: () => void;
    canDelete: boolean;
};

export const CustomerHeader = (props: CustomerHeaderProps) => {
    const { customer, standing } = props.row;
    const active = customer.active;

    return (
        <header className="flex shrink-0 flex-wrap items-center gap-3 border-b border-line px-5 py-4">
            <CustomerAvatar name={customer.name} size="lg" />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
                {props.renaming ? (
                    <InlineNameInput
                        initial={titleCase(customer.name)}
                        onCommit={props.onRename}
                        onCancel={props.onCancelRename}
                    />
                ) : (
                    <button
                        onClick={props.onStartRename}
                        title="Renombrar"
                        className="group flex min-w-0 items-center gap-2 text-left text-base font-semibold"
                    >
                        <span className="truncate">{titleCase(customer.name)}</span>
                        <Pencil size={13} className="shrink-0 text-faint opacity-0 group-hover:opacity-100" />
                    </button>
                )}
                <div className="flex items-center gap-1.5">
                    {active ? <Badge tone="ok">Activo</Badge> : <Badge>Inactivo</Badge>}
                    {isOverdue(standing) && <Badge tone="warn">Moroso</Badge>}
                    <span className="text-[11px] text-faint">
                        {standing.entryCount} {standing.entryCount === 1 ? "movimiento" : "movimientos"}
                    </span>
                </div>
            </div>
            <div className="flex items-center gap-1.5">
                <Button variant="primary" onClick={() => props.onEntry("payment")} disabled={!active}>
                    <HandCoins size={14} /> Cobrar
                </Button>
                <Button onClick={() => props.onEntry("charge")} disabled={!active} title="Cargar deuda manual">
                    <ReceiptText size={14} /> Cargo
                </Button>
                <Button onClick={() => props.onEntry("adjustment")} disabled={!active} title="Ajustar saldo">
                    <SlidersHorizontal size={14} /> Ajuste
                </Button>
                <IconButton title="Imprimir resumen de cuenta" onClick={props.onPrint} className="size-8">
                    <Printer size={15} />
                </IconButton>
                <IconButton
                    title={active ? "Desactivar cliente" : "Reactivar cliente"}
                    onClick={props.onToggleActive}
                    className="size-8"
                >
                    {active ? <UserX size={15} /> : <UserCheck size={15} />}
                </IconButton>
                <IconButton
                    tone="danger"
                    title={props.canDelete ? "Eliminar cliente" : "Solo se pueden eliminar clientes sin movimientos"}
                    onClick={props.onDelete}
                    disabled={!props.canDelete}
                    className="size-8"
                >
                    <Trash2 size={15} />
                </IconButton>
            </div>
        </header>
    );
};
