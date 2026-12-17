// No verificado por humano
import { CloudOff, History, Lock } from "lucide-react";
import { useOpenShift } from "./useOpenShift";
import { CashCounter } from "../cash/CashCounter";
import { Button } from "@/shared/ui/Button";
import { Kbd } from "@/shared/ui/Kbd";
import { Spinner } from "@/shared/ui/Spinner";
import { formatDateTime, formatMoney, titleCase } from "@/shared/lib/format";

export const OpenShiftGate = () => {
    const gate = useOpenShift();

    return (
        <div className="flex min-w-0 flex-1 items-start justify-center overflow-y-auto p-6 pt-[8vh]">
            <form
                onSubmit={gate.submit}
                className="animate-pop flex w-full max-w-md flex-col gap-5 rounded-xl border border-line bg-primary-alt p-6 shadow-float"
            >
                <div className="flex items-center gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                        <Lock size={20} />
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-base font-semibold">Abrir caja</h1>
                        <p className="text-xs text-faint">
                            {gate.user ? titleCase(gate.user.name) : ""} · Contá el efectivo inicial del cajón
                        </p>
                    </div>
                </div>

                {gate.pendingCount > 0 && (
                    <div className="flex items-center gap-2 rounded-lg bg-caution/15 px-3 py-2 text-xs text-caution">
                        <CloudOff size={14} className="shrink-0" />
                        {gate.pendingCount} ventas esperan una caja abierta para sincronizarse.
                    </div>
                )}

                <CashCounter counter={gate.counter} inputId="shift-opening-cash" autoFocus />

                {gate.lastClose && (
                    <div className="flex items-center gap-2 rounded-lg border border-dashed border-line px-3 py-2 text-xs text-muted">
                        <History size={14} className="shrink-0 text-faint" />
                        <span className="flex-1">
                            Último cierre:{" "}
                            <span className="tabular font-medium">{formatMoney(gate.lastClose.amount)}</span> ·{" "}
                            {gate.lastClose.by} · {formatDateTime(gate.lastClose.at)}
                        </span>
                        {gate.counter.total === gate.lastClose.amount ? (
                            <span className="text-ok">Coincide</span>
                        ) : (
                            <span className="tabular text-caution">
                                {gate.counter.total > gate.lastClose.amount ? "+" : "−"}
                                {formatMoney(Math.abs(gate.counter.total - gate.lastClose.amount))}
                            </span>
                        )}
                    </div>
                )}

                <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-muted">Notas (opcional)</span>
                    <textarea
                        value={gate.notes}
                        onChange={(event) => gate.setNotes(event.target.value)}
                        maxLength={500}
                        rows={2}
                        placeholder="Ej: cambio recibido de tesorería"
                        className="resize-none rounded-md border border-line bg-primary px-2.5 py-2 text-[13px] outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                    />
                </label>

                <Button type="submit" variant="primary" size="lg" disabled={gate.isLoading}>
                    {gate.isLoading ? <Spinner className="text-on-accent" /> : null}
                    Abrir caja con {formatMoney(gate.counter.total)}
                    <Kbd>↵</Kbd>
                </Button>
            </form>
        </div>
    );
};
